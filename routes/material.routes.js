import express from "express";
import { protectRoute } from "../middleware/auth.middleware.js";
import upload from "../middleware/upload.middleware.js"; // ✅ Multer middleware separated cleanly

import {
  uploadMaterial,
  getAllMaterials,
} from "../controllers/material.controllers.js";

const router = express.Router();

// -----------------------
// Material Routes
// -----------------------

// Upload Material (Teacher only)
router.post("/upload", protectRoute, upload.single("file"), uploadMaterial);

// Get all materials
router.get("/", protectRoute, getAllMaterials);

export default router;
