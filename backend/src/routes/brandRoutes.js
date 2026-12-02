
import express from "express";

import {
  getBrands,
  getBrandById,
  getBrandBySlug,
  createBrand,
  updateBrand,
  uploadBrandLogo,
  removeBrandLogo,
  deleteBrand,
} from "../controllers/brandController.js";

import protect from "../middlewares/authMiddleware.js";
import upload, {
  setUploadFolder,
} from "../middlewares/uploadMiddleware.js";

const router = express.Router();

// ==========================================
// PUBLIC ROUTES
// ==========================================

// Get all brands
router.get("/", getBrands);

// ==========================================
// BRAND DETAILS
// ==========================================

// Admin: Get brand by ID
// Keep this before /:slug
router.get("/id/:id", protect, getBrandById);

// Public: Get brand by slug
router.get("/:slug", getBrandBySlug);

// ==========================================
// ADMIN BRAND CRUD
// ==========================================

// Create brand
router.post("/", protect, createBrand);

// Update brand
router.put("/:id", protect, updateBrand);

// Soft delete / deactivate brand
router.delete("/:id", protect, deleteBrand);

// ==========================================
// BRAND LOGO MANAGEMENT
// ==========================================

// Upload or replace logo
router.post(
  "/:id/logo",
  protect,
  setUploadFolder("brands"),
  upload.single("logo"),
  uploadBrandLogo
);

// Remove logo
router.delete(
  "/:id/logo",
  protect,
  removeBrandLogo
);

export default router;
