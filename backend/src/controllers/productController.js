
// import prisma from "../config/prisma.js";

// // ==========================================
// // GET ALL PRODUCTS
// // Public API: GET /api/products
// // ==========================================

// export const getProducts = async (req, res) => {
//   try {
//     const {
//       search,
//       category,
//       brand,
//       featured,
//       page = 1,
//       limit = 12,
//     } = req.query;

//     const pageNumber = Math.max(1, parseInt(page, 10) || 1);
//     const limitNumber = Math.min(
//       100,
//       Math.max(1, parseInt(limit, 10) || 12)
//     );

//     const skip = (pageNumber - 1) * limitNumber;

//     const where = {
//       isActive: true,
//     };

//     if (search?.trim()) {
//       where.OR = [
//         {
//           name: {
//             contains: search.trim(),
//             mode: "insensitive",
//           },
//         },
//         {
//           description: {
//             contains: search.trim(),
//             mode: "insensitive",
//           },
//         },
//       ];
//     }

//     if (category) {
//       where.category = {
//         slug: category,
//         isActive: true,
//       };
//     }

//     if (brand) {
//       where.brand = {
//         name: {
//           equals: brand,
//           mode: "insensitive",
//         },
//       };
//     }

//     if (featured === "true") {
//       where.isFeatured = true;
//     }

//     const [products, total] = await prisma.$transaction([
//       prisma.product.findMany({
//         where,
//         skip,
//         take: limitNumber,
//         orderBy: [
//           { isFeatured: "desc" },
//           { createdAt: "desc" },
//         ],
//         include: {
//           category: true,
//           brand: true,
//           images: {
//             orderBy: {
//               isPrimary: "desc",
//             },
//           },
//         },
//       }),

//       prisma.product.count({ where }),
//     ]);

//     return res.status(200).json({
//       success: true,
//       message: "Products fetched successfully",
//       data: products,
//       pagination: {
//         total,
//         page: pageNumber,
//         limit: limitNumber,
//         totalPages: Math.ceil(total / limitNumber),
//       },
//     });
//   } catch (error) {
//     console.error("Get products error:", error);

//     return res.status(500).json({
//       success: false,
//       message: "Failed to fetch products",
//     });
//   }
// };


// // ==========================================
// // GET SINGLE PRODUCT BY SLUG
// // Public API: GET /api/products/:slug
// // ==========================================

// export const getProductBySlug = async (req, res) => {
//   try {
//     const { slug } = req.params;

//     const product = await prisma.product.findFirst({
//       where: {
//         slug,
//         isActive: true,
//         category: {
//           isActive: true,
//         },
//       },
//       include: {
//         category: true,
//         brand: true,
//         images: {
//           orderBy: {
//             isPrimary: "desc",
//           },
//         },
//       },
//     });

//     if (!product) {
//       return res.status(404).json({
//         success: false,
//         message: "Product not found",
//       });
//     }

//     return res.status(200).json({
//       success: true,
//       data: product,
//     });
//   } catch (error) {
//     console.error("Get product details error:", error);

//     return res.status(500).json({
//       success: false,
//       message: "Failed to fetch product details",
//     });
//   }
// };


// // ==========================================
// // CREATE PRODUCT
// // Admin API: POST /api/products
// // ==========================================

// export const createProduct = async (req, res) => {
//   try {
//     const {
//       name,
//       slug,
//       description,
//       packaging,
//       categoryId,
//       brandId,
//       availability = true,
//       isFeatured = false,
//     } = req.body;

//     if (!name?.trim() || !slug?.trim() || !categoryId) {
//       return res.status(400).json({
//         success: false,
//         message: "Name, slug and category are required",
//       });
//     }

//     const cleanSlug = slug.trim().toLowerCase();

//     const existingProduct = await prisma.product.findUnique({
//       where: { slug: cleanSlug },
//     });

//     if (existingProduct) {
//       return res.status(409).json({
//         success: false,
//         message: "A product with this slug already exists",
//       });
//     }

//     const category = await prisma.category.findFirst({
//       where: {
//         id: categoryId,
//         isActive: true,
//       },
//     });

//     if (!category) {
//       return res.status(400).json({
//         success: false,
//         message: "Selected category is invalid or inactive",
//       });
//     }

//     if (brandId) {
//       const brand = await prisma.brand.findUnique({
//         where: { id: brandId },
//       });

//       if (!brand) {
//         return res.status(400).json({
//           success: false,
//           message: "Selected brand does not exist",
//         });
//       }
//     }

