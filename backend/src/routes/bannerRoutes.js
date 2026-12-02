
import express from "express";

import {
  getBanners,
  getBannerById,
  createBanner,
  updateBanner,
  uploadBannerImages,
  deleteBannerImage,
  deleteBanner,
} from "../controllers/bannerController.js";

import protect from "../middlewares/authMiddleware.js";
import upload, {
  setUploadFolder,
} from "../middlewares/uploadMiddleware.js";

const router = express.Router();

// Public: fetch banners
router.get("/", getBanners);

// Admin: fetch banner by ID
router.get("/id/:id", protect, getBannerById);

// Admin: create banner
router.post("/", protect, createBanner);

// Admin: update banner
router.put("/:id", protect, updateBanner);

// Admin: upload desktop and mobile images
router.post(
  "/:id/images",
  protect,
  setUploadFolder("banners"),
  upload.fields([
    { name: "desktopImage", maxCount: 1 },
    { name: "mobileImage", maxCount: 1 },
  ]),
  uploadBannerImages
);

// Admin: delete individual image
router.delete(
  "/:id/images/:imageType",
  protect,
  deleteBannerImage
);

// Admin: permanently delete banner
router.delete("/:id", protect, deleteBanner);

export default router;
