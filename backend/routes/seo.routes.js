import express from "express";
import { getSEO, updateSEO } from "../controllers/seo.controller.js";
import { protect, admin } from "../middleware/auth.js";

const router = express.Router();

router.get("/", getSEO);
router.put("/", protect, admin, updateSEO);

export default router;