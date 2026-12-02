
import prisma from "../config/prisma.js";
import fs from "fs";
import path from "path";

const deleteLocalFile = (fileUrl) => {
  if (!fileUrl) return;

  const relativePath = fileUrl.replace(/^\/uploads\//, "");
  const filePath = path.resolve("uploads", relativePath);

  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
  }
};

const parseDate = (value) => {
  if (!value) return null;

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    throw new Error("Invalid date provided.");
  }

  return date;
};

// GET ALL BANNERS
export const getBanners = async (req, res) => {
  try {
    const { search = "", status = "" } = req.query;

    const where = {};

    if (search.trim()) {
      where.OR = [
        { title: { contains: search.trim(), mode: "insensitive" } },
        { subtitle: { contains: search.trim(), mode: "insensitive" } },
      ];
    }

    if (status === "active") where.isActive = true;
    if (status === "inactive") where.isActive = false;

    const banners = await prisma.banner.findMany({
      where,
      orderBy: [
        { displayOrder: "asc" },
        { createdAt: "desc" },
      ],
    });

    return res.status(200).json({
      success: true,
      count: banners.length,
      data: banners,
    });
  } catch (error) {
    console.error("Get banners error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch banners.",
    });
  }
};

// GET BANNER BY ID
export const getBannerById = async (req, res) => {
  try {
    const banner = await prisma.banner.findUnique({
      where: { id: req.params.id },
    });

    if (!banner) {
      return res.status(404).json({
        success: false,
        message: "Banner not found.",
      });
    }

    return res.status(200).json({
      success: true,
      data: banner,
    });
  } catch (error) {
    console.error("Get banner error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch banner.",
    });
  }
};

// CREATE BANNER
export const createBanner = async (req, res) => {
  try {
    const {
      title,
      subtitle,
      description,
      buttonText,
      buttonLink,
      displayOrder,
      isActive,
      startDate,
      endDate,
    } = req.body;

    if (!title?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Banner title is required.",
      });
    }

    const parsedStartDate = parseDate(startDate);
    const parsedEndDate = parseDate(endDate);

    if (
      parsedStartDate &&
      parsedEndDate &&
      parsedEndDate < parsedStartDate
    ) {
      return res.status(400).json({
        success: false,
        message: "End date must be after start date.",
      });
    }

    const banner = await prisma.banner.create({
      data: {
        title: title.trim(),
        subtitle: subtitle?.trim() || null,
        description: description?.trim() || null,
        buttonText: buttonText?.trim() || null,
        buttonLink: buttonLink?.trim() || null,
        displayOrder: Number(displayOrder) || 0,
        isActive: isActive === undefined ? true : isActive === "true" || isActive === true,
        startDate: parsedStartDate,
        endDate: parsedEndDate,
      },
    });

    return res.status(201).json({
      success: true,
      message: "Banner created successfully.",
      data: banner,
    });
  } catch (error) {
    console.error("Create banner error:", error);

    return res.status(400).json({
      success: false,
      message: error.message || "Failed to create banner.",
    });
  }
};

