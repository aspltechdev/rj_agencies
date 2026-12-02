
import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  ArrowUpRight,
  Package,
  SlidersHorizontal,
  X,
  ChevronLeft,
  ChevronRight,
  Boxes,
  RefreshCw,
} from "lucide-react";

import api from "../../../services/api";
import "./Products.css";

const API_BASE = (
  import.meta.env.VITE_API_URL || "http://localhost:5177/api"
).replace(/\/api\/?$/, "");

const ITEMS_PER_PAGE = 12;

const getImageUrl = (image) => {
  if (!image) return "";

  const value =
    typeof image === "string"
      ? image
      : image.url || image.imageUrl || image.path || image.image || "";

  if (!value) return "";

  if (value.startsWith("http://") || value.startsWith("https://")) {
    return value;
  }

  return `${API_BASE}${value.startsWith("/") ? "" : "/"}${value}`;
};

const getProductImage = (product) => {
  const images = product.images;

  if (Array.isArray(images) && images.length > 0) {
    const primaryImage = images.find(
      (image) => image.isPrimary || image.is_primary || image.isDefault
    );

    return getImageUrl(
      primaryImage || images[0]
    );
  }

  return getImageUrl(
    product.image || product.thumbnail || product.imageUrl
  );
};

const getCategoryName = (product) => {
  if (typeof product.category === "string") {
    return product.category;
  }

  return product.category?.name || "General";
};

const getBrandName = (product) => {
  if (typeof product.brand === "string") {
    return product.brand;
  }

  return product.brand?.name || "";
};

const getAvailability = (product) => {
  const value = product.availability ?? product.status;

  if (value === false || value === "OUT_OF_STOCK") {
    return "Out of Stock";
  }

  return "Available";
};

