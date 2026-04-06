import mongoose from "mongoose";

const seoSchema = new mongoose.Schema({
  key: {
    type: String,
    required: true,
    unique: true,
    enum: ["global", "homepage", "tours", "blog"],
  },
  title: String,
  description: String,
  keywords: String,
  ogImage: String,
}, {
  timestamps: true,
});

const SEO = mongoose.model("SEO", seoSchema);

export default SEO;