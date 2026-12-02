
// import express from "express";

// import {
//   getCategories,
//   getCategoryBySlug,
//   createCategory,
//   updateCategory,
//   deleteCategory,
//   permanentlyDeleteCategory,
//   uploadCategoryImageFile,
//   removeCategoryImage,
// } from "../controllers/categoryController.js";

// import uploadCategoryImage from "../middlewares/categoryUploadMiddleware.js";
// import protect from "../middlewares/authMiddleware.js";

// const router = express.Router();

// // --------------------------------------------------
// // PUBLIC CATEGORY ROUTES
// // --------------------------------------------------

// // Get all categories with search, filters and pagination
// router.get("/", getCategories);

// // Get single active category by slug
// router.get("/:slug", getCategoryBySlug);

// // --------------------------------------------------
// // PROTECTED ADMIN CATEGORY ROUTES
// // --------------------------------------------------

// // Create category
// router.post("/", protect, createCategory);

// // Update category / restore inactive category
// router.put("/:id", protect, updateCategory);

// // Deactivate category (soft delete)
// router.delete("/:id", protect, deleteCategory);

// // Permanently delete category
// router.delete(
//   "/:id/permanent",
//   protect,
//   permanentlyDeleteCategory
// );

// // Upload or replace category image
// router.post(
//   "/:id/image",
//   protect,
//   uploadCategoryImage.single("image"),
//   uploadCategoryImageFile
// );

// // Remove category image
// router.delete(
//   "/:id/image",
//   protect,
//   removeCategoryImage
// );

// export default router;


import express from "express";

import {
  getCategories,
  getCategoryBySlug,
  createCategory,
  updateCategory,
  deleteCategory,
  permanentlyDeleteCategory,
  uploadCategoryImageFile,
  removeCategoryImage,
} from "../controllers/categoryController.js";

import upload, {
  setUploadFolder,
} from "../middlewares/uploadMiddleware.js";

import protect from "../middlewares/authMiddleware.js";

const router = express.Router();

// ==========================================
// PUBLIC CATEGORY ROUTES
// ==========================================

// Get all categories
router.get("/", getCategories);

// Get single category by slug
router.get("/:slug", getCategoryBySlug);

// ==========================================
// PROTECTED ADMIN CATEGORY ROUTES
// ==========================================

// Create category
router.post("/", protect, createCategory);

// Update category / restore inactive category
router.put("/:id", protect, updateCategory);

// Deactivate category
router.delete("/:id", protect, deleteCategory);

// Permanently delete category
router.delete(
  "/:id/permanent",
  protect,
  permanentlyDeleteCategory
);

// ==========================================
// CATEGORY IMAGE MANAGEMENT
// ==========================================

// Upload / replace category image
router.post(
  "/:id/image",
  protect,
  setUploadFolder("categories"),
  upload.single("image"),
  uploadCategoryImageFile
);

// Remove category image
router.delete(
  "/:id/image",
  protect,
  removeCategoryImage
);

export default router;
