import mongoose from "mongoose";

const categorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Please provide category name"],
    unique: true,
    trim: true,
  },
  slug: {
    type: String,
    unique: true,
  },
  icon: {
    type: String,
    default: "fa-folder",
  },
  description: String,
  type: {
    type: String,
    enum: ["tour", "blog", "gallery", "all"],
    default: "tour",
  },
  color: {
    type: String,
    default: "#f97316",
  },
}, {
  timestamps: true,
});

categorySchema.pre("save", function (next) {
  if (!this.slug && this.name) {
    this.slug = this.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
  }
  next();
});

const Category = mongoose.model("Category", categorySchema);

export default Category;