//     const product = await prisma.product.create({
//       data: {
//         name: name.trim(),
//         slug: cleanSlug,
//         description: description?.trim() || null,
//         packaging: packaging?.trim() || null,
//         categoryId,
//         brandId: brandId || null,
//         availability: availability === true,
//         isFeatured: isFeatured === true,
//       },
//       include: {
//         category: true,
//         brand: true,
//         images: true,
//       },
//     });

//     return res.status(201).json({
//       success: true,
//       message: "Product created successfully",
//       data: product,
//     });
//   } catch (error) {
//     console.error("Create product error:", error);

//     if (error.code === "P2002") {
//       return res.status(409).json({
//         success: false,
//         message: "Product slug already exists",
//       });
//     }

//     return res.status(500).json({
//       success: false,
//       message: "Failed to create product",
//     });
//   }
// };


// // ==========================================
// // UPDATE PRODUCT
// // Admin API: PUT /api/products/:id
// // ==========================================

// export const updateProduct = async (req, res) => {
//   try {
//     const { id } = req.params;

//     const allowedFields = [
//       "name",
//       "slug",
//       "description",
//       "packaging",
//       "categoryId",
//       "brandId",
//       "availability",
//       "isFeatured",
//       "isActive",
//     ];

//     const updateData = {};

//     for (const field of allowedFields) {
//       if (req.body[field] !== undefined) {
//         updateData[field] = req.body[field];
//       }
//     }

//     if (Object.keys(updateData).length === 0) {
//       return res.status(400).json({
//         success: false,
//         message: "No valid fields provided for update",
//       });
//     }

//     if (updateData.name !== undefined) {
//       if (typeof updateData.name !== "string" || !updateData.name.trim()) {
//         return res.status(400).json({
//           success: false,
//           message: "Product name cannot be empty",
//         });
//       }

//       updateData.name = updateData.name.trim();
//     }

//     if (updateData.slug !== undefined) {
//       if (typeof updateData.slug !== "string" || !updateData.slug.trim()) {
//         return res.status(400).json({
//           success: false,
//           message: "Product slug cannot be empty",
//         });
//       }

//       updateData.slug = updateData.slug.trim().toLowerCase();
//     }

//     if (updateData.description !== undefined) {
//       updateData.description = updateData.description?.trim() || null;
//     }

//     if (updateData.packaging !== undefined) {
//       updateData.packaging = updateData.packaging?.trim() || null;
//     }

//     if (updateData.categoryId !== undefined) {
//       const category = await prisma.category.findFirst({
//         where: {
//           id: updateData.categoryId,
//           isActive: true,
//         },
//       });

//       if (!category) {
//         return res.status(400).json({
//           success: false,
//           message: "Selected category is invalid or inactive",
//         });
//       }
//     }

//     if (updateData.brandId !== undefined) {
//       if (updateData.brandId === null || updateData.brandId === "") {
//         updateData.brandId = null;
//       } else {
//         const brand = await prisma.brand.findUnique({
//           where: { id: updateData.brandId },
//         });

//         if (!brand) {
//           return res.status(400).json({
//             success: false,
//             message: "Selected brand does not exist",
//           });
//         }
//       }
//     }

//     for (const field of ["availability", "isFeatured", "isActive"]) {
//       if (
//         updateData[field] !== undefined &&
//         typeof updateData[field] !== "boolean"
//       ) {
//         return res.status(400).json({
//           success: false,
//           message: `${field} must be a boolean`,
//         });
//       }
//     }

//     const existingProduct = await prisma.product.findUnique({
//       where: { id },
//     });

//     if (!existingProduct) {
//       return res.status(404).json({
//         success: false,
//         message: "Product not found",
//       });
//     }

//     const product = await prisma.product.update({
//       where: { id },
//       data: updateData,
//       include: {
//         category: true,
//         brand: true,
//         images: true,
//       },
//     });

//     return res.status(200).json({
//       success: true,
//       message: "Product updated successfully",
//       data: product,
//     });
//   } catch (error) {
//     console.error("Update product error:", error);

//     if (error.code === "P2002") {
//       return res.status(409).json({
//         success: false,
//         message: "Product slug already exists",
//       });
//     }

//     return res.status(500).json({
//       success: false,
//       message: "Failed to update product",
//     });
//   }
// };


// // ==========================================
// // DELETE PRODUCT
// // Admin API: DELETE /api/products/:id
// // ==========================================

// export const deleteProduct = async (req, res) => {
//   try {
//     const { id } = req.params;

