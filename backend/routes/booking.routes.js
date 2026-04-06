import express from "express";
import { 
  getBookings, 
  getBooking, 
  createBooking, 
  updateBooking, 
  deleteBooking,
  getRecentBookings,
  getBookingStats,
  getUserBookings
} from "../controllers/booking.controller.js";
import { protect, admin } from "../middleware/auth.js";

const router = express.Router();

// Public routes (guest booking)
router.get("/", getBookings);
router.get("/:id", getBooking);
router.post("/", createBooking);

// User routes (authenticated)
router.get("/my-bookings", protect, getUserBookings);

// Admin routes (protected)
router.get("/stats", protect, admin, getBookingStats);
router.get("/recent", protect, admin, getRecentBookings);
router.put("/:id", protect, admin, updateBooking);
router.delete("/:id", protect, admin, deleteBooking);

export default router;
