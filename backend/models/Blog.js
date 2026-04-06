import mongoose from "mongoose";

const blogSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, "Please provide blog title"],
    trim: true,
    maxlength: [200, "Title cannot be more than 200 characters"],
  },
  slug: {
    type: String,
    unique: true,
  },
  content: {
    type: String,
    required: [true, "Please provide blog content"],
  },
  excerpt: String,
  category: {
    type: String,
    required: true,
    enum: ["Adventure", "Travel Tips", "Destinations", "Guides", "News"],
  },
  tags: [String],
  image: String,
  author: {
    type: String,
    default: "Admin",
  },
  readTime: {
    type: String,
    default: "5 min read",
  },
  seo: {
    metaTitle: String,
    metaDescription: String,
    keywords: String,
  },
  status: {
    type: String,
    enum: ["draft", "published", "archived"],
    default: "draft",
  },
  featured: {
    type: Boolean,
    default: false,
  },
}, {
  timestamps: true,
});

blogSchema.pre("save", function (next) {
  if (!this.slug && this.title) {
    this.slug = this.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
  }
  next();
});

const Blog = mongoose.model("Blog", blogSchema);

export default Blog;
