import mongoose from "mongoose";

const tourSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, "Please provide tour title"],
    trim: true,
    maxlength: [100, "Title cannot be more than 100 characters"],
  },
  location: {
    city: { type: String, required: true },
    state: { type: String, required: true },
  },
  price: {
    type: Number,
    required: [true, "Please provide price"],
    min: 0,
  },
  discountPrice: {
    type: Number,
    default: 0,
  },
  duration: {
    type: String,
    required: [true, "Please provide duration"],
  },
  category: {
    type: String,
    required: [true, "Please provide category"],
    enum: ["Adventure", "Beaches", "Spiritual", "Nature", "Hill Station", "Cultural"],
  },
  images: [{
    type: String,
  }],
  description: {
    type: String,
    required: [true, "Please provide description"],
  },
  highlights: [String],
  included: [String],
  bestTimeToVisit: String,
  seasonalPricing: {
    type: String,
    enum: ["regular", "peak", "off"],
    default: "regular",
  },
  availability: {
    type: String,
    enum: ["available", "limited", "soldout"],
    default: "available",
  },
  packageName: String,
  packageDescription: String,
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5,
  },
  reviewCount: {
    type: Number,
    default: 0,
  },
  trending: {
    type: Boolean,
    default: false,
  },
  featured: {
    type: Boolean,
    default: false,
  },
}, {
  timestamps: true,
});

const Tour = mongoose.model("Tour", tourSchema);

export default Tour;
