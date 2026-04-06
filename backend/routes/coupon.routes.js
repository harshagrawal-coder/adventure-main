import express from "express";
import { getCoupons, createCoupon, updateCoupon, deleteCoupon } from "../controllers/coupon.controller.js";
import { protect, admin } from "../middleware/auth.js";

const router = express.Router();

router.get("/", getCoupons);
router.post("/", protect, admin, createCoupon);
router.put("/:id", protect, admin, updateCoupon);
router.delete("/:id", protect, admin, deleteCoupon);

export default router;