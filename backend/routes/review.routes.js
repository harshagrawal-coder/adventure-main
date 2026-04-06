import express from "express";
import { 
  getReviews, 
  getTourReviews,
  getReview, 
  createReview, 
  updateReview, 
  deleteReview,
  updateReviewStatus
} from "../controllers/review.controller.js";
import { protect, admin } from "../middleware/auth.js";

const router = express.Router();

// Public routes
router.get("/tour/:tourId", getTourReviews);
router.get("/:id", getReview);

// User routes (optional auth for guest reviews)
router.post("/", createReview);
router.put("/:id", protect, updateReview);
router.delete("/:id", protect, deleteReview);

// Admin routes
router.get("/", protect, admin, getReviews);
router.put("/:id/status", protect, admin, updateReviewStatus);

export default router;
