import express from "express";
import { 
  getTestimonials, 
  getTestimonial, 
  createTestimonial, 
  updateTestimonial, 
  deleteTestimonial,
  toggleTestimonialStatus
} from "../controllers/testimonial.controller.js";
import { protect, admin } from "../middleware/auth.js";

const router = express.Router();

router.get("/", getTestimonials);
router.get("/:id", getTestimonial);

router.post("/", createTestimonial);
router.put("/:id", protect, admin, updateTestimonial);
router.put("/:id/toggle", protect, admin, toggleTestimonialStatus);
router.delete("/:id", protect, admin, deleteTestimonial);

export default router;
