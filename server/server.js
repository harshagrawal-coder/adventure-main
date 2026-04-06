import express from "express";
import cors from "cors";
import multer from "multer";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

const uploadsDir = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir);
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    cb(null, uniqueSuffix + ext);
  },
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Only JPG, PNG, and JPEG images are allowed"), false);
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 },
});

let tours = [];
let blogs = [];
let gallery = [];
let testimonials = [
  { id: "test-1", name: "Rahul Sharma", role: "Traveler", location: "Mumbai, India", rating: 5, message: "Amazing experience! The team made our Kashmir trip unforgettable. Everything was perfectly planned.", image: "", status: "active", createdAt: "2026-03-15" },
  { id: "test-2", name: "Priya Mehta", role: "Adventure Enthusiast", location: "Delhi, India", rating: 5, message: "Best travel agency ever! The Leh-Ladakh adventure was breath-taking. Highly recommended!", image: "", status: "active", createdAt: "2026-03-10" },
  { id: "test-3", name: "Amit Verma", role: "Business Traveler", location: "Bangalore, India", rating: 4, message: "Great service and professional team. Will definitely book again.", image: "", status: "active", createdAt: "2026-02-28" },
];
let categories = [
  { id: "cat-1", name: "Adventure", icon: "fa-suitcase", createdAt: "2026-01-10" },
  { id: "cat-2", name: "Beaches", icon: "fa-image", createdAt: "2026-01-12" },
  { id: "cat-3", name: "Spiritual", icon: "fa-book", createdAt: "2026-01-15" },
  { id: "cat-4", name: "Nature", icon: "fa-folder", createdAt: "2026-01-18" },
];
let coupons = [
  { id: "coupon-1", code: "SUMMER20", discount: 20, type: "percentage", expiryDate: "2026-06-30", usageLimit: 100, usageCount: 45, active: true, createdAt: "2026-03-01" },
  { id: "coupon-2", code: "FLAT500", discount: 500, type: "fixed", expiryDate: "2026-12-31", usageLimit: 50, usageCount: 12, active: true, createdAt: "2026-02-15" },
  { id: "coupon-3", code: "NEWUSER", discount: 15, type: "percentage", expiryDate: null, usageLimit: null, usageCount: 0, active: true, createdAt: "2026-01-01" },
];
let activityLogs = [
  { id: "log-1", action: "Created", details: "New tour 'Goa Beach Trip' added", adminId: "admin-1", createdAt: new Date().toISOString() },
  { id: "log-2", action: "Updated", details: "Booking BK-1024 status changed to Confirmed", adminId: "admin-1", createdAt: new Date(Date.now() - 3600000).toISOString() },
  { id: "log-3", action: "Deleted", details: "Blog post 'Travel Tips' removed", adminId: "admin-1", createdAt: new Date(Date.now() - 7200000).toISOString() },
  { id: "log-4", action: "Login", details: "Admin logged in from Chrome on Windows", adminId: "admin-1", createdAt: new Date(Date.now() - 86400000).toISOString() },
];
let homepageContent = {
  heroTitle: "Discover Your Next Adventure",
  heroSubtitle: "Explore the most beautiful destinations with us",
  ctaText: "Book Now",
  ctaLink: "/tours",
  aboutText: "We provide the best travel experiences",
  stats: [
    { label: "Happy Travelers", value: "5000+" },
    { label: "Destinations", value: "50+" },
    { label: "Years Experience", value: "10+" },
  ],
};
let reviews = [];
let seoSettings = {
  global: {
    siteName: "Prime Holiday",
    siteDescription: "Discover Your Next Adventure with Prime Holiday - Explore the most beautiful destinations",
    keywords: "travel, tour, adventure, vacation, holiday",
    ogImage: "",
  },
  homepage: {
    title: "Discover Your Next Adventure - Prime Holiday",
    description: "Explore the most beautiful destinations with Prime Holiday. Book tours, get expert travel guidance.",
    keywords: "travel agency, tour packages, adventure travel",
    ogImage: "",
  },
  tours: {
    title: "Best Tour Packages - Prime Holiday",
    description: "Browse our exclusive tour packages to the most amazing destinations in India.",
    keywords: "tour packages, travel packages, weekend getaway",
    ogImage: "",
  },
  blog: {
    title: "Travel Blog - Prime Holiday",
    description: "Read travel tips, destination guides and adventure stories from Prime Holiday.",
    keywords: "travel blog, travel tips, destination guide",
    ogImage: "",
  },
};
let users = [
  { id: "user-1", name: "John Doe", email: "john@example.com", role: "user", status: "active", createdAt: "2026-01-15" },
  { id: "user-2", name: "Jane Smith", email: "jane@example.com", role: "user", status: "active", createdAt: "2026-02-20" },
  { id: "user-3", name: "Admin User", email: "admin@primeholiday.com", role: "admin", status: "active", createdAt: "2025-12-01" },
];
let bookings = [
  { id: "BK-1024", guest: "Rohit Sharma", tour: "Srinagar - Dal Lake Paradise", status: "pending", payment: "paid", amount: "18000", date: "2026-04-01" },
  { id: "BK-1025", guest: "Aditi Verma", tour: "Goa - Sun and Sand", status: "confirmed", payment: "paid", amount: "26000", date: "2026-04-02" },
  { id: "BK-1026", guest: "Neha Singh", tour: "Rishikesh - Yoga Capital", status: "cancelled", payment: "refunded", amount: "11500", date: "2026-03-28" },
  { id: "BK-1027", guest: "Vikram Joshi", tour: "Leh-Ladakh Adventure", status: "pending", payment: "unpaid", amount: "35000", date: "2026-04-03" },
  { id: "BK-1028", guest: "Priya Sharma", tour: "Kerala Backwaters", status: "confirmed", payment: "paid", amount: "22000", date: "2026-04-02" },
];
let messages = [
  { id: 1, name: "Arjun Mehta", email: "arjun@example.com", subject: "Kashmir Tour Info", msg: "Hey! Can I book the 5-day Kashmir family package for next month?", date: "Today", status: "New" },
  { id: 2, name: "Sneha Rao", email: "sneha@example.com", subject: "Group Discount", msg: "We are a group of 12 looking for an adventure trip. Any bulk discounts?", date: "Yesterday", status: "New" },
  { id: 3, name: "Rahul Verma", email: "rahul@example.com", subject: "Wedding Anniversary", msg: "Looking for a romantic destination for our 10th anniversary in June.", date: "2 days ago", status: "Resolved" },
];
let reviews = [
  { id: "review-1", userId: "user-1", userName: "Rahul Sharma", tourId: "tour-1", tourName: "Kashmir Premium", rating: 5, comment: "Absolutely amazing trip!", status: "approved", createdAt: "2026-03-20" },
  { id: "review-2", userId: "user-2", userName: "Priya Mehta", tourId: "tour-2", tourName: "Goa Beach Escape", rating: 4, comment: "Great beach experience.", status: "pending", createdAt: "2026-03-22" },
  { id: "review-3", userId: "user-3", userName: "Amit Verma", tourId: null, tourName: "General", rating: 5, comment: "Best travel agency!", status: "approved", createdAt: "2026-03-25" },
];

