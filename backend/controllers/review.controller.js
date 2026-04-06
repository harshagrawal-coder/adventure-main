import Review from "../models/Review.js";
import Tour from "../models/Tour.js";

// Get all reviews (admin)
export const getReviews = async (req, res) => {
  try {
    const { status, tour, page = 1, limit = 10 } = req.query;
    
    let query = {};
    if (status) query.status = status;
    if (tour) query.tour = tour;

    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;

    const reviews = await Review.find(query)
      .populate("user", "name email avatar")
      .populate("tour", "title")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limitNum);

    const total = await Review.countDocuments(query);

    res.json({
      success: true,
      reviews,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        pages: Math.ceil(total / limitNum),
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get approved reviews for a tour (public)
export const getTourReviews = async (req, res) => {
  try {
    const { tourId } = req.params;
    
    const reviews = await Review.find({ tour: tourId, status: "approved" })
      .populate("user", "name avatar")
      .sort({ createdAt: -1 });

    const avgRating = await Review.aggregate([
      { $match: { tour: tourId ? tourId : null, status: "approved" } },
      { $group: { _id: null, avgRating: { $avg: "$rating" }, count: { $sum: 1 } } },
    ]);

    res.json({
      success: true,
      reviews,
      stats: {
        averageRating: avgRating[0]?.avgRating || 0,
        totalReviews: avgRating[0]?.count || 0,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get single review
export const getReview = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id)
      .populate("user", "name email avatar")
      .populate("tour", "title");
    
    if (!review) {
      return res.status(404).json({ success: false, message: "Review not found" });
    }

    res.json({ success: true, review });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Create a review (user)
export const createReview = async (req, res) => {
  try {
    const { tourId, rating, comment } = req.body;
    
    const tour = await Tour.findById(tourId);
    if (!tour) {
      return res.status(404).json({ success: false, message: "Tour not found" });
    }

    // Check if user already reviewed this tour
    if (req.user) {
      const existingReview = await Review.findOne({ 
        user: req.user.id, 
        tour: tourId 
      });
      
      if (existingReview) {
        return res.status(400).json({ 
          success: false, 
          message: "You have already reviewed this tour" 
        });
      }
    }

    const review = await Review.create({
      user: req.user?.id,
      userName: req.body.userName || (req.user?.name) || "Guest",
      tour: tourId,
      tourName: tour.title,
      rating,
      comment,
      status: "pending", // Requires admin approval
    });

    res.status(201).json({ success: true, review });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update review
export const updateReview = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({ success: false, message: "Review not found" });
    }

    // Only owner or admin can update
    if (req.user && review.user && req.user.id !== review.user.toString() && req.user.role !== "admin") {
      return res.status(403).json({ success: false, message: "Not authorized" });
    }

    const updatedReview = await Review.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.json({ success: true, review: updatedReview });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Delete review
export const deleteReview = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({ success: false, message: "Review not found" });
    }

    // Only owner or admin can delete
    if (req.user && review.user && req.user.id !== review.user.toString() && req.user.role !== "admin") {
      return res.status(403).json({ success: false, message: "Not authorized" });
    }

    await Review.findByIdAndDelete(req.params.id);

    // Update tour rating
    await updateTourRating(review.tour);

    res.json({ success: true, message: "Review deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Approve/Reject review (admin)
export const updateReviewStatus = async (req, res) => {
  try {
    const { status } = req.body;
    
    if (!["pending", "approved", "rejected"].includes(status)) {
      return res.status(400).json({ 
        success: false, 
        message: "Invalid status. Must be pending, approved, or rejected" 
      });
    }

    const review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({ success: false, message: "Review not found" });
    }

    review.status = status;
    await review.save();

    // Update tour rating if approved
    if (status === "approved") {
      await updateTourRating(review.tour);
    }

    res.json({ success: true, review });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Helper function to update tour rating
const updateTourRating = async (tourId) => {
  try {
    const stats = await Review.aggregate([
      { $match: { tour: tourId, status: "approved" } },
      { $group: { 
        _id: "$tour", 
        avgRating: { $avg: "$rating" }, 
        count: { $sum: 1 } 
      }},
    ]);

    if (stats.length > 0) {
      await Tour.findByIdAndUpdate(tourId, {
        rating: Math.round(stats[0].avgRating * 10) / 10,
        reviewCount: stats[0].count,
      });
    } else {
      await Tour.findByIdAndUpdate(tourId, {
        rating: 0,
        reviewCount: 0,
      });
    }
  } catch (error) {
    console.error("Error updating tour rating:", error);
  }
};

export default {
  getReviews,
  getTourReviews,
  getReview,
  createReview,
  updateReview,
  deleteReview,
  updateReviewStatus,
};
