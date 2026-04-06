import mongoose from "mongoose";

const couponSchema = new mongoose.Schema({
  code: {
    type: String,
    required: [true, "Please provide coupon code"],
    unique: true,
    uppercase: true,
    trim: true,
  },
  discount: {
    type: Number,
    required: [true, "Please provide discount value"],
    min: 0,
  },
  type: {
    type: String,
    enum: ["percentage", "fixed"],
    default: "percentage",
  },
  expiryDate: {
    type: Date,
  },
  usageLimit: {
    type: Number,
    default: null,
  },
  usageCount: {
    type: Number,
    default: 0,
  },
  active: {
    type: Boolean,
    default: true,
  },
  minPurchase: {
    type: Number,
    default: 0,
  },
  maxDiscount: {
    type: Number,
    default: null,
  },
}, {
  timestamps: true,
});

const Coupon = mongoose.model("Coupon", couponSchema);

export default Coupon;