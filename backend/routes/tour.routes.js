import express from "express";
import { 
  getTours, 
  getTour, 
  createTour, 
  updateTour, 
  deleteTour,
  getFeaturedTours,
  getTrendingTours 
} from "../controllers/tour.controller.js";
import { protect, admin } from "../middleware/auth.js";
import { uploadSingle, uploadMultiple, deleteFile } from "../middleware/upload.js";

const router = express.Router();

// Public routes
router.get("/featured", getFeaturedTours);
router.get("/trending", getTrendingTours);
router.get("/", getTours);
router.get("/:id", getTour);

// Admin routes with file upload
router.post("/", protect, admin, uploadMultiple, createTour);
router.put("/:id", protect, admin, uploadMultiple, updateTour);
router.delete("/:id", protect, admin, deleteTour);

// Image upload endpoint
router.post("/upload-image", protect, admin, uploadSingle, async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: "No file uploaded" });
    }
    res.json({
      success: true,
      imageUrl: `/uploads/${req.file.filename}`,
      filename: req.file.filename,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
