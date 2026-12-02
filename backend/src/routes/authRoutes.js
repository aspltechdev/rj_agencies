
import express from "express";

import {
  adminLogin,
  getMe,
} from "../controllers/authController.js";

import protect from "../middlewares/authMiddleware.js";

const router = express.Router();

// Admin login
router.post("/login", adminLogin);

// Get logged-in admin profile
router.get("/me", protect, getMe);

export default router;
