import mongoose from "mongoose";

const gallerySchema = new mongoose.Schema({
  title: {
    type: String,
    default: "Gallery Image",
  },
  location: String,
  category: String,
  tags: [String],
  image: {
    type: String,
    required: true,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
}, {
  timestamps: true,
});

const Gallery = mongoose.model("Gallery", gallerySchema);

export default Gallery;
