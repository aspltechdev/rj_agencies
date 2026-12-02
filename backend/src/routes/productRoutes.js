
import express from "express";

import {
  getProducts,
  getProductBySlug,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/productController.js";

import {
  uploadProductImages,
  setPrimaryProductImage,
  deleteProductImage,
} from "../controllers/productImageController.js";

import protect from "../middlewares/authMiddleware.js";

import upload, {
  setUploadFolder,
} from "../middlewares/uploadMiddleware.js";

const router = express.Router();

// =====================================================
// PUBLIC PRODUCT ROUTES
// =====================================================

// Get all active products
router.get("/", getProducts);

// Get product by database ID for admin editing
// Must be before the dynamic slug route
router.get("/id/:id", protect, getProductById);

// Get single active product by slug
router.get("/:slug", getProductBySlug);

// =====================================================
// ADMIN PRODUCT MANAGEMENT
// =====================================================

// Create product
router.post("/", protect, createProduct);

// Update product
router.put("/:id", protect, updateProduct);

// Soft delete / deactivate product
router.delete("/:id", protect, deleteProduct);

// =====================================================
// PRODUCT IMAGE MANAGEMENT
// =====================================================

// Upload up to 8 product images
// FormData field name: images
router.post(
  "/:id/images",
  protect,
  setUploadFolder("products"),
  upload.array("images", 8),
  uploadProductImages
);

// Set selected image as primary
router.patch(
  "/:id/images/:imageId/primary",
  protect,
  setPrimaryProductImage
);

// Delete product image
router.delete(
  "/:id/images/:imageId",
  protect,
  deleteProductImage
);

export default router;
