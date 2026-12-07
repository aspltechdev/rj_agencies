
// // import { useEffect, useMemo, useState } from "react";
// // import { Link, useSearchParams } from "react-router-dom";
// // import { motion, AnimatePresence } from "framer-motion";
// // import {
// //   Search,
// //   ArrowUpRight,
// //   Package,
// //   SlidersHorizontal,
// //   X,
// //   ChevronLeft,
// //   ChevronRight,
// //   Boxes,
// //   RefreshCw,
// // } from "lucide-react";

// // import api from "../../../services/api";
// // import "./Products.css";

// // const API_BASE = (
// //   import.meta.env.VITE_API_URL || "http://localhost:5177/api"
// // ).replace(/\/api\/?$/, "");

// // const ITEMS_PER_PAGE = 12;

// // const getImageUrl = (image) => {
// //   if (!image) return "";

// //   const value =
// //     typeof image === "string"
// //       ? image
// //       : image.url || image.imageUrl || image.path || image.image || "";

// //   if (!value) return "";

// //   if (value.startsWith("http://") || value.startsWith("https://")) {
// //     return value;
// //   }

// //   return `${API_BASE}${value.startsWith("/") ? "" : "/"}${value}`;
// // };

// // const getProductImage = (product) => {
// //   const images = product.images;

// //   if (Array.isArray(images) && images.length > 0) {
// //     const primaryImage = images.find(
// //       (image) => image.isPrimary || image.is_primary || image.isDefault
// //     );

// //     return getImageUrl(
// //       primaryImage || images[0]
// //     );
// //   }

// //   return getImageUrl(
// //     product.image || product.thumbnail || product.imageUrl
// //   );
// // };

// // const getCategoryName = (product) => {
// //   if (typeof product.category === "string") {
// //     return product.category;
// //   }

// //   return product.category?.name || "General";
// // };

// // const getBrandName = (product) => {
// //   if (typeof product.brand === "string") {
// //     return product.brand;
// //   }

// //   return product.brand?.name || "";
// // };

// // const getAvailability = (product) => {
// //   const value = product.availability ?? product.status;

// //   if (value === false || value === "OUT_OF_STOCK") {
// //     return "Out of Stock";
// //   }

// //   return "Available";
// // };

// // const ProductImage = ({ product }) => {
// //   const [imageError, setImageError] = useState(false);
// //   const image = getProductImage(product);

// //   return (
// //     <div className="ra-product-image">
// //       {image && !imageError ? (
// //         <img
// //           src={image}
// //           alt={product.name}
// //           loading="lazy"
// //           onError={() => setImageError(true)}
// //         />
// //       ) : (
// //         <div className="ra-product-image-placeholder">
// //           <Package size={42} strokeWidth={1.2} />
// //           <span>Product Image</span>
// //         </div>
// //       )}

// //       <span
// //         className={`ra-product-status ${
// //           getAvailability(product) === "Available"
// //             ? "available"
// //             : "out-of-stock"
// //         }`}
// //       >
// //         {getAvailability(product)}
// //       </span>
// //     </div>
// //   );
// // };

// // const Products = () => {
// //   const [searchParams, setSearchParams] = useSearchParams();

// //   const [products, setProducts] = useState([]);
// //   const [categories, setCategories] = useState([]);

// //   const [search, setSearch] = useState("");
// //   const [selectedCategory, setSelectedCategory] = useState(
// //     searchParams.get("category") || "all"
// //   );

// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState("");
// //   const [currentPage, setCurrentPage] = useState(1);

// //   // Fetch products and categories
// //   useEffect(() => {
// //     const fetchCatalogue = async () => {
// //       setLoading(true);
// //       setError("");

// //       try {
// //         const [productResponse, categoryResponse] = await Promise.all([
// //           api.get("/products"),
// //           api.get("/categories", {
// //             params: { status: "active" },
// //           }),
// //         ]);

// //         const productData = productResponse.data?.data;
// //         const categoryData = categoryResponse.data?.data;

// //         setProducts(
// //           Array.isArray(productData)
// //             ? productData
// //             : productData?.products || []
// //         );

// //         setCategories(
// //           Array.isArray(categoryData)
// //             ? categoryData
// //             : categoryData?.categories || []
// //         );
// //       } catch (err) {
// //         console.error("Catalogue loading error:", err);
// //         setError(
// //           err.response?.data?.message ||
// //           "Unable to load products. Please try again."
// //         );
// //       } finally {
// //         setLoading(false);
// //       }
// //     };

// //     fetchCatalogue();
// //   }, []);

// //   // Sync category with URL
// //   useEffect(() => {
// //     const categoryFromUrl = searchParams.get("category") || "all";

// //     setSelectedCategory(categoryFromUrl);
// //     setCurrentPage(1);
// //   }, [searchParams]);

// //   const handleCategoryChange = (slug) => {
// //     setSelectedCategory(slug);
// //     setCurrentPage(1);

// //     if (slug === "all") {
// //       setSearchParams({});
// //     } else {
// //       setSearchParams({ category: slug });
// //     }
// //   };

// //   // Filter products
// //   const filteredProducts = useMemo(() => {
// //     return products.filter((product) => {
// //       const productName = (product.name || "").toLowerCase();
// //       const brandName = getBrandName(product).toLowerCase();
// //       const categoryName = getCategoryName(product).toLowerCase();
// //       const query = search.toLowerCase().trim();

// //       const matchesSearch =
// //         !query ||
// //         productName.includes(query) ||
// //         brandName.includes(query) ||
// //         categoryName.includes(query);

// //       const categorySlug =
// //         product.category?.slug ||
// //         getCategoryName(product).toLowerCase().replaceAll(" ", "-");

// //       const matchesCategory =
// //         selectedCategory === "all" ||
// //         categorySlug === selectedCategory;

// //       const isActive =
// //         product.isActive !== false &&
// //         product.status !== "INACTIVE";

// //       return matchesSearch && matchesCategory && isActive;
// //     });
// //   }, [products, search, selectedCategory]);

// //   // Pagination
// //   const totalPages = Math.ceil(
// //     filteredProducts.length / ITEMS_PER_PAGE
// //   );

// //   const paginatedProducts = filteredProducts.slice(
// //     (currentPage - 1) * ITEMS_PER_PAGE,
// //     currentPage * ITEMS_PER_PAGE
// //   );

// //   useEffect(() => {
// //     if (currentPage > Math.max(totalPages, 1)) {
// //       setCurrentPage(1);
// //     }
// //   }, [currentPage, totalPages]);

// //   return (
// //     <main className="ra-products-page">

// //       {/* HERO */}
// //       <section className="ra-products-hero">
// //         <div className="ra-container">
// //           <motion.div
// //             className="ra-products-hero-content"
// //             initial={{ opacity: 0, y: 30 }}
// //             animate={{ opacity: 1, y: 0 }}
// //             transition={{ duration: 0.7 }}
// //           >
// //             <div className="ra-products-eyebrow">
// //               <span />
// //               OUR PRODUCT COLLECTION
// //             </div>

// //             <h1>
// //               Explore Our
// //               <span> Product Range.</span>
// //             </h1>

// //             <p>
// //               Discover quality ingredients and trusted product
// //               solutions for bakery, confectionery, dairy and
// //               food businesses.
// //             </p>

// //             <div className="ra-products-hero-stats">
// //               <div>
// //                 <Package size={20} />
// //                 <span>Quality Products</span>
// //               </div>
// //               <div>
// //                 <Boxes size={20} />
// //                 <span>Multiple Categories</span>
// //               </div>
// //               <div>
// //                 <RefreshCw size={20} />
// //                 <span>Reliable Supply</span>
// //               </div>
// //             </div>
// //           </motion.div>
// //         </div>
// //       </section>

// //       {/* CATALOGUE */}
// //       <section className="ra-products-catalogue">
// //         <div className="ra-container">

// //           {/* SECTION HEADING */}
// //           <div className="ra-products-heading">
// //             <div>
// //               <div className="ra-products-eyebrow">
// //                 <span />
// //                 DISCOVER OUR RANGE
// //               </div>