// ============ TOURS API ============
app.post("/api/tours", upload.single("image"), (req, res) => {
  try {
    const { name, city, state, mood, days, price, discount, seasonalPricing, availability, packageName, packageDescription, bestTimeToVisit, prec } = req.body;

    if (!name || !price || !mood || !days) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const newTour = {
      id: "tour-" + Date.now(),
      name,
      city: city || "",
      state: state || "",
      mood,
      days,
      price,
      discount: discount || 0,
      seasonalPricing: seasonalPricing || "regular",
      availability: availability || "available",
      packageName: packageName || "",
      packageDescription: packageDescription || "",
      bestTimeToVisit: bestTimeToVisit || "",
      prec: prec || "",
      image: req.file ? `/uploads/${req.file.filename}` : "",
      rating: "New",
      priceRange: price ? `₹${price}` : "",
      topAttractions: [],
      trending: false,
      createdAt: new Date().toISOString(),
    };

    tours.push(newTour);
    res.status(201).json(newTour);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/api/tours", (req, res) => {
  res.json(tours);
});

app.get("/api/tours/:id", (req, res) => {
  const tour = tours.find((t) => t.id === req.params.id);
  if (!tour) {
    return res.status(404).json({ error: "Tour not found" });
  }
  res.json(tour);
});

app.put("/api/tours/:id", upload.single("image"), (req, res) => {
  try {
    const tourIndex = tours.findIndex((t) => t.id === req.params.id);
    if (tourIndex === -1) {
      return res.status(404).json({ error: "Tour not found" });
    }

    const { name, city, state, mood, days, price, bestTimeToVisit, prec } = req.body;

    const existingTour = tours[tourIndex];
    const imagePath = req.file
      ? `/uploads/${req.file.filename}`
      : existingTour.image;

    const updatedTour = {
      ...existingTour,
      name: name || existingTour.name,
      city: city || existingTour.city,
      state: state || existingTour.state,
      mood: mood || existingTour.mood,
      days: days || existingTour.days,
      price: price || existingTour.price,
      bestTimeToVisit: bestTimeToVisit || existingTour.bestTimeToVisit,
      prec: prec || existingTour.prec,
      image: imagePath,
      priceRange: price ? `₹${price}` : existingTour.priceRange,
    };

    tours[tourIndex] = updatedTour;
    res.json(updatedTour);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete("/api/tours/:id", (req, res) => {
  const tourIndex = tours.findIndex((t) => t.id === req.params.id);
  if (tourIndex === -1) {
    return res.status(404).json({ error: "Tour not found" });
  }
  const deleted = tours.splice(tourIndex, 1);
  res.json({ message: "Tour deleted", tour: deleted[0] });
});

// ============ BLOGS API ============
app.post("/api/blogs", upload.single("image"), (req, res) => {
  try {
    const { title, category, author, readTime, excerpt, content, seoTitle, seoDescription } = req.body;

    if (!title || !category) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const newBlog = {
      id: "blog-" + Date.now(),
      title,
      category: category || "General",
      author: author || "Admin",
      readTime: readTime || "5 min read",
      excerpt: excerpt || "",
      content: content || "",
      image: req.file ? `/uploads/${req.file.filename}` : "",
      seoTitle: seoTitle || "",
      seoDescription: seoDescription || "",
      createdAt: new Date().toISOString(),
    };

    blogs.push(newBlog);
    res.status(201).json(newBlog);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/api/blogs", (req, res) => {
  res.json(blogs);
});

app.get("/api/blogs/:id", (req, res) => {
  const blog = blogs.find((b) => b.id === req.params.id);
  if (!blog) {
    return res.status(404).json({ error: "Blog not found" });
  }
  res.json(blog);
});

app.put("/api/blogs/:id", upload.single("image"), (req, res) => {
  try {
    const blogIndex = blogs.findIndex((b) => b.id === req.params.id);
    if (blogIndex === -1) {
      return res.status(404).json({ error: "Blog not found" });
    }

    const { title, category, author, readTime, excerpt, content, seoTitle, seoDescription } = req.body;
    const existingBlog = blogs[blogIndex];

    const imagePath = req.file
      ? `/uploads/${req.file.filename}`
      : existingBlog.image;

    const updatedBlog = {
      ...existingBlog,
      title: title || existingBlog.title,
      category: category || existingBlog.category,
      author: author || existingBlog.author,
      readTime: readTime || existingBlog.readTime,
      excerpt: excerpt || existingBlog.excerpt,
      content: content || existingBlog.content,
      image: imagePath,
      seoTitle: seoTitle || existingBlog.seoTitle || "",
      seoDescription: seoDescription || existingBlog.seoDescription || "",
    };

    blogs[blogIndex] = updatedBlog;
    res.json(updatedBlog);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete("/api/blogs/:id", (req, res) => {
  const blogIndex = blogs.findIndex((b) => b.id === req.params.id);
  if (blogIndex === -1) {
    return res.status(404).json({ error: "Blog not found" });
  }
  const deleted = blogs.splice(blogIndex, 1);
  res.json({ message: "Blog deleted", blog: deleted[0] });
});

// ============ GALLERY API ============
app.post("/api/gallery", upload.single("image"), (req, res) => {
  try {
    const { title, location, category } = req.body;

    const newImage = {
      id: "img-" + Date.now(),
      title: title || "Gallery Upload",
      location: location || "Unknown",
      category: category || "Adventure",
      image: req.file ? `/uploads/${req.file.filename}` : "",
      createdAt: new Date().toISOString(),
    };

    gallery.push(newImage);
    res.status(201).json(newImage);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/api/gallery", (req, res) => {
  res.json(gallery);
});

app.delete("/api/gallery/:id", (req, res) => {
  const imgIndex = gallery.findIndex((g) => g.id === req.params.id);
  if (imgIndex === -1) {
    return res.status(404).json({ error: "Image not found" });
  }
  const deleted = gallery.splice(imgIndex, 1);
  res.json({ message: "Image deleted", image: deleted[0] });
});

// ============ BOOKINGS API ============
app.get("/api/bookings", (req, res) => {
  res.json(bookings);
});

app.put("/api/bookings/:id", (req, res) => {
  const bookingIndex = bookings.findIndex((b) => b.id === req.params.id);
  if (bookingIndex === -1) {
    return res.status(404).json({ error: "Booking not found" });
  }
  const { status, payment } = req.body;
  bookings[bookingIndex] = { 
    ...bookings[bookingIndex], 
    ...(status && { status }),
    ...(payment && { payment })
  };
  res.json(bookings[bookingIndex]);
});

app.delete("/api/bookings/:id", (req, res) => {
  const bookingIndex = bookings.findIndex((b) => b.id === req.params.id);
  if (bookingIndex === -1) {
    return res.status(404).json({ error: "Booking not found" });
  }
  const deleted = bookings.splice(bookingIndex, 1);
  res.json({ message: "Booking deleted", booking: deleted[0] });
});

// ============ TESTIMONIALS API ============
app.get("/api/testimonials", (req, res) => {
  res.json(testimonials);
});

app.post("/api/testimonials", upload.single("image"), (req, res) => {
  try {
    const { name, role, location, rating, message } = req.body;
    if (!name || !message) {
      return res.status(400).json({ error: "Name and message are required" });
    }
    const newTestimonial = {
      id: "test-" + Date.now(),
      name,
      role: role || "Customer",
      location: location || "",
      rating: parseInt(rating) || 5,
      message,
      image: req.file ? `/uploads/${req.file.filename}` : "",
      status: "active",
      createdAt: new Date().toISOString(),
    };
    testimonials.push(newTestimonial);
    res.status(201).json(newTestimonial);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put("/api/testimonials/:id", upload.single("image"), (req, res) => {
  const testIndex = testimonials.findIndex((t) => t.id === req.params.id);
  if (testIndex === -1) {
    return res.status(404).json({ error: "Testimonial not found" });
  }
  const { name, role, location, rating, message, status } = req.body;
  const existing = testimonials[testIndex];
  const updatedTestimonial = {
    ...existing,
    name: name || existing.name,
    role: role || existing.role,
    location: location || existing.location,
    rating: rating ? parseInt(rating) : existing.rating,
    message: message || existing.message,
    image: req.file ? `/uploads/${req.file.filename}` : existing.image,
    status: status || existing.status,
  };
  testimonials[testIndex] = updatedTestimonial;
  res.json(updatedTestimonial);
});

app.delete("/api/testimonials/:id", (req, res) => {
  const testIndex = testimonials.findIndex((t) => t.id === req.params.id);
  if (testIndex === -1) {
    return res.status(404).json({ error: "Testimonial not found" });
  }
  const deleted = testimonials.splice(testIndex, 1);
  res.json({ message: "Testimonial deleted", testimonial: deleted[0] });
});

// ============ CATEGORIES API ============
app.get("/api/categories", (req, res) => {
  res.json(categories);
});

app.post("/api/categories", (req, res) => {
  const { name, icon } = req.body;
  if (!name) {
    return res.status(400).json({ error: "Category name is required" });
  }
  const newCategory = {
    id: "cat-" + Date.now(),
    name,
    icon: icon || "fa-folder",
    createdAt: new Date().toISOString(),
  };
  categories.push(newCategory);
  res.status(201).json(newCategory);
});

app.put("/api/categories/:id", (req, res) => {
  const catIndex = categories.findIndex((c) => c.id === req.params.id);
  if (catIndex === -1) {
    return res.status(404).json({ error: "Category not found" });
  }
  const { name, icon } = req.body;
  const existing = categories[catIndex];
  const updated = {
    ...existing,
    name: name || existing.name,
    icon: icon || existing.icon,
  };
  categories[catIndex] = updated;
  res.json(updated);
});

app.delete("/api/categories/:id", (req, res) => {
  const catIndex = categories.findIndex((c) => c.id === req.params.id);
  if (catIndex === -1) {
    return res.status(404).json({ error: "Category not found" });
  }
  const deleted = categories.splice(catIndex, 1);
  res.json({ message: "Category deleted", category: deleted[0] });
});

// ============ COUPONS API ============
app.get("/api/coupons", (req, res) => {
  res.json(coupons);
});

app.post("/api/coupons", (req, res) => {
  const { code, discount, type, expiryDate, usageLimit } = req.body;
  if (!code || !discount) {
    return res.status(400).json({ error: "Code and discount are required" });
  }
  const newCoupon = {
    id: "coupon-" + Date.now(),
    code: code.toUpperCase(),
    discount: parseFloat(discount),
    type: type || "percentage",
    expiryDate: expiryDate || null,
    usageLimit: parseInt(usageLimit) || null,
    usageCount: 0,
    active: true,
    createdAt: new Date().toISOString(),
  };
  coupons.push(newCoupon);
  res.status(201).json(newCoupon);
});

app.put("/api/coupons/:id", (req, res) => {
  const couponIndex = coupons.findIndex((c) => c.id === req.params.id);
  if (couponIndex === -1) {
    return res.status(404).json({ error: "Coupon not found" });
  }
  const { code, discount, type, expiryDate, usageLimit, active } = req.body;
  const existing = coupons[couponIndex];
  const updated = {
    ...existing,
    code: code ? code.toUpperCase() : existing.code,
    discount: discount ? parseFloat(discount) : existing.discount,
    type: type || existing.type,
    expiryDate: expiryDate !== undefined ? expiryDate : existing.expiryDate,
    usageLimit: usageLimit !== undefined ? parseInt(usageLimit) : existing.usageLimit,
    active: active !== undefined ? active : existing.active,
  };
  coupons[couponIndex] = updated;
  res.json(updated);
});

app.delete("/api/coupons/:id", (req, res) => {
  const couponIndex = coupons.findIndex((c) => c.id === req.params.id);
  if (couponIndex === -1) {
    return res.status(404).json({ error: "Coupon not found" });
  }
  const deleted = coupons.splice(couponIndex, 1);
  res.json({ message: "Coupon deleted", coupon: deleted[0] });
});

// ============ HOMEPAGE CONTENT API ============
app.get("/api/homepage", (req, res) => {
  res.json(homepageContent);
});

app.put("/api/homepage", (req, res) => {
  const { heroTitle, heroSubtitle, ctaText, ctaLink, aboutText, stats } = req.body;
  homepageContent = {
    ...homepageContent,
    heroTitle: heroTitle || homepageContent.heroTitle,
    heroSubtitle: heroSubtitle || homepageContent.heroSubtitle,
    ctaText: ctaText || homepageContent.ctaText,
    ctaLink: ctaLink || homepageContent.ctaLink,
    aboutText: aboutText || homepageContent.aboutText,
    stats: stats || homepageContent.stats,
  };
  res.json(homepageContent);
});

// ============ REVIEWS API ============
app.get("/api/reviews", (req, res) => {
  res.json(reviews);
});

app.post("/api/reviews", (req, res) => {
  const { userId, userName, tourId, tourName, rating, comment } = req.body;
  if (!userName || !rating || !comment) {
    return res.status(400).json({ error: "User name, rating and comment are required" });
  }
  const newReview = {
    id: "review-" + Date.now(),
    userId: userId || null,
    userName,
    tourId: tourId || null,
    tourName: tourName || null,
    rating: parseInt(rating),
    comment,
    status: "pending",
    createdAt: new Date().toISOString(),
  };
  reviews.push(newReview);
  res.status(201).json(newReview);
});

app.put("/api/reviews/:id", (req, res) => {
  const reviewIndex = reviews.findIndex((r) => r.id === req.params.id);
  if (reviewIndex === -1) {
    return res.status(404).json({ error: "Review not found" });
  }
  const { status } = req.body;
  reviews[reviewIndex] = { ...reviews[reviewIndex], status };
  res.json(reviews[reviewIndex]);
});

app.delete("/api/reviews/:id", (req, res) => {
  const reviewIndex = reviews.findIndex((r) => r.id === req.params.id);
  if (reviewIndex === -1) {
    return res.status(404).json({ error: "Review not found" });
  }
  const deleted = reviews.splice(reviewIndex, 1);
  res.json({ message: "Review deleted", review: deleted[0] });
});

// ============ USERS API ============
app.get("/api/users", (req, res) => {
  res.json(users);
});

app.put("/api/users/:id", (req, res) => {
  const userIndex = users.findIndex((u) => u.id === req.params.id);
  if (userIndex === -1) {
    return res.status(404).json({ error: "User not found" });
  }
  const { name, email, role, status } = req.body;
  const existing = users[userIndex];
  const updated = {
    ...existing,
    name: name || existing.name,
    email: email || existing.email,
    role: role || existing.role,
    status: status || existing.status,
  };
  users[userIndex] = updated;
  res.json(updated);
});

app.delete("/api/users/:id", (req, res) => {
  const userIndex = users.findIndex((u) => u.id === req.params.id);
  if (userIndex === -1) {
    return res.status(404).json({ error: "User not found" });
  }
  const deleted = users.splice(userIndex, 1);
  res.json({ message: "User deleted", user: deleted[0] });
});

// ============ ACTIVITY LOG API ============
app.get("/api/activity-logs", (req, res) => {
  res.json(activityLogs);
});

const addActivityLog = (action, details) => {
  activityLogs.unshift({
    id: "log-" + Date.now(),
    action,
    details,
    adminId: "admin-1",
    createdAt: new Date().toISOString(),
  });
};

// ============ SEO API ============
app.get("/api/seo", (req, res) => {
  res.json(seoSettings);
});

app.put("/api/seo", (req, res) => {
  seoSettings = { ...seoSettings, ...req.body };
  res.json(seoSettings);
});

// ============ MESSAGES API ============
app.get("/api/messages", (req, res) => {
  res.json(messages);
});

app.put("/api/messages/:id", (req, res) => {
  const msgIndex = messages.findIndex((m) => m.id === parseInt(req.params.id));
  if (msgIndex === -1) {
    return res.status(404).json({ error: "Message not found" });
  }
  const { status } = req.body;
  messages[msgIndex] = { ...messages[msgIndex], status };
  res.json(messages[msgIndex]);
});

app.post("/api/messages", (req, res) => {
  const { name, email, subject, msg } = req.body;
  const newMessage = {
    id: messages.length + 1,
    name,
    email,
    subject,
    msg,
    date: "Today",
    status: "New",
  };
  messages.unshift(newMessage);
  res.status(201).json(newMessage);
});

app.use((err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    if (err.code === "LIMIT_FILE_SIZE") {
      return res.status(400).json({ error: "File too large. Max 5MB allowed." });
    }
    return res.status(400).json({ error: err.message });
  }
  if (err) {
    return res.status(400).json({ error: err.message });
  }
  next();
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});