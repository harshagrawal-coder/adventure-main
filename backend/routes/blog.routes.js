import express from "express";
import { getBlogs, getBlog, createBlog, updateBlog, deleteBlog, getFeaturedBlogs } from "../controllers/blog.controller.js";
import { protect, admin } from "../middleware/auth.js";
import { uploadSingle, deleteFile } from "../middleware/upload.js";

const router = express.Router();

// Public routes
router.get("/featured", getFeaturedBlogs);
router.get("/", getBlogs);
router.get("/:id", getBlog);

// Admin routes with file upload
router.post("/", protect, admin, uploadSingle, createBlog);
router.put("/:id", protect, admin, uploadSingle, updateBlog);
router.delete("/:id", protect, admin, deleteBlog);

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