// //               <h2>
// //                 Find the Right
// //                 <span> Products.</span>
// //               </h2>

// //               <p>
// //                 Browse our collection and find the products
// //                 that match your business requirements.
// //               </p>
// //             </div>

// //             <div className="ra-products-count">
// //               <strong>{filteredProducts.length}</strong>
// //               <span>Products Found</span>
// //             </div>
// //           </div>

// //           {/* SEARCH AND FILTER */}
// //           <div className="ra-products-toolbar">
// //             <div className="ra-products-search">
// //               <Search size={19} />

// //               <input
// //                 type="search"
// //                 placeholder="Search products, brands or categories..."
// //                 value={search}
// //                 onChange={(event) => {
// //                   setSearch(event.target.value);
// //                   setCurrentPage(1);
// //                 }}
// //                 aria-label="Search products"
// //               />

// //               {search && (
// //                 <button
// //                   type="button"
// //                   onClick={() => setSearch("")}
// //                   aria-label="Clear search"
// //                 >
// //                   <X size={17} />
// //                 </button>
// //               )}
// //             </div>

// //             <div className="ra-products-filter-label">
// //               <SlidersHorizontal size={17} />
// //               <span>Filter by category</span>
// //             </div>
// //           </div>

// //           {/* CATEGORY FILTERS */}
// //           <div className="ra-products-categories">
// //             <button
// //               type="button"
// //               className={
// //                 selectedCategory === "all" ? "active" : ""
// //               }
// //               onClick={() => handleCategoryChange("all")}
// //             >
// //               All Products
// //             </button>

// //             {categories.map((category) => (
// //               <button
// //                 type="button"
// //                 key={category.id || category.slug}
// //                 className={
// //                   selectedCategory === category.slug ? "active" : ""
// //                 }
// //                 onClick={() => handleCategoryChange(category.slug)}
// //               >
// //                 {category.name}
// //               </button>
// //             ))}
// //           </div>

// //           {/* LOADING */}
// //           {loading && (
// //             <div className="ra-products-loading">
// //               <div className="ra-products-spinner" />
// //               <p>Loading our product collection...</p>
// //             </div>
// //           )}

// //           {/* ERROR */}
// //           {!loading && error && (
// //             <div className="ra-products-empty">
// //               <Package size={42} />
// //               <h3>Something went wrong</h3>
// //               <p>{error}</p>
// //               <button
// //                 type="button"
// //                 onClick={() => window.location.reload()}
// //               >
// //                 Try Again
// //               </button>
// //             </div>
// //           )}

// //           {/* PRODUCT GRID */}
// //           {!loading && !error && paginatedProducts.length > 0 && (
// //             <AnimatePresence mode="wait">
// //               <motion.div
// //                 key={`${selectedCategory}-${search}-${currentPage}`}
// //                 className="ra-products-grid"
// //                 initial={{ opacity: 0, y: 15 }}
// //                 animate={{ opacity: 1, y: 0 }}
// //                 exit={{ opacity: 0, y: -10 }}
// //                 transition={{ duration: 0.3 }}
// //               >
// //                 {paginatedProducts.map((product, index) => (
// //                   <motion.article
// //                     className="ra-product-card"
// //                     key={product.id}
// //                     initial={{ opacity: 0, y: 25 }}
// //                     animate={{ opacity: 1, y: 0 }}
// //                     transition={{
// //                       duration: 0.4,
// //                       delay: index * 0.045,
// //                     }}
// //                   >
// //                     <Link
// //                       to={`/products/${product.slug || product.id}`}
// //                       className="ra-product-card-image-link"
// //                     >
// //                       <ProductImage product={product} />

// //                       <span className="ra-product-view-icon">
// //                         <ArrowUpRight size={19} />
// //                       </span>
// //                     </Link>

// //                     <div className="ra-product-card-content">
// //                       <div className="ra-product-card-meta">
// //                         <span>{getCategoryName(product)}</span>

// //                         {getBrandName(product) && (
// //                           <span className="ra-product-brand">
// //                             {getBrandName(product)}
// //                           </span>
// //                         )}
// //                       </div>

// //                       <Link
// //                         to={`/products/${product.slug || product.id}`}
// //                         className="ra-product-name"
// //                       >
// //                         {product.name}
// //                       </Link>

// //                       {product.description && (
// //                         <p>
// //                           {product.description.length > 95
// //                             ? `${product.description.slice(0, 95)}...`
// //                             : product.description}
// //                         </p>
// //                       )}

// //                       <div className="ra-product-card-bottom">
// //                         <Link
// //                           to={`/products/${product.slug || product.id}`}
// //                           className="ra-product-details-link"
// //                         >
// //                           View Details
// //                           <ArrowUpRight size={16} />
// //                         </Link>

// //                         <Link
// //                           to={`/contact?product=${encodeURIComponent(
// //                             product.name || ""
// //                           )}`}
// //                           className="ra-product-enquire-link"
// //                         >
// //                           Enquire
// //                         </Link>
// //                       </div>
// //                     </div>
// //                   </motion.article>
// //                 ))}
// //               </motion.div>
// //             </AnimatePresence>
// //           )}

// //           {/* EMPTY STATE */}
// //           {!loading && !error && filteredProducts.length === 0 && (
// //             <div className="ra-products-empty">
// //               <div className="ra-products-empty-icon">
// //                 <Package size={38} />
// //               </div>

// //               <h3>No products found</h3>

// //               <p>
// //                 We couldn't find products matching your search.
// //                 Try another keyword or category.
// //               </p>

// //               <button
// //                 type="button"
// //                 onClick={() => {
// //                   setSearch("");
// //                   handleCategoryChange("all");
// //                 }}
// //               >
// //                 Clear Filters
// //               </button>
// //             </div>
// //           )}

// //           {/* PAGINATION */}
// //           {!loading && !error && totalPages > 1 && (
// //             <div className="ra-products-pagination">
// //               <button
// //                 type="button"
// //                 disabled={currentPage === 1}
// //                 onClick={() =>
// //                   setCurrentPage((page) => page - 1)
// //                 }
// //                 aria-label="Previous page"
// //               >
// //                 <ChevronLeft size={19} />
// //               </button>

// //               {Array.from(
// //                 { length: totalPages },
// //                 (_, index) => index + 1
// //               ).map((page) => (
// //                 <button
// //                   type="button"
// //                   key={page}
// //                   className={currentPage === page ? "active" : ""}
// //                   onClick={() => setCurrentPage(page)}
// //                 >
// //                   {page}
// //                 </button>
// //               ))}

// //               <button
// //                 type="button"
// //                 disabled={currentPage === totalPages}
// //                 onClick={() =>
// //                   setCurrentPage((page) => page + 1)
// //                 }
// //                 aria-label="Next page"
// //               >
// //                 <ChevronRight size={19} />
// //               </button>
// //             </div>
// //           )}
// //         </div>
// //       </section>

// //       {/* ENQUIRY CTA */}
// //       <section className="ra-products-cta">
// //         <div className="ra-container">
// //           <div className="ra-products-cta-inner">
// //             <div>
// //               <span>NEED HELP FINDING THE RIGHT PRODUCT?</span>
// //               <h2>Let's find the right solution for your business.</h2>
// //               <p>
// //                 Connect with our team for product information,
// //                 availability and bulk enquiries.
// //               </p>
// //             </div>

// //             <Link to="/contact" className="ra-products-cta-button">
// //               Enquire Now
// //               <ArrowUpRight size={19} />
// //             </Link>
// //           </div>
// //         </div>
// //       </section>

// //     </main>
// //   );
// // };

// // export default Products;


// import { useEffect, useMemo, useState } from "react";
// import { Link } from "react-router-dom";
// import { motion, AnimatePresence } from "framer-motion";
// import {
//   Search,
//   ArrowUpRight,
//   ArrowRight,
//   Package,
//   Boxes,
//   Truck,
//   X,
//   ChevronLeft,
//   ChevronRight,
//   LayoutGrid,
//   Tag,
//   RefreshCw,
// } from "lucide-react";

// import api from "../../../services/api";
// import "./Products.css";