const ProductImage = ({ product }) => {
  const [imageError, setImageError] = useState(false);
  const image = getProductImage(product);

  return (
    <div className="ra-product-image">
      {image && !imageError ? (
        <img
          src={image}
          alt={product.name}
          loading="lazy"
          onError={() => setImageError(true)}
        />
      ) : (
        <div className="ra-product-image-placeholder">
          <Package size={42} strokeWidth={1.2} />
          <span>Product Image</span>
        </div>
      )}

      <span
        className={`ra-product-status ${
          getAvailability(product) === "Available"
            ? "available"
            : "out-of-stock"
        }`}
      >
        {getAvailability(product)}
      </span>
    </div>
  );
};

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get("category") || "all"
  );

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  // Fetch products and categories
  useEffect(() => {
    const fetchCatalogue = async () => {
      setLoading(true);
      setError("");

      try {
        const [productResponse, categoryResponse] = await Promise.all([
          api.get("/products"),
          api.get("/categories", {
            params: { status: "active" },
          }),
        ]);

        const productData = productResponse.data?.data;
        const categoryData = categoryResponse.data?.data;

        setProducts(
          Array.isArray(productData)
            ? productData
            : productData?.products || []
        );

        setCategories(
          Array.isArray(categoryData)
            ? categoryData
            : categoryData?.categories || []
        );
      } catch (err) {
        console.error("Catalogue loading error:", err);
        setError(
          err.response?.data?.message ||
          "Unable to load products. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchCatalogue();
  }, []);

  // Sync category with URL
  useEffect(() => {
    const categoryFromUrl = searchParams.get("category") || "all";

    setSelectedCategory(categoryFromUrl);
    setCurrentPage(1);
  }, [searchParams]);

  const handleCategoryChange = (slug) => {
    setSelectedCategory(slug);
    setCurrentPage(1);

    if (slug === "all") {
      setSearchParams({});
    } else {
      setSearchParams({ category: slug });
    }
  };

  // Filter products
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const productName = (product.name || "").toLowerCase();
      const brandName = getBrandName(product).toLowerCase();
      const categoryName = getCategoryName(product).toLowerCase();
      const query = search.toLowerCase().trim();

      const matchesSearch =
        !query ||
        productName.includes(query) ||
        brandName.includes(query) ||
        categoryName.includes(query);

      const categorySlug =
        product.category?.slug ||
        getCategoryName(product).toLowerCase().replaceAll(" ", "-");

      const matchesCategory =
        selectedCategory === "all" ||
        categorySlug === selectedCategory;

      const isActive =
        product.isActive !== false &&
        product.status !== "INACTIVE";

      return matchesSearch && matchesCategory && isActive;
    });
  }, [products, search, selectedCategory]);

  // Pagination
  const totalPages = Math.ceil(
    filteredProducts.length / ITEMS_PER_PAGE
  );

  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  useEffect(() => {
    if (currentPage > Math.max(totalPages, 1)) {
      setCurrentPage(1);
    }
  }, [currentPage, totalPages]);

  return (
    <main className="ra-products-page">

      {/* HERO */}
      <section className="ra-products-hero">
        <div className="ra-container">
          <motion.div
            className="ra-products-hero-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="ra-products-eyebrow">
              <span />
              OUR PRODUCT COLLECTION
            </div>

            <h1>
              Explore Our
              <span> Product Range.</span>
            </h1>

            <p>
              Discover quality ingredients and trusted product
              solutions for bakery, confectionery, dairy and
              food businesses.
            </p>

            <div className="ra-products-hero-stats">
              <div>
                <Package size={20} />
                <span>Quality Products</span>
              </div>
              <div>
                <Boxes size={20} />
                <span>Multiple Categories</span>
              </div>
              <div>
                <RefreshCw size={20} />
                <span>Reliable Supply</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CATALOGUE */}
      <section className="ra-products-catalogue">
        <div className="ra-container">

          {/* SECTION HEADING */}
          <div className="ra-products-heading">
            <div>
              <div className="ra-products-eyebrow">
                <span />
                DISCOVER OUR RANGE
              </div>

              <h2>
                Find the Right
                <span> Products.</span>
              </h2>

              <p>
                Browse our collection and find the products
                that match your business requirements.
              </p>
            </div>

            <div className="ra-products-count">
              <strong>{filteredProducts.length}</strong>
              <span>Products Found</span>
            </div>
          </div>

          {/* SEARCH AND FILTER */}
          <div className="ra-products-toolbar">
            <div className="ra-products-search">
              <Search size={19} />

              <input
                type="search"
                placeholder="Search products, brands or categories..."
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setCurrentPage(1);
                }}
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

            <div className="ra-products-filter-label">
              <SlidersHorizontal size={17} />
              <span>Filter by category</span>
            </div>
          </div>

          {/* CATEGORY FILTERS */}
          <div className="ra-products-categories">
            <button
              type="button"
              className={
                selectedCategory === "all" ? "active" : ""
              }
              onClick={() => handleCategoryChange("all")}
            >
              All Products
            </button>

            {categories.map((category) => (
              <button
                type="button"
                key={category.id || category.slug}
                className={
                  selectedCategory === category.slug ? "active" : ""
                }
                onClick={() => handleCategoryChange(category.slug)}
              >
                {category.name}
              </button>
            ))}
          </div>

          {/* LOADING */}
          {loading && (
            <div className="ra-products-loading">
              <div className="ra-products-spinner" />
              <p>Loading our product collection...</p>
            </div>
          )}

          {/* ERROR */}
          {!loading && error && (
            <div className="ra-products-empty">
              <Package size={42} />
              <h3>Something went wrong</h3>
              <p>{error}</p>
              <button
                type="button"
                onClick={() => window.location.reload()}
              >
                Try Again
              </button>
            </div>
          )}

          {/* PRODUCT GRID */}
          {!loading && !error && paginatedProducts.length > 0 && (
            <AnimatePresence mode="wait">
              <motion.div
                key={`${selectedCategory}-${search}-${currentPage}`}
                className="ra-products-grid"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                {paginatedProducts.map((product, index) => (
                  <motion.article
                    className="ra-product-card"
                    key={product.id}
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.4,
                      delay: index * 0.045,
                    }}
                  >
                    <Link
                      to={`/products/${product.slug || product.id}`}
                      className="ra-product-card-image-link"
                    >
                      <ProductImage product={product} />

                      <span className="ra-product-view-icon">
                        <ArrowUpRight size={19} />
                      </span>
                    </Link>

                    <div className="ra-product-card-content">
                      <div className="ra-product-card-meta">
                        <span>{getCategoryName(product)}</span>

                        {getBrandName(product) && (
                          <span className="ra-product-brand">
                            {getBrandName(product)}
                          </span>
                        )}
                      </div>

                      <Link
                        to={`/products/${product.slug || product.id}`}
                        className="ra-product-name"
                      >
                        {product.name}
                      </Link>

                      {product.description && (
                        <p>
                          {product.description.length > 95
                            ? `${product.description.slice(0, 95)}...`
                            : product.description}
                        </p>
                      )}

                      <div className="ra-product-card-bottom">
                        <Link
                          to={`/products/${product.slug || product.id}`}
                          className="ra-product-details-link"
                        >
                          View Details
                          <ArrowUpRight size={16} />
                        </Link>

                        <Link
                          to={`/contact?product=${encodeURIComponent(
                            product.name || ""
                          )}`}
                          className="ra-product-enquire-link"
                        >
                          Enquire
                        </Link>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </motion.div>
            </AnimatePresence>
          )}

          {/* EMPTY STATE */}
          {!loading && !error && filteredProducts.length === 0 && (
            <div className="ra-products-empty">
              <div className="ra-products-empty-icon">
                <Package size={38} />
              </div>

              <h3>No products found</h3>

              <p>
                We couldn't find products matching your search.
                Try another keyword or category.
              </p>

              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  handleCategoryChange("all");
                }}
              >
                Clear Filters
              </button>
            </div>
          )}

          {/* PAGINATION */}
          {!loading && !error && totalPages > 1 && (
            <div className="ra-products-pagination">
              <button
                type="button"
                disabled={currentPage === 1}
                onClick={() =>
                  setCurrentPage((page) => page - 1)
                }
                aria-label="Previous page"
              >
                <ChevronLeft size={19} />
              </button>

              {Array.from(
                { length: totalPages },
                (_, index) => index + 1
              ).map((page) => (
                <button
                  type="button"
                  key={page}
                  className={currentPage === page ? "active" : ""}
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
                <ChevronRight size={19} />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ENQUIRY CTA */}
      <section className="ra-products-cta">
        <div className="ra-container">
          <div className="ra-products-cta-inner">
            <div>
              <span>NEED HELP FINDING THE RIGHT PRODUCT?</span>
              <h2>Let's find the right solution for your business.</h2>
              <p>
                Connect with our team for product information,
                availability and bulk enquiries.
              </p>
            </div>

            <Link to="/contact" className="ra-products-cta-button">
              Enquire Now
              <ArrowUpRight size={19} />
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
};

export default Products;
