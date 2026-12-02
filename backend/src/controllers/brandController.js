
import prisma from "../config/prisma.js";
import fs from "fs";
import path from "path";

// ==========================================
// HELPERS
// ==========================================

const createSlug = (value = "") => {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
};

const deleteLocalFile = (filePath) => {
  if (!filePath) return;

  const filename = path.basename(filePath);
  const absolutePath = path.resolve("uploads", "brands", filename);

  if (fs.existsSync(absolutePath)) {
    try {
      fs.unlinkSync(absolutePath);
    } catch (error) {
      console.error("Logo deletion error:", error);
    }
  }
};

// ==========================================
// 1. GET ALL BRANDS
// GET /api/brands
// ==========================================

export const getBrands = async (req, res) => {
  try {
    const {
      search = "",
      status = "",
      page = 1,
      limit = 10,
    } = req.query;

    const currentPage = Math.max(1, Number(page) || 1);
    const pageLimit = Math.min(100, Math.max(1, Number(limit) || 10));
    const skip = (currentPage - 1) * pageLimit;

    const where = {};

    if (search.trim()) {
      where.OR = [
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
      ];
    }

    if (status === "active") {
      where.isActive = true;
    } else if (status === "inactive") {
      where.isActive = false;
    }

    const [brands, total] = await Promise.all([
      prisma.brand.findMany({
        where,
        skip,
        take: pageLimit,
        orderBy: {
          createdAt: "desc",
        },
        include: {
          _count: {
            select: {
              products: true,
            },
          },
        },
      }),

      prisma.brand.count({ where }),
    ]);

    return res.status(200).json({
      success: true,
      message: "Brands fetched successfully",
      data: brands,
      pagination: {
        page: currentPage,
        limit: pageLimit,
        total,
        totalPages: Math.ceil(total / pageLimit),
      },
    });
  } catch (error) {
    console.error("Get brands error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch brands",
    });
  }
};

// ==========================================
// 2. GET BRAND BY ID
// GET /api/brands/id/:id
// ==========================================

export const getBrandById = async (req, res) => {
  try {
    const { id } = req.params;

    const brand = await prisma.brand.findUnique({
      where: { id },
      include: {
        _count: {
          select: {
            products: true,
          },
        },
      },
    });

    if (!brand) {
      return res.status(404).json({
        success: false,
        message: "Brand not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Brand details fetched successfully",
      data: brand,
    });
  } catch (error) {
    console.error("Get brand by ID error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch brand details",
    });
  }
};

// ==========================================
// 3. GET BRAND BY SLUG
// GET /api/brands/:slug
// ==========================================

export const getBrandBySlug = async (req, res) => {
  try {
    const { slug } = req.params;

    const brand = await prisma.brand.findFirst({
      where: {
        slug,
        isActive: true,
      },
      include: {
        products: {
          where: {
            isActive: true,
          },
          include: {
            category: true,
            images: {
              orderBy: {
                isPrimary: "desc",
              },
            },
          },
        },
      },
    });

    if (!brand) {
      return res.status(404).json({
        success: false,
        message: "Brand not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Brand fetched successfully",
      data: brand,
    });
  } catch (error) {
    console.error("Get brand by slug error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch brand",
    });
  }
};

// ==========================================
// 4. CREATE BRAND
// POST /api/brands
// ==========================================

export const createBrand = async (req, res) => {
  try {
    const { name, slug, description, isActive = true } = req.body;

    if (!name?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Brand name is required",
      });
    }

    const cleanName = name.trim();
    const finalSlug = createSlug(slug?.trim() || cleanName);

    if (!finalSlug) {
      return res.status(400).json({
        success: false,
        message: "A valid brand slug is required",
      });
    }

    const duplicate = await prisma.brand.findFirst({
      where: {
        OR: [
          {
            name: {
              equals: cleanName,
              mode: "insensitive",
            },
          },
          {
            slug: {
              equals: finalSlug,
              mode: "insensitive",
            },
          },
        ],
      },
    });

    if (duplicate) {
      return res.status(409).json({
        success: false,
        message: `Brand name or slug already exists: ${duplicate.name}`,
      });
    }

    const brand = await prisma.brand.create({
      data: {
        name: cleanName,
        slug: finalSlug,
        description: description?.trim() || null,
        isActive: isActive === true || isActive === "true",
      },
    });

    return res.status(201).json({
      success: true,
      message: "Brand created successfully",
      data: brand,
    });
  } catch (error) {
    console.error("Create brand error:", error);

    if (error.code === "P2002") {
      return res.status(409).json({
        success: false,
        message: "Brand name or slug already exists",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Unable to create brand",
    });
  }
};

// ==========================================
// 5. UPDATE BRAND
// PUT /api/brands/:id
// ==========================================

