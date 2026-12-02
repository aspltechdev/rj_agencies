import prisma from "../config/prisma.js";
import fs from "fs/promises";
import path from "path";

export const uploadProductImages = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await prisma.product.findUnique({
      where: { id },
      include: { images: true },
    });

    if (!product) {
      await Promise.all(
        (req.files || []).map((file) =>
          fs.unlink(file.path).catch(() => {})
        )
      );

      return res.status(404).json({
        success: false,
        message: "Product not found.",
      });
    }

    if (!req.files?.length) {
      return res.status(400).json({
        success: false,
        message: "Please select images.",
      });
    }

    if (product.images.length + req.files.length > 8) {
      await Promise.all(
        req.files.map((file) =>
          fs.unlink(file.path).catch(() => {})
        )
      );

      return res.status(400).json({
        success: false,
        message: "Maximum 8 images allowed per product.",
      });
    }

    const images = await prisma.$transaction(
      req.files.map((file, index) =>
        prisma.productImage.create({
          data: {
            productId: id,
            imageUrl: `/uploads/products/${file.filename}`,
            altText: product.name,
            isPrimary:
              product.images.length === 0 && index === 0,
          },
        })
      )
    );

    return res.status(201).json({
      success: true,
      message: "Product images uploaded successfully.",
      data: images,
    });
  } catch (error) {
    console.error("Image upload error:", error);

    await Promise.all(
      (req.files || []).map((file) =>
        fs.unlink(file.path).catch(() => {})
      )
    );

    return res.status(500).json({
      success: false,
      message: "Unable to upload product images.",
    });
  }
};

export const setPrimaryProductImage = async (req, res) => {
  try {
    const { id, imageId } = req.params;

    const image = await prisma.productImage.findFirst({
      where: {
        id: imageId,
        productId: id,
      },
    });

    if (!image) {
      return res.status(404).json({
        success: false,
        message: "Image not found.",
      });
    }

    await prisma.$transaction([
      prisma.productImage.updateMany({
        where: { productId: id },
        data: { isPrimary: false },
      }),
      prisma.productImage.update({
        where: { id: imageId },
        data: { isPrimary: true },
      }),
    ]);

    return res.json({
      success: true,
      message: "Primary image updated.",
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Unable to update primary image.",
    });
  }
};

export const deleteProductImage = async (req, res) => {
  try {
    const { id, imageId } = req.params;

    const image = await prisma.productImage.findFirst({
      where: {
        id: imageId,
        productId: id,
      },
    });

    if (!image) {
      return res.status(404).json({
        success: false,
        message: "Image not found.",
      });
    }

    const filePath = path.resolve(
      "uploads/products",
      path.basename(image.imageUrl)
    );

    await prisma.$transaction(async (tx) => {
      await tx.productImage.delete({
        where: { id: imageId },
      });

      if (image.isPrimary) {
        const nextImage = await tx.productImage.findFirst({
          where: { productId: id },
          orderBy: { createdAt: "asc" },
        });

        if (nextImage) {
          await tx.productImage.update({
            where: { id: nextImage.id },
            data: { isPrimary: true },
          });
        }
      }
    });

    await fs.unlink(filePath).catch((error) => {
      if (error.code !== "ENOENT") throw error;
    });

    return res.json({
      success: true,
      message: "Image deleted successfully.",
    });
  } catch (error) {
    console.error("Delete image error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to delete image.",
    });
  }
};