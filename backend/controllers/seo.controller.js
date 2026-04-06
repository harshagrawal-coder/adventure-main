import SEO from "../models/SEO.js";

export const getSEO = async (req, res) => {
  try {
    const seoRecords = await SEO.find();
    const seoData = {};
    seoRecords.forEach(record => {
      seoData[record.key] = {
        title: record.title,
        description: record.description,
        keywords: record.keywords,
        ogImage: record.ogImage,
      };
    });
    res.json(seoData);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateSEO = async (req, res) => {
  try {
    const { global, homepage, tours, blog } = req.body;
    const sections = { global, homepage, tours, blog };
    
    for (const [key, data] of Object.entries(sections)) {
      await SEO.findOneAndUpdate(
        { key },
        { $set: data },
        { upsert: true, new: true }
      );
    }
    
    const updated = await SEO.find();
    const seoData = {};
    updated.forEach(record => {
      seoData[record.key] = {
        title: record.title,
        description: record.description,
        keywords: record.keywords,
        ogImage: record.ogImage,
      };
    });
    
    res.json({ success: true, ...seoData });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export default { getSEO, updateSEO };