// const API_BASE = (
//   import.meta.env.VITE_API_URL || "http://localhost:5177/api"
// ).replace(/\/api\/?$/, "");

// const ITEMS_PER_PAGE = 12;

// const getImageUrl = (image) => {
//   if (!image) return "";

//   const value =
//     typeof image === "string"
//       ? image
//       : image.url ||
//         image.imageUrl ||
//         image.path ||
//         image.image ||
//         "";

//   if (!value) return "";

//   if (
//     value.startsWith("http://") ||
//     value.startsWith("https://") ||
//     value.startsWith("data:")
//   ) {
//     return value;
//   }

//   return `${API_BASE}${value.startsWith("/") ? "" : "/"}${value}`;
// };

// const getEntityId = (entity) => {
//   if (!entity) return "";

//   if (typeof entity === "string") return entity;

//   return entity.id || entity._id || entity.slug || "";
// };

// const getBrandId = (product) =>
//   product.brandId ||
//   getEntityId(product.brand);

// const getCategoryId = (product) =>
//   product.categoryId ||
//   getEntityId(product.category);

// const getBrandName = (product) => {
//   if (typeof product.brand === "string") return product.brand;

//   return product.brand?.name || product.brandName || "";
// };

// const getCategoryName = (product) => {
//   if (typeof product.category === "string") {
//     return product.category;
//   }

//   return product.category?.name || product.categoryName || "General";
// };

// const getAvailability = (product) => {
//   const value = product.availability ?? product.status;

//   return value === false || value === "OUT_OF_STOCK"
//     ? "Out of Stock"
//     : "Available";
// };

// const isProductActive = (product) =>
//   product.isActive !== false &&
//   product.status !== "INACTIVE";

// const isBrandActive = (brand) =>
//   brand.isActive !== false;

// const ProductImage = ({ product }) => {
//   const [imageError, setImageError] = useState(false);

//   const images = product.images || [];

//   const primaryImage = Array.isArray(images)
//     ? images.find(
//         (image) =>
//           image.isPrimary ||
//           image.is_primary ||
//           image.isDefault
//       ) || images[0]
//     : null;

//   const image = getImageUrl(
//     primaryImage ||
//       product.image ||
//       product.thumbnail ||
//       product.imageUrl
//   );

//   return (
//     <div className="rproducts-image">
//       {image && !imageError ? (
//         <img
//           src={image}
//           alt={product.name}
//           loading="lazy"
//           onError={() => setImageError(true)}
//         />
//       ) : (
//         <div className="rproducts-image-placeholder">
//           <Package size={42} strokeWidth={1.2} />
//           <span>Product Image</span>
//         </div>
//       )}

//       <span
//         className={`rproducts-status ${
//           getAvailability(product) === "Available"
//             ? "available"
//             : "out-of-stock"
//         }`}
//       >
//         {getAvailability(product)}
//       </span>
//     </div>
//   );
// };

// const Products = () => {
//   const [products, setProducts] = useState([]);
//   const [brands, setBrands] = useState([]);
//   const [categories, setCategories] = useState([]);

//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   const [browseMode, setBrowseMode] = useState("brand");

//   const [selectedBrand, setSelectedBrand] = useState(null);
//   const [selectedCategory, setSelectedCategory] = useState(null);

//   const [search, setSearch] = useState("");
//   const [currentPage, setCurrentPage] = useState(1);

//   // =========================================
//   // FETCH PRODUCTS, BRANDS AND CATEGORIES
//   // =========================================

//   useEffect(() => {
//     let mounted = true;

//     const fetchCatalogue = async () => {
//       setLoading(true);
//       setError("");

//       try {
//         const [
//           productResponse,
//           brandResponse,
//           categoryResponse,
//         ] = await Promise.all([
//           api.get("/products"),
//           api.get("/brands", {
//             params: { status: "active", limit: 100 },
//           }),
//           api.get("/categories", {
//             params: { status: "active" },
//           }),
//         ]);

//         const productData = productResponse.data?.data;
//         const brandData = brandResponse.data?.data;
//         const categoryData = categoryResponse.data?.data;

//         const productList = Array.isArray(productData)
//           ? productData
//           : productData?.products || [];

//         const brandList = Array.isArray(brandData)
//           ? brandData
//           : brandData?.brands || [];

//         const categoryList = Array.isArray(categoryData)
//           ? categoryData
//           : categoryData?.categories || [];

//         if (!mounted) return;

//         setProducts(productList.filter(isProductActive));
//         setBrands(brandList.filter(isBrandActive));
//         setCategories(categoryList.filter(isBrandActive));
//       } catch (err) {
//         console.error("Catalogue loading error:", err);

//         if (mounted) {
//           setError(
//             err.response?.data?.message ||
//               "Unable to load the product catalogue. Please try again."
//           );
//         }
//       } finally {
//         if (mounted) setLoading(false);
//       }
//     };

//     fetchCatalogue();

//     return () => {
//       mounted = false;
//     };
//   }, []);

//   // =========================================
//   // BRAND / CATEGORY LOOKUPS
//   // =========================================

//   const getProductBrand = (product) => {
//     const id = getBrandId(product);

//     return (
//       brands.find(
//         (brand) =>
//           String(getEntityId(brand)) === String(id) ||
//           brand.slug === id
//       ) || null
//     );
//   };

//   const getProductCategory = (product) => {
//     const id = getCategoryId(product);

//     return (
//       categories.find(
//         (category) =>
//           String(getEntityId(category)) === String(id) ||
//           category.slug === id
//       ) || null
//     );
//   };

//   const getCategorySlug = (product) => {
//     const category = getProductCategory(product);

//     return (
//       category?.slug ||
//       product.category?.slug ||
//       getCategoryName(product).toLowerCase().replaceAll(" ", "-")
//     );
//   };

//   const getBrandSlug = (product) => {
//     const brand = getProductBrand(product);

//     return (
//       brand?.slug ||
//       product.brand?.slug ||
//       getBrandName(product).toLowerCase().replaceAll(" ", "-")
//     );
//   };

//   // =========================================
//   // AVAILABLE CATEGORIES FOR SELECTED BRAND
//   // =========================================

//   const brandCategories = useMemo(() => {
//     if (!selectedBrand) return [];

//     const brandProducts = products.filter(
//       (product) =>
//         String(getBrandId(product)) === String(selectedBrand.id) ||
//         getBrandSlug(product) === selectedBrand.slug
//     );

//     const availableCategoryIds = new Set(
//       brandProducts.map((product) =>
//         String(getCategoryId(product))
//       )
//     );

//     return categories.filter((category) =>
//       availableCategoryIds.has(String(getEntityId(category)))
//     );
//   }, [products, categories, selectedBrand]);

//   // =========================================
//   // AVAILABLE BRANDS FOR SELECTED CATEGORY
//   // =========================================

//   const categoryBrands = useMemo(() => {
//     if (!selectedCategory) return [];

//     const matchingProducts = products.filter(
//       (product) =>
//         String(getCategoryId(product)) ===
//           String(selectedCategory.id) ||
//         getCategorySlug(product) === selectedCategory.slug
//     );

//     const availableBrandIds = new Set(
//       matchingProducts.map((product) =>
//         String(getBrandId(product))
//       )
//     );

//     return brands.filter((brand) =>
//       availableBrandIds.has(String(getEntityId(brand)))
//     );
//   }, [products, brands, selectedCategory]);

//   // =========================================
//   // FILTERED PRODUCT COLLECTION
//   // =========================================

//   const filteredProducts = useMemo(() => {
//     const query = search.toLowerCase().trim();

//     return products.filter((product) => {
//       const matchesBrand =
//         !selectedBrand ||
//         String(getBrandId(product)) ===
//           String(selectedBrand.id) ||
//         getBrandSlug(product) === selectedBrand.slug;

//       const matchesCategory =
//         !selectedCategory ||
//         String(getCategoryId(product)) ===
//           String(selectedCategory.id) ||
//         getCategorySlug(product) === selectedCategory.slug;

//       const matchesSearch =
//         !query ||
//         (product.name || "").toLowerCase().includes(query) ||
//         getBrandName(product).toLowerCase().includes(query) ||
//         getCategoryName(product).toLowerCase().includes(query);