export const updateBrand = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, slug, description, isActive } = req.body;

    const currentBrand = await prisma.brand.findUnique({
      where: { id },
    });

    if (!currentBrand) {
      return res.status(404).json({
        success: false,
        message: "Brand not found",
      });
    }

    const cleanName =
      name !== undefined ? name.trim() : currentBrand.name;

    if (!cleanName) {
      return res.status(400).json({
        success: false,
        message: "Brand name cannot be empty",
      });
    }

    const finalSlug = createSlug(
      slug !== undefined
        ? slug.trim()
        : name !== undefined
          ? cleanName
          : currentBrand.slug
    );

    if (!finalSlug) {
      return res.status(400).json({
        success: false,
        message: "A valid brand slug is required",
      });
    }

    const duplicate = await prisma.brand.findFirst({
      where: {
        id: { not: id },
        OR: [
          {
            name: {
              equals: cleanName,
              mode: "insensitive",
            },
          },
          {
            slug: {
              equals: finalSlug,
              mode: "insensitive",
            },
          },
        ],
      },
    });

    if (duplicate) {
      return res.status(409).json({
        success: false,
        message: `Another brand already exists: ${duplicate.name}`,
      });
    }

    const data = {
      name: cleanName,
      slug: finalSlug,
    };

    if (description !== undefined) {
      data.description = description.trim() || null;
    }

    if (isActive !== undefined) {
      if (
        ![true, false, "true", "false"].includes(isActive)
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid brand status",
        });
      }

      data.isActive = isActive === true || isActive === "true";
    }

    const updatedBrand = await prisma.brand.update({
      where: { id },
      data,
    });

    return res.status(200).json({
      success: true,
      message: "Brand updated successfully",
      data: updatedBrand,
    });
  } catch (error) {
    console.error("Update brand error:", error);

    if (error.code === "P2002") {
      return res.status(409).json({
        success: false,
        message: "Brand name or slug already exists",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Unable to update brand",
    });
  }
};

// ==========================================
// 6. UPLOAD / REPLACE BRAND LOGO
// POST /api/brands/:id/logo
// ==========================================

export const uploadBrandLogo = async (req, res) => {
  try {
    const { id } = req.params;

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please select a logo image",
      });
    }

    const brand = await prisma.brand.findUnique({
      where: { id },
    });

    if (!brand) {
      deleteLocalFile(req.file.filename);

      return res.status(404).json({
        success: false,
        message: "Brand not found",
      });
    }

    const logoPath = `/uploads/brands/${req.file.filename}`;

    const updatedBrand = await prisma.brand.update({
      where: { id },
      data: {
        logo: logoPath,
      },
    });

    if (brand.logo && brand.logo !== logoPath) {
      deleteLocalFile(brand.logo);
    }

    return res.status(200).json({
      success: true,
      message: "Brand logo uploaded successfully",
      data: updatedBrand,
    });
  } catch (error) {
    if (req.file) {
      deleteLocalFile(req.file.filename);
    }

    console.error("Upload brand logo error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to upload brand logo",
    });
  }
};

// ==========================================
// 7. REMOVE BRAND LOGO
// DELETE /api/brands/:id/logo
// ==========================================

export const removeBrandLogo = async (req, res) => {
  try {
    const { id } = req.params;

    const brand = await prisma.brand.findUnique({
      where: { id },
    });

    if (!brand) {
      return res.status(404).json({
        success: false,
        message: "Brand not found",
      });
    }

    if (!brand.logo) {
      return res.status(200).json({
        success: true,
        message: "Brand has no logo to remove",
        data: brand,
      });
    }

    const updatedBrand = await prisma.brand.update({
      where: { id },
      data: {
        logo: null,
      },
    });

    deleteLocalFile(brand.logo);

    return res.status(200).json({
      success: true,
      message: "Brand logo removed successfully",
      data: updatedBrand,
    });
  } catch (error) {
    console.error("Remove brand logo error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to remove brand logo",
    });
  }
};

// ==========================================
// 8. DELETE BRAND - SOFT DELETE
// DELETE /api/brands/:id
// ==========================================


export const deleteBrand = async (req, res) => {
  try {
    const { id } = req.params;

    const brand = await prisma.brand.findUnique({
      where: { id },
      include: {
        _count: {
          select: {
            products: true,
          },
        },
      },
    });

    if (!brand) {
      return res.status(404).json({
        success: false,
        message: "Brand not found",
      });
    }

    // Permanently delete linked products and brand
    await prisma.$transaction(async (tx) => {
      // Delete product images first if your schema
      // does not cascade product image deletion.
      const products = await tx.product.findMany({
        where: { brandId: id },
        select: { id: true },
      });

      const productIds = products.map((product) => product.id);

      if (productIds.length > 0) {
        await tx.productImage.deleteMany({
          where: {
            productId: { in: productIds },
          },
        });

        await tx.product.deleteMany({
          where: { brandId: id },
        });
      }

      await tx.brand.delete({
        where: { id },
      });
    });

    // Remove logo from local storage after successful DB transaction
    if (brand.logo) {
      deleteLocalFile(brand.logo);
    }

    return res.status(200).json({
      success: true,
      message: `Brand permanently deleted. ${brand._count.products} linked product(s) were also deleted.`,
      data: {
        id: brand.id,
        name: brand.name,
        deletedProducts: brand._count.products,
      },
    });
  } catch (error) {
    console.error("Permanent brand deletion error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to permanently delete brand",
      error: error.message,
    });
  }
};
