import Gallery from "../models/Gallery.js";
import { uploadSingle, deleteFile } from "../middleware/upload.js";

export const getGallery = async (req, res) => {
  try {
    const { category, isActive, page = 1, limit = 20 } = req.query;
    
    let query = {};
    if (category) query.category = category;
    if (isActive !== undefined) query.isActive = isActive === "true";
    else query.isActive = true;

    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;

    const gallery = await Gallery.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limitNum);

    const total = await Gallery.countDocuments(query);

    res.json({
      success: true,
      gallery,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        pages: Math.ceil(total / limitNum),
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createGallery = async (req, res) => {
  try {
    let image = "";
    if (req.file) {
      image = `/uploads/${req.file.filename}`;
    } else if (req.body.image) {
      image = req.body.image;
    }

    const galleryData = {
      ...req.body,
      image,
    };

    const gallery = await Gallery.create(galleryData);
    res.status(201).json({ success: true, gallery });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const uploadImage = async (req, res) => {
  try {
    const { title, location, category, tags } = req.body;
    
    if (!req.file) {
      return res.status(400).json({ success: false, message: "No file uploaded" });
    }
    
    const gallery = await Gallery.create({
      title: title || "Gallery Image",
      location,
      category,
      tags: tags ? JSON.parse(tags) : [],
      image: `/uploads/${req.file.filename}`,
    });
    
    res.status(201).json({ success: true, gallery });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateGallery = async (req, res) => {
  try {
    const gallery = await Gallery.findById(req.params.id);
    
    if (!gallery) {
      return res.status(404).json({ success: false, message: "Image not found" });
    }

    // Handle image update
    let image = gallery.image;
    if (req.file) {
      if (gallery.image) {
        deleteFile(gallery.image);
      }
      image = `/uploads/${req.file.filename}`;
    } else if (req.body.image !== undefined) {
      image = req.body.image;
    }

    const updateData = {
      ...req.body,
      image,
    };

    const updatedGallery = await Gallery.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );
    
    res.json({ success: true, gallery: updatedGallery });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteGallery = async (req, res) => {
  try {
    const gallery = await Gallery.findById(req.params.id);
    
    if (!gallery) {
      return res.status(404).json({ success: false, message: "Image not found" });
    }
    
    // Delete associated image file
    if (gallery.image) {
      deleteFile(gallery.image);
    }
    
    await Gallery.findByIdAndDelete(req.params.id);
    
    res.json({ success: true, message: "Image deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export default { 
  getGallery, 
  createGallery, 
  uploadImage, 
  updateGallery, 
  deleteGallery 
};