//       return matchesBrand && matchesCategory && matchesSearch;
//     });
//   }, [
//     products,
//     selectedBrand,
//     selectedCategory,
//     search,
//   ]);

//   // =========================================
//   // PAGINATION
//   // =========================================

//   const totalPages = Math.ceil(
//     filteredProducts.length / ITEMS_PER_PAGE
//   );

//   const paginatedProducts = filteredProducts.slice(
//     (currentPage - 1) * ITEMS_PER_PAGE,
//     currentPage * ITEMS_PER_PAGE
//   );

//   useEffect(() => {
//     setCurrentPage(1);
//   }, [selectedBrand, selectedCategory, search, browseMode]);

//   useEffect(() => {
//     if (currentPage > Math.max(totalPages, 1)) {
//       setCurrentPage(1);
//     }
//   }, [currentPage, totalPages]);

//   // =========================================
//   // INTERACTION HANDLERS
//   // =========================================

//   const handleModeChange = (mode) => {
//     setBrowseMode(mode);
//     setSelectedBrand(null);
//     setSelectedCategory(null);
//     setSearch("");
//   };

//   const handleBrandSelect = (brand) => {
//     setSelectedBrand(brand);
//     setSelectedCategory(null);
//     setSearch("");
//   };

//   const handleCategorySelect = (category) => {
//     setSelectedCategory(category);
//     setSelectedBrand(null);
//     setSearch("");
//   };

//   const clearSelection = () => {
//     setSelectedBrand(null);
//     setSelectedCategory(null);
//     setSearch("");
//     setCurrentPage(1);
//   };

//   // =========================================
//   // SELECTED BRAND PRODUCTS
//   // =========================================

//   const selectedBrandProducts = selectedBrand
//     ? products.filter(
//         (product) =>
//           String(getBrandId(product)) ===
//             String(selectedBrand.id) ||
//           getBrandSlug(product) === selectedBrand.slug
//       )
//     : [];

//   const selectedCategoryProducts = selectedCategory
//     ? products.filter(
//         (product) =>
//           String(getCategoryId(product)) ===
//             String(selectedCategory.id) ||
//           getCategorySlug(product) === selectedCategory.slug
//       )
//     : [];

//   return (
//     <main className="rproducts-page">

//       {/* =====================================
//           HERO
//       ===================================== */}

//       <section className="rproducts-hero">
//         <div className="rproducts-hero-decoration" />

//         <div className="rproducts-container rproducts-hero-inner">
//           <motion.div
//             className="rproducts-hero-copy"
//             initial={{ opacity: 0, x: -35 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.7 }}
//           >
//             <div className="rproducts-eyebrow">
//               <span />
//               OUR PRODUCTS
//             </div>

//             <h1>
//               Discover Our
//               <span> Product Portfolio.</span>
//             </h1>

//             <p>
//               Explore professional bakery, confectionery, dairy
//               and food ingredients from our trusted brand partners.
//               Find the right products for your business.
//             </p>

//             <div className="rproducts-hero-features">
//               <div>
//                 <Package size={23} />
//                 <span>Quality Products</span>
//               </div>

//               <div>
//                 <Boxes size={23} />
//                 <span>Trusted Brands</span>
//               </div>

//               <div>
//                 <Truck size={23} />
//                 <span>Reliable Supply</span>
//               </div>
//             </div>

//             <a href="#rproducts-catalogue" className="rproducts-hero-button">
//               Explore Product Range
//               <ArrowRight size={18} />
//             </a>
//           </motion.div>

//           <motion.div
//             className="rproducts-hero-visual"
//             initial={{ opacity: 0, scale: 0.95 }}
//             animate={{ opacity: 1, scale: 1 }}
//             transition={{ duration: 0.8 }}
//           >
//             <img
//               src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1400&q=90"
//               alt="Professional bakery products and ingredients"
//             />

//             <div className="rproducts-hero-caption">
//               <span>RAJALAKSHMI AGENCY</span>
//               <strong>Quality Ingredients. Trusted Partnerships.</strong>
//             </div>
//           </motion.div>
//         </div>
//       </section>

//       {/* =====================================
//           CATALOGUE
//       ===================================== */}

//       <section
//         className="rproducts-catalogue"
//         id="rproducts-catalogue"
//       >
//         <div className="rproducts-container">

//           <div className="rproducts-heading">
//             <div>
//               <div className="rproducts-eyebrow">
//                 <span />
//                 EXPLORE OUR COLLECTION
//               </div>

//               <h2>
//                 Find Products
//                 <span> Your Way.</span>
//               </h2>

//               <p>
//                 Browse our portfolio by your preferred brand
//                 or explore products by category.
//               </p>
//             </div>

//             <div className="rproducts-total-count">
//               <strong>{products.length}</strong>
//               <span>Products in Catalogue</span>
//             </div>
//           </div>

//           {/* =================================
//               BROWSE MODE
//           ================================= */}

//           <div className="rproducts-mode-switch">
//             <button
//               type="button"
//               className={browseMode === "brand" ? "active" : ""}
//               onClick={() => handleModeChange("brand")}
//             >
//               <Tag size={19} />
//               Browse by Brand
//             </button>

//             <button
//               type="button"
//               className={browseMode === "category" ? "active" : ""}
//               onClick={() => handleModeChange("category")}
//             >
//               <LayoutGrid size={19} />
//               Browse by Category
//             </button>
//           </div>

//           {/* =================================
//               SEARCH
//           ================================= */}

//           <div className="rproducts-toolbar">
//             <div className="rproducts-search">
//               <Search size={19} />

//               <input
//                 type="search"
//                 placeholder="Search products, brands or categories..."
//                 value={search}
//                 onChange={(event) => setSearch(event.target.value)}
//               />

//               {search && (
//                 <button
//                   type="button"
//                   onClick={() => setSearch("")}
//                   aria-label="Clear search"
//                 >
//                   <X size={17} />
//                 </button>
//               )}
//             </div>

//             {(selectedBrand || selectedCategory || search) && (
//               <button
//                 type="button"
//                 className="rproducts-reset"
//                 onClick={clearSelection}
//               >
//                 <RefreshCw size={15} />
//                 Clear Selection
//               </button>
//             )}
//           </div>

//           {/* =================================
//               LOADING AND ERROR
//           ================================= */}

//           {loading && (
//             <div className="rproducts-loading">
//               <div className="rproducts-spinner" />
//               <p>Loading our product collection...</p>
//             </div>
//           )}

//           {!loading && error && (
//             <div className="rproducts-empty">
//               <Package size={40} />
//               <h3>Unable to load catalogue</h3>
//               <p>{error}</p>
//               <button
//                 type="button"
//                 onClick={() => window.location.reload()}
//               >
//                 Try Again
//               </button>
//             </div>
//           )}

//           {!loading && !error && (
//             <>
//               {/* =================================
//                   BRAND MODE
//               ================================= */}

//               {browseMode === "brand" && (
//                 <section className="rproducts-browser">
//                   <div className="rproducts-subheading">
//                     <div>
//                       <span>01 / BRAND COLLECTION</span>
//                       <h3>Explore Our Brands</h3>
//                     </div>

//                     <span className="rproducts-subheading-count">
//                       {brands.length} Partners
//                     </span>
//                   </div>

//                   <div className="rproducts-brand-list">
//                     {brands.map((brand) => (
//                       <button
//                         type="button"
//                         key={getEntityId(brand)}
//                         className={`rproducts-brand-item ${
//                           selectedBrand?.id === brand.id
//                             ? "active"
//                             : ""
//                         }`}
//                         onClick={() => handleBrandSelect(brand)}
//                       >
//                         <div className="rproducts-brand-logo">
//                           {brand.logo ? (
//                             <img
//                               src={getImageUrl(brand.logo)}
//                               alt={`${brand.name} logo`}
//                               loading="lazy"
//                             />
//                           ) : (
//                             <span>{brand.name}</span>
//                           )}
//                         </div>

//                         <span className="rproducts-brand-name">
//                           {brand.name}
//                         </span>

//                         <ArrowUpRight size={16} />
//                       </button>
//                     ))}
//                   </div>

