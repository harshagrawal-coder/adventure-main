import express from "express";
import { getGallery, createGallery, uploadImage, updateGallery, deleteGallery } from "../controllers/gallery.controller.js";
import { protect, admin } from "../middleware/auth.js";
import { uploadSingle } from "../middleware/upload.js";

const router = express.Router();

router.get("/", getGallery);
router.post("/", protect, admin, uploadSingle, createGallery);
router.post("/upload", protect, admin, uploadSingle, uploadImage);
router.put("/:id", protect, admin, uploadSingle, updateGallery);
router.delete("/:id", protect, admin, deleteGallery);

export default router;
