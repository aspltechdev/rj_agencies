
import prisma from "../config/prisma.js";
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

// --------------------------------------------------
// UPLOAD DIRECTORY
// --------------------------------------------------

const currentFile = fileURLToPath(import.meta.url);
const currentDirectory = path.dirname(currentFile);

const categoryUploadDirectory = path.resolve(
  currentDirectory,
  "../../uploads/categories"
);

// --------------------------------------------------
// IMAGE CLEANUP HELPER
// --------------------------------------------------

const deleteCategoryImageFile = async (imageUrl) => {
  if (
    !imageUrl ||
    !imageUrl.startsWith("/uploads/categories/")
  ) {
    return;
  }

  const filename = path.basename(imageUrl);

  const filePath = path.resolve(
    categoryUploadDirectory,
    filename
  );

  try {
    await fs.unlink(filePath);
  } catch (error) {
    if (error.code !== "ENOENT") {
      console.error("Category image cleanup error:", error);
    }
  }
};

// --------------------------------------------------
// GET ALL CATEGORIES
// GET /api/categories
// --------------------------------------------------

export const getCategories = async (req, res) => {
  try {
    const {
      search = "",
      page = 1,
      limit = 10,
      status = "all",
    } = req.query;

    const currentPage = Math.max(1, Number(page) || 1);
    const pageSize = Math.min(
      100,
      Math.max(1, Number(limit) || 10)
    );

    const where = {
      ...(status === "active" ? { isActive: true } : {}),
      ...(status === "inactive" ? { isActive: false } : {}),

      ...(search.trim()
        ? {
            OR: [
              {
                name: {
                  contains: search.trim(),
                  mode: "insensitive",
                },
              },
              {
                slug: {
                  contains: search.trim(),
                  mode: "insensitive",
                },
              },
            ],
          }
        : {}),
    };

    const [categories, total] = await Promise.all([
      prisma.category.findMany({
        where,
        include: {
          _count: {
            select: {
              products: true,
            },
          },
        },
        orderBy: {
          createdAt: "desc",
        },
        skip: (currentPage - 1) * pageSize,
        take: pageSize,
      }),

      prisma.category.count({ where }),
    ]);

    return res.status(200).json({
      success: true,
      message: "Categories fetched successfully",
      data: categories,
      pagination: {
        total,
        page: currentPage,
        limit: pageSize,
        totalPages: Math.ceil(total / pageSize),
      },
    });
  } catch (error) {
    console.error("Get categories error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch categories",
    });
  }
};

// --------------------------------------------------
// GET CATEGORY BY SLUG
// GET /api/categories/:slug
// --------------------------------------------------

export const getCategoryBySlug = async (req, res) => {
  try {
    const category = await prisma.category.findFirst({
      where: {
        slug: req.params.slug,
        isActive: true,
      },
      include: {
        _count: {
          select: {
            products: true,
          },
        },
      },
    });

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: category,
    });
  } catch (error) {
    console.error("Get category by slug error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch category",
    });
  }
};

// --------------------------------------------------
// CREATE CATEGORY
// POST /api/categories
// --------------------------------------------------

export const createCategory = async (req, res) => {
  try {
    const {
      name,
      slug,
      description,
      isActive,
    } = req.body;

    if (!name?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Category name is required",
      });
    }

    const finalSlug =
      slug?.trim() ||
      name
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");

    if (!finalSlug) {
      return res.status(400).json({
        success: false,
        message: "A valid category slug is required",
      });
    }

    const existingCategory = await prisma.category.findFirst({
      where: {
        OR: [
          {
            name: {
              equals: name.trim(),
              mode: "insensitive",
            },
          },
          {
            slug: finalSlug,
          },
        ],
      },
    });

    if (existingCategory) {
      return res.status(409).json({
        success: false,
        message: "Category name or slug already exists",
      });
    }

    const category = await prisma.category.create({
      data: {
        name: name.trim(),
        slug: finalSlug,
        description: description?.trim() || null,
        isActive:
          isActive === undefined
            ? true
            : isActive === true || isActive === "true",
      },
    });

    return res.status(201).json({
      success: true,
      message: "Category created successfully",
      data: category,
    });
  } catch (error) {
    console.error("Create category error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to create category",
    });
  }
};

// --------------------------------------------------
// UPDATE CATEGORY
// PUT /api/categories/:id
// --------------------------------------------------