//                   {!selectedBrand && (
//                     <div className="rproducts-selection-prompt">
//                       <div className="rproducts-prompt-icon">
//                         <Tag size={29} />
//                       </div>

//                       <h3>Select a Brand to Explore</h3>

//                       <p>
//                         Choose a brand above to discover its product
//                         categories and available products.
//                       </p>
//                     </div>
//                   )}

//                   <AnimatePresence mode="wait">
//                     {selectedBrand && (
//                       <motion.div
//                         key={selectedBrand.id}
//                         className="rproducts-selected-content"
//                         initial={{ opacity: 0, y: 20 }}
//                         animate={{ opacity: 1, y: 0 }}
//                         exit={{ opacity: 0, y: -10 }}
//                         transition={{ duration: 0.35 }}
//                       >
//                         {/* BRAND BANNER */}

//                         <div className="rproducts-brand-banner">
//                           <div className="rproducts-brand-banner-logo">
//                             {selectedBrand.logo ? (
//                               <img
//                                 src={getImageUrl(selectedBrand.logo)}
//                                 alt={selectedBrand.name}
//                               />
//                             ) : (
//                               <strong>{selectedBrand.name}</strong>
//                             )}
//                           </div>

//                           <div className="rproducts-brand-banner-copy">
//                             <span>SELECTED BRAND</span>
//                             <h3>{selectedBrand.name}</h3>
//                             <p>
//                               {selectedBrand.description ||
//                                 `Explore our ${selectedBrand.name} product collection and solutions.`}
//                             </p>
//                           </div>

//                           <div className="rproducts-brand-banner-count">
//                             <strong>
//                               {selectedBrandProducts.length}
//                             </strong>
//                             <span>Products</span>
//                           </div>
//                         </div>

//                         {/* BRAND CATEGORIES */}

//                         <div className="rproducts-subheading">
//                           <div>
//                             <span>02 / BRAND CATEGORIES</span>
//                             <h3>
//                               Categories under {selectedBrand.name}
//                             </h3>
//                           </div>
//                         </div>

//                         {brandCategories.length > 0 ? (
//                           <div className="rproducts-category-list">
//                             <button
//                               type="button"
//                               className={!selectedCategory ? "active" : ""}
//                               onClick={() => setSelectedCategory(null)}
//                             >
//                               <LayoutGrid size={18} />
//                               <span>All Categories</span>
//                             </button>

//                             {brandCategories.map((category) => (
//                               <button
//                                 type="button"
//                                 key={getEntityId(category)}
//                                 className={
//                                   selectedCategory?.id === category.id
//                                     ? "active"
//                                     : ""
//                                 }
//                                 onClick={() =>
//                                   setSelectedCategory(category)
//                                 }
//                               >
//                                 {category.image ? (
//                                   <img
//                                     src={getImageUrl(category.image)}
//                                     alt=""
//                                   />
//                                 ) : (
//                                   <Package size={19} />
//                                 )}

//                                 <span>{category.name}</span>
//                               </button>
//                             ))}
//                           </div>
//                         ) : (
//                           <p className="rproducts-no-categories">
//                             No categories are currently linked to this brand.
//                           </p>
//                         )}
//                       </motion.div>
//                     )}
//                   </AnimatePresence>
//                 </section>
//               )}

//               {/* =================================
//                   CATEGORY MODE
//               ================================= */}

//               {browseMode === "category" && (
//                 <section className="rproducts-browser">
//                   <div className="rproducts-subheading">
//                     <div>
//                       <span>01 / PRODUCT CATEGORIES</span>
//                       <h3>Explore by Category</h3>
//                     </div>

//                     <span className="rproducts-subheading-count">
//                       {categories.length} Categories
//                     </span>
//                   </div>

//                   <div className="rproducts-category-list">
//                     {categories.map((category) => (
//                       <button
//                         type="button"
//                         key={getEntityId(category)}
//                         className={
//                           selectedCategory?.id === category.id
//                             ? "active"
//                             : ""
//                         }
//                         onClick={() =>
//                           handleCategorySelect(category)
//                         }
//                       >
//                         {category.image ? (
//                           <img
//                             src={getImageUrl(category.image)}
//                             alt=""
//                           />
//                         ) : (
//                           <Package size={19} />
//                         )}

//                         <span>{category.name}</span>
//                       </button>
//                     ))}
//                   </div>

//                   {!selectedCategory && (
//                     <div className="rproducts-selection-prompt">
//                       <div className="rproducts-prompt-icon">
//                         <LayoutGrid size={29} />
//                       </div>

//                       <h3>Select a Product Category</h3>

//                       <p>
//                         Choose a category to discover which brands
//                         and products are available.
//                       </p>
//                     </div>
//                   )}

//                   {selectedCategory && (
//                     <motion.div
//                       className="rproducts-selected-content"
//                       initial={{ opacity: 0, y: 20 }}
//                       animate={{ opacity: 1, y: 0 }}
//                     >
//                       <div className="rproducts-category-banner">
//                         <div>
//                           <span>SELECTED CATEGORY</span>
//                           <h3>{selectedCategory.name}</h3>
//                           <p>
//                             {selectedCategory.description ||
//                               `Explore ${selectedCategory.name} products from our trusted brand partners.`}
//                           </p>
//                         </div>

//                         <div className="rproducts-category-banner-icon">
//                           <Boxes size={38} />
//                         </div>
//                       </div>

//                       <div className="rproducts-subheading">
//                         <div>
//                           <span>02 / AVAILABLE BRANDS</span>
//                           <h3>Brands in this Category</h3>
//                         </div>
//                       </div>

//                       {categoryBrands.length > 0 ? (
//                         <div className="rproducts-brand-list">
//                           {categoryBrands.map((brand) => (
//                             <button
//                               type="button"
//                               key={getEntityId(brand)}
//                               className={`rproducts-brand-item ${
//                                 selectedBrand?.id === brand.id
//                                   ? "active"
//                                   : ""
//                               }`}
//                               onClick={() => setSelectedBrand(brand)}
//                             >
//                               <div className="rproducts-brand-logo">
//                                 {brand.logo ? (
//                                   <img
//                                     src={getImageUrl(brand.logo)}
//                                     alt={`${brand.name} logo`}
//                                   />
//                                 ) : (
//                                   <span>{brand.name}</span>
//                                 )}
//                               </div>

//                               <span className="rproducts-brand-name">
//                                 {brand.name}
//                               </span>

//                               <ArrowUpRight size={16} />
//                             </button>
//                           ))}
//                         </div>
//                       ) : (
//                         <p className="rproducts-no-categories">
//                           No brands are currently linked to this category.
//                         </p>
//                       )}
//                     </motion.div>
//                   )}
//                 </section>
//               )}

//               {/* =================================
//                   PRODUCT RESULTS
//               ================================= */}

//               {(selectedBrand || selectedCategory || search) && (
//                 <section className="rproducts-results">
//                   <div className="rproducts-results-heading">
//                     <div>
//                       <span>03 / PRODUCT COLLECTION</span>

//                       <h3>
//                         {selectedBrand
//                           ? `${selectedBrand.name} Products`
//                           : selectedCategory
//                             ? `${selectedCategory.name} Products`
//                             : "Search Results"}
//                       </h3>

//                       <p>
//                         {filteredProducts.length} matching products
//                         available in our catalogue.
//                       </p>
//                     </div>

//                     <span className="rproducts-results-total">
//                       {filteredProducts.length} Products
//                     </span>
//                   </div>

//                   {paginatedProducts.length > 0 ? (
//                     <>
//                       <div className="rproducts-grid">
//                         {paginatedProducts.map((product, index) => (
//                           <motion.article
//                             className="rproducts-card"
//                             key={product.id}
//                             initial={{ opacity: 0, y: 20 }}
//                             whileInView={{ opacity: 1, y: 0 }}
//                             viewport={{ once: true }}
//                             transition={{
//                               duration: 0.4,
//                               delay: index * 0.04,
//                             }}
//                           >
//                             <Link
//                               to={`/products/${product.slug || product.id}`}
//                               className="rproducts-card-image-link"
//                             >
//                               <ProductImage product={product} />

