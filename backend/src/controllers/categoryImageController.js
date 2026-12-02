
import prisma from "../config/prisma.js";
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const currentFile = fileURLToPath(import.meta.url);
const currentDirectory = path.dirname(currentFile);

const uploadDirectory = path.resolve(
  currentDirectory,
  "../../uploads/categories"
);

const deleteLocalImage = async (imageUrl) => {
  if (!imageUrl || !imageUrl.startsWith("/uploads/categories/")) {
    return;
  }

  const filename = path.basename(imageUrl);
  const filePath = path.resolve(uploadDirectory, filename);

  try {
    await fs.unlink(filePath);
  } catch (error) {
    if (error.code !== "ENOENT") {
      console.error("Image cleanup failed:", error);
    }
  }
};

// POST /api/categories/:id/image
export const uploadCategoryImageFile = async (req, res) => {
  let uploadedFilePath = null;

  try {
    const { id } = req.params;

    if (req.file) {
      uploadedFilePath = req.file.path;
    }

    const category = await prisma.category.findUnique({
      where: { id },
    });

    if (!category) {
      if (uploadedFilePath) {
        await fs.unlink(uploadedFilePath).catch(() => {});
      }

      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please select a category image",
      });
    }

    const imageUrl = `/uploads/categories/${req.file.filename}`;

    const updatedCategory = await prisma.category.update({
      where: { id },
      data: { image: imageUrl },
    });

    // Remove previous image only after the database update succeeds.
    if (category.image && category.image !== imageUrl) {
      await deleteLocalImage(category.image);
    }

    return res.status(200).json({
      success: true,
      message: "Category image uploaded successfully",
      data: updatedCategory,
    });
  } catch (error) {
    if (uploadedFilePath) {
      await fs.unlink(uploadedFilePath).catch(() => {});
    }

    console.error("Category image upload error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to upload category image",
    });
  }
};
