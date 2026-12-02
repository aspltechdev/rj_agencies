import express from "express";
import prisma from "../config/prisma.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const {
      customerName,
      phone,
      email,
      message,
      quantity,
      productId
    } = req.body;

    if (!customerName || !phone) {
      return res.status(400).json({
        success: false,
        message: "Name and phone are required"
      });
    }

    const enquiry = await prisma.enquiry.create({
      data: {
        customerName,
        phone,
        email,
        message,
        quantity,
        productId: productId || null
      }
    });

    res.status(201).json({
      success: true,
      message: "Enquiry submitted successfully",
      data: enquiry
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

export default router;