//                               <span className="rproducts-card-view">
//                                 <ArrowUpRight size={18} />
//                               </span>
//                             </Link>

//                             <div className="rproducts-card-content">
//                               <div className="rproducts-card-meta">
//                                 <span>{getBrandName(product)}</span>
//                                 <span>{getCategoryName(product)}</span>
//                               </div>

//                               <Link
//                                 to={`/products/${product.slug || product.id}`}
//                                 className="rproducts-card-name"
//                               >
//                                 {product.name}
//                               </Link>

//                               {product.description && (
//                                 <p>
//                                   {product.description.length > 90
//                                     ? `${product.description.slice(0, 90)}...`
//                                     : product.description}
//                                 </p>
//                               )}

//                               <div className="rproducts-card-bottom">
//                                 <span>
//                                   {product.packSize ||
//                                     product.size ||
//                                     "Product details"}
//                                 </span>

//                                 <Link
//                                   to={`/contact?product=${encodeURIComponent(
//                                     product.name || ""
//                                   )}`}
//                                 >
//                                   Enquire
//                                   <ArrowUpRight size={15} />
//                                 </Link>
//                               </div>
//                             </div>
//                           </motion.article>
//                         ))}
//                       </div>

//                       {totalPages > 1 && (
//                         <div className="rproducts-pagination">
//                           <button
//                             type="button"
//                             disabled={currentPage === 1}
//                             onClick={() =>
//                               setCurrentPage((page) => page - 1)
//                             }
//                             aria-label="Previous page"
//                           >
//                             <ChevronLeft size={19} />
//                           </button>

//                           {Array.from(
//                             { length: totalPages },
//                             (_, index) => index + 1
//                           ).map((page) => (
//                             <button
//                               type="button"
//                               key={page}
//                               className={
//                                 currentPage === page ? "active" : ""
//                               }
//                               onClick={() => setCurrentPage(page)}
//                             >
//                               {page}
//                             </button>
//                           ))}

//                           <button
//                             type="button"
//                             disabled={currentPage === totalPages}
//                             onClick={() =>
//                               setCurrentPage((page) => page + 1)
//                             }
//                             aria-label="Next page"
//                           >
//                             <ChevronRight size={19} />
//                           </button>
//                         </div>
//                       )}
//                     </>
//                   ) : (
//                     <div className="rproducts-empty">
//                       <Package size={40} />
//                       <h3>No matching products found</h3>
//                       <p>
//                         Try another brand, category or search keyword.
//                       </p>

//                       <button
//                         type="button"
//                         onClick={clearSelection}
//                       >
//                         Clear Selection
//                       </button>
//                     </div>
//                   )}
//                 </section>
//               )}
//             </>
//           )}
//         </div>
//       </section>

//       {/* =====================================
//           ENQUIRY CTA
//       ===================================== */}

//       <section className="rproducts-cta">
//         <div className="rproducts-container">
//           <div className="rproducts-cta-inner">
//             <div>
//               <span>YOUR BUSINESS. OUR PRODUCT NETWORK.</span>

//               <h2>
//                 Looking for the right ingredients?
//               </h2>

//               <p>
//                 Connect with our team for product availability,
//                 brand enquiries and bulk supply requirements.
//               </p>
//             </div>

//             <Link
//               to="/contact"
//               className="rproducts-cta-button"
//             >
//               Enquire Now
//               <ArrowUpRight size={19} />
//             </Link>
//           </div>
//         </div>
//       </section>
//     </main>
//   );
// };

// export default Products;


import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Search,
  X,
  Boxes,
  Package,
  Layers3,
  ChevronRight,
  Grid2X2,
  Building2,
  CheckCircle2,
  MessageCircle,
} from "lucide-react";

import api from "../../../services/api";
import {
  USE_MOCK_PRODUCTS,
  mockBrands,
  mockCategories,
  mockProducts,
} from "../../../data/mockProducts";

import "./Products.css";

const PAGE_SIZE = 12;

const getApiArray = (response, key) => {
  const data = response?.data?.data;

  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.[key])) return data[key];
  if (Array.isArray(response?.data?.[key])) return response.data[key];

  return [];
};

const getImageUrl = (image) => {
  if (!image) return "";

  const path =
    typeof image === "string"
      ? image
      : image.url || image.image || image.path || image.imageUrl;

  if (!path) return "";

  if (path.startsWith("http") || path.startsWith("data:")) {
    return path;
  }

  const baseURL =
    import.meta.env.VITE_API_URL?.replace(/\/api\/?$/, "") ||
    "http://localhost:5177";

  return `${baseURL}${path.startsWith("/") ? "" : "/"}${path}`;
};

const getProductImage = (product) => {
  if (product.images?.length) {
    const primary =
      product.images.find((image) => image.isPrimary) ||
      product.images[0];

    return getImageUrl(primary);
  }

  return getImageUrl(
    product.image || product.thumbnail || product.imageUrl
  );
};

const getBrandId = (product) =>
  product.brandId || product.brand?.id || product.brand?.slug;

const getCategoryId = (product) =>
  product.categoryId ||
  product.category?.id ||
  product.category?.slug;

const getAvailability = (product) => {
  if (typeof product.availability === "boolean") {
    return product.availability;
  }

  if (typeof product.isAvailable === "boolean") {
    return product.isAvailable;
  }

  const status = String(product.status || "").toLowerCase();

  if (status) {
    return !["out_of_stock", "out-of-stock", "unavailable"].includes(status);
  }

  return true;
};