// UPDATE BANNER
export const updateBanner = async (req, res) => {
  try {
    const { id } = req.params;

    const existingBanner = await prisma.banner.findUnique({
      where: { id },
    });

    if (!existingBanner) {
      return res.status(404).json({
        success: false,
        message: "Banner not found.",
      });
    }

    const {
      title,
      subtitle,
      description,
      buttonText,
      buttonLink,
      displayOrder,
      isActive,
      startDate,
      endDate,
    } = req.body;

    const parsedStartDate =
      startDate === undefined
        ? existingBanner.startDate
        : parseDate(startDate);

    const parsedEndDate =
      endDate === undefined
        ? existingBanner.endDate
        : parseDate(endDate);

    if (
      parsedStartDate &&
      parsedEndDate &&
      parsedEndDate < parsedStartDate
    ) {
      return res.status(400).json({
        success: false,
        message: "End date must be after start date.",
      });
    }

    const banner = await prisma.banner.update({
      where: { id },
      data: {
        ...(title !== undefined && { title: title.trim() }),
        ...(subtitle !== undefined && { subtitle: subtitle.trim() || null }),
        ...(description !== undefined && { description: description.trim() || null }),
        ...(buttonText !== undefined && { buttonText: buttonText.trim() || null }),
        ...(buttonLink !== undefined && { buttonLink: buttonLink.trim() || null }),
        ...(displayOrder !== undefined && {
          displayOrder: Number(displayOrder) || 0,
        }),
        ...(isActive !== undefined && {
          isActive: isActive === "true" || isActive === true,
        }),
        ...(startDate !== undefined && { startDate: parsedStartDate }),
        ...(endDate !== undefined && { endDate: parsedEndDate }),
      },
    });

    return res.status(200).json({
      success: true,
      message: "Banner updated successfully.",
      data: banner,
    });
  } catch (error) {
    console.error("Update banner error:", error);

    return res.status(400).json({
      success: false,
      message: error.message || "Failed to update banner.",
    });
  }
};

// UPLOAD DESKTOP AND MOBILE BANNER IMAGES
export const uploadBannerImages = async (req, res) => {
  try {
    const { id } = req.params;

    const existingBanner = await prisma.banner.findUnique({
      where: { id },
    });

    if (!existingBanner) {
      return res.status(404).json({
        success: false,
        message: "Banner not found.",
      });
    }

    const desktopFile = req.files?.desktopImage?.[0];
    const mobileFile = req.files?.mobileImage?.[0];

    if (!desktopFile && !mobileFile) {
      return res.status(400).json({
        success: false,
        message: "Please select at least one banner image.",
      });
    }

    const updateData = {};

    if (desktopFile) {
      updateData.desktopImage = `/uploads/banners/${desktopFile.filename}`;
    }

    if (mobileFile) {
      updateData.mobileImage = `/uploads/banners/${mobileFile.filename}`;
    }

    const banner = await prisma.banner.update({
      where: { id },
      data: updateData,
    });

    if (desktopFile) deleteLocalFile(existingBanner.desktopImage);
    if (mobileFile) deleteLocalFile(existingBanner.mobileImage);

    return res.status(200).json({
      success: true,
      message: "Banner images uploaded successfully.",
      data: banner,
    });
  } catch (error) {
    console.error("Upload banner images error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to upload banner images.",
    });
  }
};

// DELETE ONE BANNER IMAGE
export const deleteBannerImage = async (req, res) => {
  try {
    const { id, imageType } = req.params;

    const fieldMap = {
      desktop: "desktopImage",
      mobile: "mobileImage",
    };

    const field = fieldMap[imageType];

    if (!field) {
      return res.status(400).json({
        success: false,
        message: "Invalid image type.",
      });
    }

    const banner = await prisma.banner.findUnique({
      where: { id },
    });

    if (!banner) {
      return res.status(404).json({
        success: false,
        message: "Banner not found.",
      });
    }

    const imagePath = banner[field];

    await prisma.banner.update({
      where: { id },
      data: { [field]: null },
    });

    deleteLocalFile(imagePath);

    return res.status(200).json({
      success: true,
      message: "Banner image deleted successfully.",
    });
  } catch (error) {
    console.error("Delete banner image error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete banner image.",
    });
  }
};

// PERMANENTLY DELETE BANNER
export const deleteBanner = async (req, res) => {
  try {
    const { id } = req.params;

    const banner = await prisma.banner.findUnique({
      where: { id },
    });

    if (!banner) {
      return res.status(404).json({
        success: false,
        message: "Banner not found.",
      });
    }

    await prisma.banner.delete({
      where: { id },
    });

    deleteLocalFile(banner.desktopImage);
    deleteLocalFile(banner.mobileImage);

    return res.status(200).json({
      success: true,
      message: "Banner permanently deleted.",
    });
  } catch (error) {
    console.error("Delete banner error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete banner.",
    });
  }
};