export const updateCategory = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      name,
      slug,
      description,
      isActive,
    } = req.body;

    const currentCategory = await prisma.category.findUnique({
      where: { id },
    });

    if (!currentCategory) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    const finalName = name?.trim() || currentCategory.name;

    const finalSlug =
      slug?.trim() ||
      (name
        ? finalName
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-|-$/g, "")
        : currentCategory.slug);

    if (!finalSlug) {
      return res.status(400).json({
        success: false,
        message: "A valid category slug is required",
      });
    }

    const duplicateCategory = await prisma.category.findFirst({
      where: {
        id: { not: id },
        OR: [
          {
            name: {
              equals: finalName,
              mode: "insensitive",
            },
          },
          {
            slug: finalSlug,
          },
        ],
      },
    });

    if (duplicateCategory) {
      return res.status(409).json({
        success: false,
        message: "Another category already uses this name or slug",
      });
    }

    const updateData = {
      name: finalName,
      slug: finalSlug,

      description:
        description !== undefined
          ? description?.trim() || null
          : currentCategory.description,
    };

    if (isActive !== undefined) {
      updateData.isActive =
        isActive === true || isActive === "true";
    }

    const category = await prisma.category.update({
      where: { id },
      data: updateData,
    });

    return res.status(200).json({
      success: true,
      message: "Category updated successfully",
      data: category,
    });
  } catch (error) {
    console.error("Update category error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update category",
    });
  }
};

// --------------------------------------------------
// DEACTIVATE CATEGORY
// DELETE /api/categories/:id
// --------------------------------------------------

export const deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;

    const category = await prisma.category.findUnique({
      where: { id },
      include: {
        _count: {
          select: {
            products: true,
          },
        },
      },
    });

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    if (!category.isActive) {
      return res.status(400).json({
        success: false,
        message: "Category is already inactive",
      });
    }

    if (category._count.products > 0) {
      return res.status(409).json({
        success: false,
        message: `This category has ${category._count.products} associated product(s). Reassign or remove them before deactivating it.`,
      });
    }

    await prisma.category.update({
      where: { id },
      data: {
        isActive: false,
      },
    });

    return res.status(200).json({
      success: true,
      message: "Category deactivated successfully",
    });
  } catch (error) {
    console.error("Deactivate category error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to deactivate category",
    });
  }
};

// --------------------------------------------------
// PERMANENTLY DELETE CATEGORY
// DELETE /api/categories/:id/permanent
// --------------------------------------------------

export const permanentlyDeleteCategory = async (req, res) => {
  try {
    const { id } = req.params;

    const category = await prisma.category.findUnique({
      where: { id },
      include: {
        _count: {
          select: {
            products: true,
          },
        },
      },
    });

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    if (category._count.products > 0) {
      return res.status(409).json({
        success: false,
        message: `Cannot permanently delete this category. It has ${category._count.products} associated product(s). Reassign or remove them first.`,
      });
    }

    // Permanently remove category from database.
    await prisma.category.delete({
      where: { id },
    });

    // Remove the category image from local storage.
    await deleteCategoryImageFile(category.image);

    return res.status(200).json({
      success: true,
      message: "Category permanently deleted successfully",
    });
  } catch (error) {
    console.error("Permanent category delete error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to permanently delete category",
    });
  }
};

// --------------------------------------------------
// UPLOAD / REPLACE CATEGORY IMAGE
// POST /api/categories/:id/image
// --------------------------------------------------

export const uploadCategoryImageFile = async (req, res) => {
  let uploadedFilePath = null;

  try {
    const { id } = req.params;

    if (req.file) {
      uploadedFilePath = req.file.path;
    }

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please select a category image",
      });
    }

    const category = await prisma.category.findUnique({
      where: { id },
    });

    if (!category) {
      await fs.unlink(uploadedFilePath).catch(() => {});

      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    const imageUrl = `/uploads/categories/${req.file.filename}`;

    const updatedCategory = await prisma.category.update({
      where: { id },
      data: {
        image: imageUrl,
      },
    });

    // Delete previous image after successful DB update.
    if (category.image && category.image !== imageUrl) {
      await deleteCategoryImageFile(category.image);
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

// --------------------------------------------------
// REMOVE CATEGORY IMAGE
// DELETE /api/categories/:id/image
// --------------------------------------------------

export const removeCategoryImage = async (req, res) => {
  try {
    const { id } = req.params;

    const category = await prisma.category.findUnique({
      where: { id },
    });

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    if (!category.image) {
      return res.status(400).json({
        success: false,
        message: "Category does not have an image",
      });
    }

    const oldImage = category.image;

    await prisma.category.update({
      where: { id },
      data: {
        image: null,
      },
    });

    await deleteCategoryImageFile(oldImage);

    return res.status(200).json({
      success: true,
      message: "Category image removed successfully",
    });
  } catch (error) {
    console.error("Remove category image error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to remove category image",
    });
  }
};