function ProductsPage() {
  const [brands, setBrands] = useState(
    USE_MOCK_PRODUCTS ? mockBrands : []
  );

  const [categories, setCategories] = useState(
    USE_MOCK_PRODUCTS ? mockCategories : []
  );

  const [products, setProducts] = useState(
    USE_MOCK_PRODUCTS ? mockProducts : []
  );

  const [loading, setLoading] = useState(!USE_MOCK_PRODUCTS);

  const [browseMode, setBrowseMode] = useState("brand");
  const [selectedBrand, setSelectedBrand] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);

  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    if (USE_MOCK_PRODUCTS) {
      setBrands(mockBrands);
      setCategories(mockCategories);
      setProducts(mockProducts);
      setLoading(false);
      return undefined;
    }

    let mounted = true;

    const fetchCatalogue = async () => {
      try {
        setLoading(true);

        const [brandResponse, categoryResponse, productResponse] =
          await Promise.all([
            api.get("/brands"),
            api.get("/categories"),
            api.get("/products"),
          ]);

        if (!mounted) return;

        const liveBrands = getApiArray(brandResponse, "brands");
        const liveCategories = getApiArray(
          categoryResponse,
          "categories"
        );
        const liveProducts = getApiArray(
          productResponse,
          "products"
        );

        setBrands(liveBrands);
        setCategories(liveCategories);
        setProducts(liveProducts);
      } catch (error) {
        console.error("Catalogue API error:", error);

        if (mounted) {
          setBrands(mockBrands);
          setCategories(mockCategories);
          setProducts(mockProducts);
        }
      } finally {
        if (mounted) setLoading(false);
      }
    };

    fetchCatalogue();

    return () => {
      mounted = false;
    };
  }, []);

  const activeBrands = useMemo(
    () => brands.filter((brand) => brand.isActive !== false),
    [brands]
  );

  const activeCategories = useMemo(
    () => categories.filter((category) => category.isActive !== false),
    [categories]
  );

  const brandProducts = useMemo(() => {
    if (!selectedBrand) return [];

    return products.filter((product) => {
      const productBrandId = getBrandId(product);

      return (
        productBrandId === selectedBrand.id ||
        productBrandId === selectedBrand.slug ||
        product.brand?.name === selectedBrand.name
      );
    });
  }, [products, selectedBrand]);

  const brandCategories = useMemo(() => {
    if (!selectedBrand) return [];

    const categoryIds = new Set(
      brandProducts.map(getCategoryId).filter(Boolean)
    );

    return activeCategories.filter((category) => {
      return (
        categoryIds.has(category.id) ||
        categoryIds.has(category.slug)
      );
    });
  }, [activeCategories, brandProducts, selectedBrand]);

  const categoryProducts = useMemo(() => {
    if (!selectedCategory) return [];

    return products.filter((product) => {
      const productCategoryId = getCategoryId(product);

      return (
        productCategoryId === selectedCategory.id ||
        productCategoryId === selectedCategory.slug ||
        product.category?.name === selectedCategory.name
      );
    });
  }, [products, selectedCategory]);

  const visibleProducts = useMemo(() => {
    let result = [];

    if (browseMode === "brand") {
      if (!selectedBrand) return [];

      result = brandProducts;

      if (selectedCategory) {
        result = result.filter((product) => {
          const categoryId = getCategoryId(product);

          return (
            categoryId === selectedCategory.id ||
            categoryId === selectedCategory.slug ||
            product.category?.name === selectedCategory.name
          );
        });
      }
    } else {
      if (!selectedCategory) return [];

      result = categoryProducts;
    }

    const searchValue = search.trim().toLowerCase();

    if (searchValue) {
      result = result.filter((product) => {
        const brand = brands.find(
          (item) =>
            item.id === getBrandId(product) ||
            item.slug === getBrandId(product)
        );

        const category = categories.find(
          (item) =>
            item.id === getCategoryId(product) ||
            item.slug === getCategoryId(product)
        );

        const searchableText = [
          product.name,
          product.description,
          product.brand?.name,
          product.category?.name,
          brand?.name,
          category?.name,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();

        return searchableText.includes(searchValue);
      });
    }

    return result;
  }, [
    browseMode,
    selectedBrand,
    selectedCategory,
    brandProducts,
    categoryProducts,
    search,
    brands,
    categories,
  ]);

  const totalPages = Math.max(
    1,
    Math.ceil(visibleProducts.length / PAGE_SIZE)
  );

  const paginatedProducts = visibleProducts.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [browseMode, selectedBrand, selectedCategory, search]);

  const changeMode = (mode) => {
    setBrowseMode(mode);
    setSelectedBrand(null);
    setSelectedCategory(null);
    setSearch("");
  };

  const selectBrand = (brand) => {
    setSelectedBrand(brand);
    setSelectedCategory(null);
    setSearch("");
  };

  const selectCategory = (category) => {
    setSelectedCategory(category);
    setSearch("");
  };

  const clearSelection = () => {
    setSelectedBrand(null);
    setSelectedCategory(null);
    setSearch("");
  };

  const getBrandName = (product) => {
    if (product.brand?.name) return product.brand.name;

    return (
      brands.find(
        (brand) =>
          brand.id === getBrandId(product) ||
          brand.slug === getBrandId(product)
      )?.name || "Brand Partner"
    );
  };

  const getCategoryName = (product) => {
    if (product.category?.name) return product.category.name;

    return (
      categories.find(
        (category) =>
          category.id === getCategoryId(product) ||
          category.slug === getCategoryId(product)
      )?.name || "Bakery Products"
    );
  };

  const activeSelection =
    browseMode === "brand" ? selectedBrand : selectedCategory;

  return (
    <main className="rproducts-page">

      {/* HERO */}
      <section className="rproducts-hero">
        <div className="rproducts-hero-decoration" />

        <div className="rproducts-container rproducts-hero-inner">
          <motion.div
            className="rproducts-hero-copy"
            initial={{ opacity: 0, x: -35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="rproducts-eyebrow">
              <span />
              OUR PRODUCT PORTFOLIO
            </div>

            <h1>
              Quality Products.
              <span>Trusted Brands.</span>
            </h1>

            <p>
              Explore our curated range of professional bakery,
              confectionery, dairy and food ingredients from
              recognised brand partners.
            </p>

            <div className="rproducts-hero-features">
              <div>
                <CheckCircle2 size={18} />
                Trusted Brand Partners
              </div>

              <div>
                <CheckCircle2 size={18} />
                Professional Ingredients
              </div>

              <div>
                <CheckCircle2 size={18} />
                Business Focused
              </div>
            </div>

            <a
              href="#rproducts-catalogue"
              className="rproducts-hero-button"
            >
              Explore Catalogue
              <ArrowUpRight size={19} />
            </a>
          </motion.div>

          <motion.div
            className="rproducts-hero-visual"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <img
              src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1400&q=90"
              alt="Bakery products and ingredients"
            />

            <div className="rproducts-hero-caption">
              <span>RAJALAKSHMI AGENCY</span>
              <strong>Everything Your Bakery Business Needs.</strong>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CATALOGUE */}
      <section
        className="rproducts-catalogue"
        id="rproducts-catalogue"
      >
        <div className="rproducts-container">

          <div className="rproducts-heading">
            <div>
              <div className="rproducts-eyebrow">
                <span />
                EXPLORE OUR CATALOGUE
              </div>

              <h2>
                Discover Our <span>Products</span>
              </h2>

              <p>
                Browse by your preferred brand or explore products
                by category. Find the right ingredients for your business.
              </p>
            </div>

            <div className="rproducts-total-count">
              <strong>{products.length}+</strong>
              <span>Catalogue Products</span>
            </div>
          </div>

          {/* BROWSE MODE */}
          <div className="rproducts-mode-switch">
            <button
              type="button"
              className={browseMode === "brand" ? "active" : ""}
              onClick={() => changeMode("brand")}
            >
              <Building2 size={18} />
              Browse by Brand
            </button>

            <button
              type="button"
              className={browseMode === "category" ? "active" : ""}
              onClick={() => changeMode("category")}
            >
              <Grid2X2 size={18} />
              Browse by Category
            </button>
          </div>

          {/* SEARCH */}
          <div className="rproducts-toolbar">
            <div className="rproducts-search">
              <Search size={19} />

              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search products, brands or ingredients..."
                aria-label="Search products"
              />

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                >
                  <X size={17} />
                </button>
              )}
            </div>

            {(selectedBrand || selectedCategory || search) && (
              <button
                type="button"
                className="rproducts-reset"
                onClick={clearSelection}
              >
                <X size={15} />
                Clear selection
              </button>
            )}
          </div>

          {loading ? (
            <div className="rproducts-loading">
              <div className="rproducts-spinner" />
              <p>Loading our product catalogue...</p>
            </div>
          ) : (
            <>
              {/* BRAND MODE */}
              {browseMode === "brand" && (
                <>
                  <div className="rproducts-subheading">
                    <div>
                      <span>OUR BRAND PARTNERS</span>
                      <h3>Select a Brand</h3>
                    </div>

                    <span className="rproducts-subheading-count">
                      {activeBrands.length} Brand Partners
                    </span>
                  </div>

                  <div className="rproducts-brand-list">
                    {activeBrands.map((brand) => (
                      <button
                        type="button"
                        key={brand.id}
                        className={`rproducts-brand-item ${
                          selectedBrand?.id === brand.id ? "active" : ""
                        }`}
                        onClick={() => selectBrand(brand)}
                      >
                        <div className="rproducts-brand-logo">
                          {brand.logo ? (
                            <img
                              src={getImageUrl(brand.logo)}
                              alt={`${brand.name} logo`}
                            />
                          ) : (
                            <span>{brand.name}</span>
                          )}
                        </div>

                        <span className="rproducts-brand-name">
                          {brand.name}
                        </span>

                        <ArrowUpRight size={17} />
                      </button>
                    ))}
                  </div>

                  {selectedBrand && (
                    <div className="rproducts-selected-content">
                      <div className="rproducts-brand-banner">
                        <div className="rproducts-brand-banner-logo">
                          {selectedBrand.logo ? (
                            <img
                              src={getImageUrl(selectedBrand.logo)}
                              alt={`${selectedBrand.name} logo`}
                            />
                          ) : (
                            <strong>{selectedBrand.name}</strong>
                          )}
                        </div>

                        <div className="rproducts-brand-banner-copy">
                          <span>SELECTED BRAND PARTNER</span>
                          <h3>{selectedBrand.name}</h3>
                          <p>
                            {selectedBrand.description ||
                              `Explore the ${selectedBrand.name} product collection available through Rajalakshmi Agency.`}
                          </p>
                        </div>

                        <div className="rproducts-brand-banner-count">
                          <strong>{brandProducts.length}</strong>
                          <span>Products</span>
                        </div>
                      </div>

                      <div className="rproducts-subheading">
                        <div>
                          <span>PRODUCT CATEGORIES</span>
                          <h3>Explore {selectedBrand.name} Categories</h3>
                        </div>
                      </div>

                      {brandCategories.length > 0 ? (
                        <div className="rproducts-category-list">
                          {brandCategories.map((category) => (
                            <button
                              type="button"
                              key={category.id}
                              className={
                                selectedCategory?.id === category.id
                                  ? "active"
                                  : ""
                              }
                              onClick={() => selectCategory(category)}
                            >
                              {category.image && (
                                <img
                                  src={getImageUrl(category.image)}
                                  alt=""
                                />
                              )}

                              {category.name}
                              <ChevronRight size={16} />
                            </button>
                          ))}
                        </div>
                      ) : (
                        <div className="rproducts-no-categories">
                          No categories are currently assigned to this brand.
                        </div>
                      )}
                    </div>
                  )}
                </>
              )}

              {/* CATEGORY MODE */}
              {browseMode === "category" && (
                <>
                  <div className="rproducts-subheading">
                    <div>
                      <span>PRODUCT COLLECTIONS</span>
                      <h3>Explore by Category</h3>
                    </div>

                    <span className="rproducts-subheading-count">
                      {activeCategories.length} Categories
                    </span>
                  </div>

                  <div className="rproducts-category-list">
                    {activeCategories.map((category) => (
                      <button
                        type="button"
                        key={category.id}
                        className={
                          selectedCategory?.id === category.id
                            ? "active"
                            : ""
                        }
                        onClick={() => selectCategory(category)}
                      >
                        {category.image && (
                          <img
                            src={getImageUrl(category.image)}
                            alt=""
                          />
                        )}

                        {category.name}
                        <ChevronRight size={16} />
                      </button>
                    ))}
                  </div>

                  {selectedCategory && (
                    <div className="rproducts-selected-content">
                      <div className="rproducts-category-banner">
                        <div>
                          <span>SELECTED COLLECTION</span>
                          <h3>{selectedCategory.name}</h3>
                          <p>
                            Discover products from our trusted brand
                            partners in this category.
                          </p>
                        </div>

                        <div className="rproducts-category-banner-icon">
                          <Layers3 size={38} />
                        </div>
                      </div>
                    </div>
                  )}
                </>
              )}

              {/* PRODUCT RESULTS */}
              {activeSelection && (
                <section className="rproducts-results">
                  <div className="rproducts-results-heading">
                    <div>
                      <span>AVAILABLE COLLECTION</span>
                      <h3>
                        {selectedCategory
                          ? selectedCategory.name
                          : selectedBrand?.name}
                        {" "}Products
                      </h3>

                      <p>
                        {browseMode === "brand" && selectedBrand
                          ? `Products from ${selectedBrand.name}`
                          : `Products across all brands in ${selectedCategory?.name}`}
                      </p>
                    </div>

                    <span className="rproducts-results-total">
                      {visibleProducts.length} Products
                    </span>
                  </div>

                  {paginatedProducts.length > 0 ? (
                    <>
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={`${browseMode}-${selectedBrand?.id}-${selectedCategory?.id}-${currentPage}-${search}`}
                          className="rproducts-grid"
                          initial={{ opacity: 0, y: 15 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.3 }}
                        >
                          {paginatedProducts.map((product, index) => {
                            const image = getProductImage(product);
                            const available = getAvailability(product);

                            return (
                              <motion.article
                                className="rproducts-card"
                                key={product.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{
                                  duration: 0.35,
                                  delay: index * 0.045,
                                }}
                              >
                                <Link
                                  to={`/products/${product.slug || product.id}`}
                                  className="rproducts-card-image-link"
                                >
                                  <div className="rproducts-image">
                                    {image ? (
                                      <img
                                        src={image}
                                        alt={product.name}
                                        loading="lazy"
                                      />
                                    ) : (
                                      <div className="rproducts-image-placeholder">
                                        <Package size={35} />
                                        <span>Product Image</span>
                                      </div>
                                    )}

                                    <span
                                      className={`rproducts-status ${
                                        available
                                          ? "available"
                                          : "out-of-stock"
                                      }`}
                                    >
                                      {available
                                        ? "AVAILABLE"
                                        : "OUT OF STOCK"}
                                    </span>

                                    <span className="rproducts-card-view">
                                      <ArrowUpRight size={18} />
                                    </span>
                                  </div>
                                </Link>

                                <div className="rproducts-card-content">
                                  <div className="rproducts-card-meta">
                                    <span>{getBrandName(product)}</span>
                                    <span>{getCategoryName(product)}</span>
                                  </div>

                                  <Link
                                    to={`/products/${product.slug || product.id}`}
                                    className="rproducts-card-name"
                                  >
                                    {product.name}
                                  </Link>

                                  <p>
                                    {product.description ||
                                      "Quality ingredients for professional bakery and food businesses."}
                                  </p>

                                  <div className="rproducts-card-bottom">
                                    <span>Wholesale Enquiry</span>

                                    <Link
                                      to="/contact"
                                      state={{
                                        product: product.name,
                                        brand: getBrandName(product),
                                      }}
                                    >
                                      Enquire Now
                                      <ArrowRight size={15} />
                                    </Link>
                                  </div>
                                </div>
                              </motion.article>
                            );
                          })}
                        </motion.div>
                      </AnimatePresence>

                      {totalPages > 1 && (
                        <div className="rproducts-pagination">
                          <button
                            type="button"
                            disabled={currentPage === 1}
                            onClick={() =>
                              setCurrentPage((page) => page - 1)
                            }
                            aria-label="Previous page"
                          >
                            <ArrowRight
                              size={16}
                              style={{ transform: "rotate(180deg)" }}
                            />
                          </button>

                          {Array.from(
                            { length: totalPages },
                            (_, index) => index + 1
                          ).map((page) => (
                            <button
                              type="button"
                              key={page}
                              className={
                                currentPage === page ? "active" : ""
                              }
                              onClick={() => setCurrentPage(page)}
                            >
                              {page}
                            </button>
                          ))}

                          <button
                            type="button"
                            disabled={currentPage === totalPages}
                            onClick={() =>
                              setCurrentPage((page) => page + 1)
                            }
                            aria-label="Next page"
                          >
                            <ArrowRight size={16} />
                          </button>
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="rproducts-empty">
                      <Package size={42} />
                      <h3>No Products Found</h3>
                      <p>
                        There are no matching products in this selection.
                        Try another category or clear your search.
                      </p>

                      <button
                        type="button"
                        onClick={() => {
                          setSearch("");
                          setSelectedCategory(null);
                          if (browseMode === "category") {
                            setSelectedBrand(null);
                          }
                        }}
                      >
                        Clear Filters
                      </button>
                    </div>
                  )}
                </section>
              )}

              {/* INITIAL PROMPT */}
              {!activeSelection && (
                <div className="rproducts-selection-prompt">
                  <div className="rproducts-prompt-icon">
                    {browseMode === "brand" ? (
                      <Building2 size={30} />
                    ) : (
                      <Boxes size={30} />
                    )}
                  </div>

                  <h3>
                    {browseMode === "brand"
                      ? "Choose a Brand to Explore"
                      : "Choose a Product Category"}
                  </h3>

                  <p>
                    {browseMode === "brand"
                      ? "Select any brand above to discover its product categories and complete product range."
                      : "Select a category above to explore products from all our trusted brand partners."}
                  </p>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="rproducts-cta">
        <div className="rproducts-container rproducts-cta-inner">
          <div>
            <span>LET'S WORK TOGETHER</span>
            <h2>Looking for the Right Ingredients for Your Business?</h2>
            <p>
              Connect with Rajalakshmi Agency for product enquiries,
              brand information and wholesale requirements.
            </p>
          </div>

          <Link to="/contact" className="rproducts-cta-button">
            Contact Our Team
            <ArrowUpRight size={19} />
          </Link>
        </div>
      </section>
    </main>
  );
}

export default ProductsPage;
