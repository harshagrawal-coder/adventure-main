import mongoose from "mongoose";

const testimonialSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Please provide name"],
    trim: true,
  },
  role: {
    type: String,
    default: "Customer",
  },
  location: String,
  rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5,
  },
  message: {
    type: String,
    required: [true, "Please provide testimonial message"],
  },
  image: String,
  status: {
    type: String,
    enum: ["active", "hidden"],
    default: "active",
  },
}, {
  timestamps: true,
});

const Testimonial = mongoose.model("Testimonial", testimonialSchema);

export default Testimonial;