//     const product = await prisma.product.findUnique({
//       where: { id },
//       include: {
//         images: true,
//       },
//     });

//     if (!product) {
//       return res.status(404).json({
//         success: false,
//         message: "Product not found",
//       });
//     }

//     // Soft delete: preserve enquiry history and product data.
//     await prisma.product.update({
//       where: { id },
//       data: {
//         isActive: false,
//       },
//     });

//     return res.status(200).json({
//       success: true,
//       message: "Product deactivated successfully",
//     });
//   } catch (error) {
//     console.error("Delete product error:", error);

//     return res.status(500).json({
//       success: false,
//       message: "Failed to delete product",
//     });
//   }
// };


import prisma from "../config/prisma.js";

// ==========================================
// GET ALL PRODUCTS
// Public API: GET /api/products
// ==========================================

export const getProducts = async (req, res) => {
  try {
    const {
      search,
      category,
      brand,
      featured,
      page = 1,
      limit = 12,
    } = req.query;

    const pageNumber = Math.max(1, parseInt(page, 10) || 1);
    const limitNumber = Math.min(
      100,
      Math.max(1, parseInt(limit, 10) || 12)
    );

    const skip = (pageNumber - 1) * limitNumber;

    const where = {
      isActive: true,
    };

    if (search?.trim()) {
      where.OR = [
        {
          name: {
            contains: search.trim(),
            mode: "insensitive",
          },
        },
        {
          description: {
            contains: search.trim(),
            mode: "insensitive",
          },
        },
      ];
    }

    if (category) {
      where.category = {
        slug: category,
        isActive: true,
      };
    }

    if (brand) {
      where.brand = {
        name: {
          equals: brand,
          mode: "insensitive",
        },
      };
    }

    if (featured === "true") {
      where.isFeatured = true;
    }

    const [products, total] = await prisma.$transaction([
      prisma.product.findMany({
        where,
        skip,
        take: limitNumber,
        orderBy: [
          { isFeatured: "desc" },
          { createdAt: "desc" },
        ],
        include: {
          category: true,
          brand: true,
          images: {
            orderBy: {
              isPrimary: "desc",
            },
          },
        },
      }),

      prisma.product.count({ where }),
    ]);

    return res.status(200).json({
      success: true,
      message: "Products fetched successfully",
      data: products,
      pagination: {
        total,
        page: pageNumber,
        limit: limitNumber,
        totalPages: Math.ceil(total / limitNumber),
      },
    });
  } catch (error) {
    console.error("Get products error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch products",
    });
  }
};

// ==========================================
// GET PRODUCT BY ID
// Admin API: GET /api/products/id/:id
// Includes inactive products for editing.
// ==========================================

export const getProductById = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await prisma.product.findUnique({
      where: { id },
      include: {
        category: true,
        brand: true,
        images: {
          orderBy: {
            isPrimary: "desc",
          },
        },
      },
    });

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Product details fetched successfully",
      data: product,
    });
  } catch (error) {
    console.error("Get product by ID error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch product details",
    });
  }
};

// ==========================================
// GET SINGLE PRODUCT BY SLUG
// Public API: GET /api/products/:slug
// ==========================================

export const getProductBySlug = async (req, res) => {
  try {
    const { slug } = req.params;

    const product = await prisma.product.findFirst({
      where: {
        slug,
        isActive: true,
        category: {
          isActive: true,
        },
      },
      include: {
        category: true,
        brand: true,
        images: {
          orderBy: {
            isPrimary: "desc",
          },
        },
      },
    });

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: product,
    });
  } catch (error) {
    console.error("Get product details error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch product details",
    });
  }
};

// ==========================================
// CREATE PRODUCT
// Admin API: POST /api/products
// ==========================================

