import Tour from "../models/Tour.js";
import { deleteFiles } from "../middleware/upload.js";

export const getTours = async (req, res) => {
  try {
    const { category, search, featured, trending, page = 1, limit = 10 } = req.query;
    
    let query = {};
    
    if (category) query.category = category;
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { "location.city": { $regex: search, $options: "i" } },
      ];
    }
    if (featured) query.featured = true;
    if (trending) query.trending = true;

    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;

    const tours = await Tour.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limitNum);

    const total = await Tour.countDocuments(query);

    res.json({
      success: true,
      tours,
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

export const getTour = async (req, res) => {
  try {
    const tour = await Tour.findById(req.params.id);
    
    if (!tour) {
      return res.status(404).json({ success: false, message: "Tour not found" });
    }

    res.json({ success: true, tour });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};


export const createTour = async (req, res) => {
  try {
    // Handle multiple images
    let images = [];
    if (req.files && req.files.length > 0) {
      images = req.files.map(file => `/uploads/${file.filename}`);
    } else if (req.body.images) {
      // Handle JSON string images
      try {
        images = JSON.parse(req.body.images);
      } catch {
        images = req.body.images ? [req.body.images] : [];
      }
    }

    const { name, city, state, mood, days, prec, discount, ...restBody } = req.body;

    const tourData = {
      title: name || req.body.title,
      location: {
        city: city || (req.body.location && req.body.location.city),
        state: state || (req.body.location && req.body.location.state),
      },
      category: mood || req.body.category,
      duration: days || req.body.duration,
      description: prec || req.body.description,
      price: req.body.price,
      discountPrice: discount || req.body.discountPrice || 0,
      ...restBody,
      images,
    };

    const tour = await Tour.create(tourData);
    res.status(201).json({ success: true, tour });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateTour = async (req, res) => {
  try {
    const tour = await Tour.findById(req.params.id);

    if (!tour) {
      return res.status(404).json({ success: false, message: "Tour not found" });
    }

    // Handle image updates
    let images = tour.images; // Keep existing images by default
    if (req.files && req.files.length > 0) {
      // Delete old images if new ones are uploaded
      if (tour.images && tour.images.length > 0) {
        deleteFiles(tour.images);
      }
      images = req.files.map(file => `/uploads/${file.filename}`);
    } else if (req.body.images !== undefined) {
      // Handle JSON string images or new image array
      try {
        images = typeof req.body.images === 'string' 
          ? JSON.parse(req.body.images) 
          : req.body.images;
      } catch {
        images = req.body.images ? [req.body.images] : tour.images;
      }
    }

    const { name, city, state, mood, days, prec, discount, ...restBody } = req.body;

    const updateData = {
      ...restBody,
      images,
    };

    if (name) updateData.title = name;
    if (city || state) {
      updateData.location = {
        city: city || tour.location?.city,
        state: state || tour.location?.state
      };
    }
    if (mood) updateData.category = mood;
    if (days) updateData.duration = days;
    if (prec) updateData.description = prec;
    if (discount !== undefined) updateData.discountPrice = discount;

    const updatedTour = await Tour.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    res.json({ success: true, tour: updatedTour });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteTour = async (req, res) => {
  try {
    const tour = await Tour.findById(req.params.id);

    if (!tour) {
      return res.status(404).json({ success: false, message: "Tour not found" });
    }

    // Delete associated images
    if (tour.images && tour.images.length > 0) {
      deleteFiles(tour.images);
    }

    await Tour.findByIdAndDelete(req.params.id);

    res.json({ success: true, message: "Tour deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getFeaturedTours = async (req, res) => {
  try {
    const tours = await Tour.find({ featured: true }).limit(6);
    res.json({ success: true, tours });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getTrendingTours = async (req, res) => {
  try {
    const tours = await Tour.find({ trending: true }).limit(6);
    res.json({ success: true, tours });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