export const createProduct = async (req, res) => {
  try {
    const {
      name,
      slug,
      description,
      packaging,
      categoryId,
      brandId,
      availability = true,
      isFeatured = false,
    } = req.body;

    if (!name?.trim() || !slug?.trim() || !categoryId) {
      return res.status(400).json({
        success: false,
        message: "Name, slug and category are required",
      });
    }

    const cleanSlug = slug.trim().toLowerCase();

    const existingProduct = await prisma.product.findUnique({
      where: { slug: cleanSlug },
    });

    if (existingProduct) {
      return res.status(409).json({
        success: false,
        message: "A product with this slug already exists",
      });
    }

    const category = await prisma.category.findFirst({
      where: {
        id: categoryId,
        isActive: true,
      },
    });

    if (!category) {
      return res.status(400).json({
        success: false,
        message: "Selected category is invalid or inactive",
      });
    }

    if (brandId) {
      const brand = await prisma.brand.findUnique({
        where: { id: brandId },
      });

      if (!brand) {
        return res.status(400).json({
          success: false,
          message: "Selected brand does not exist",
        });
      }
    }

    if (
      typeof availability !== "boolean" ||
      typeof isFeatured !== "boolean"
    ) {
      return res.status(400).json({
        success: false,
        message: "Availability and featured status must be boolean values",
      });
    }

    const product = await prisma.product.create({
      data: {
        name: name.trim(),
        slug: cleanSlug,
        description: description?.trim() || null,
        packaging: packaging?.trim() || null,
        categoryId,
        brandId: brandId || null,
        availability,
        isFeatured,
      },
      include: {
        category: true,
        brand: true,
        images: true,
      },
    });

    return res.status(201).json({
      success: true,
      message: "Product created successfully",
      data: product,
    });
  } catch (error) {
    console.error("Create product error:", error);

    if (error.code === "P2002") {
      return res.status(409).json({
        success: false,
        message: "Product slug already exists",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Failed to create product",
    });
  }
};

// ==========================================
// UPDATE PRODUCT
// Admin API: PUT /api/products/:id
// ==========================================

export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const allowedFields = [
      "name",
      "slug",
      "description",
      "packaging",
      "categoryId",
      "brandId",
      "availability",
      "isFeatured",
      "isActive",
    ];

    const updateData = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updateData[field] = req.body[field];
      }
    }

    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No valid fields provided for update",
      });
    }

    const existingProduct = await prisma.product.findUnique({
      where: { id },
    });

    if (!existingProduct) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    if (updateData.name !== undefined) {
      if (
        typeof updateData.name !== "string" ||
        !updateData.name.trim()
      ) {
        return res.status(400).json({
          success: false,
          message: "Product name cannot be empty",
        });
      }

      updateData.name = updateData.name.trim();
    }

    if (updateData.slug !== undefined) {
      if (
        typeof updateData.slug !== "string" ||
        !updateData.slug.trim()
      ) {
        return res.status(400).json({
          success: false,
          message: "Product slug cannot be empty",
        });
      }

      updateData.slug = updateData.slug.trim().toLowerCase();
    }

    if (updateData.description !== undefined) {
      updateData.description =
        updateData.description?.trim() || null;
    }

    if (updateData.packaging !== undefined) {
      updateData.packaging =
        updateData.packaging?.trim() || null;
    }

    if (updateData.categoryId !== undefined) {
      const category = await prisma.category.findFirst({
        where: {
          id: updateData.categoryId,
          isActive: true,
        },
      });

      if (!category) {
        return res.status(400).json({
          success: false,
          message: "Selected category is invalid or inactive",
        });
      }
    }

    if (updateData.brandId !== undefined) {
      if (
        updateData.brandId === null ||
        updateData.brandId === ""
      ) {
        updateData.brandId = null;
      } else {
        const brand = await prisma.brand.findUnique({
          where: { id: updateData.brandId },
        });

        if (!brand) {
          return res.status(400).json({
            success: false,
            message: "Selected brand does not exist",
          });
        }
      }
    }

    for (const field of [
      "availability",
      "isFeatured",
      "isActive",
    ]) {
      if (
        updateData[field] !== undefined &&
        typeof updateData[field] !== "boolean"
      ) {
        return res.status(400).json({
          success: false,
          message: `${field} must be a boolean`,
        });
      }
    }

    const product = await prisma.product.update({
      where: { id },
      data: updateData,
      include: {
        category: true,
        brand: true,
        images: {
          orderBy: {
            isPrimary: "desc",
          },
        },
      },
    });

    return res.status(200).json({
      success: true,
      message: "Product updated successfully",
      data: product,
    });
  } catch (error) {
    console.error("Update product error:", error);

    if (error.code === "P2002") {
      return res.status(409).json({
        success: false,
        message: "Product slug already exists",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Failed to update product",
    });
  }
};

// ==========================================
// DELETE PRODUCT
// Admin API: DELETE /api/products/:id
// Soft delete: preserve product and enquiry data.
// ==========================================

export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await prisma.product.findUnique({
      where: { id },
    });

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    await prisma.product.update({
      where: { id },
      data: {
        isActive: false,
      },
    });

    return res.status(200).json({
      success: true,
      message: "Product deactivated successfully",
    });
  } catch (error) {
    console.error("Delete product error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete product",
    });
  }
};
