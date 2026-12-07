
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Boxes,
  Truck,
  Search,
  Tag,
  PackageCheck,
} from "lucide-react";

import api from "../../../services/api";
import brand from "../../../assets/brand.png";
import "./Brands.css";

const API_BASE =
  import.meta.env.VITE_API_URL?.replace(/\/api\/?$/, "") || "";

const getImageUrl = (image) => {
  if (!image) return "";

  if (
    image.startsWith("http://") ||
    image.startsWith("https://") ||
    image.startsWith("data:")
  ) {
    return image;
  }

  return `${API_BASE}${image.startsWith("/") ? "" : "/"}${image}`;
};

const getBrandCategory = (brand) => {
  if (typeof brand.category === "string") {
    return brand.category;
  }

  return (
    brand.category?.name ||
    brand.categoryName ||
    brand.type ||
    "Other"
  );
};

const getBrandId = (brand) => brand.id || brand._id || brand.slug;

const getBrandDescription = (brand) =>
  brand.description || "Trusted brand partner";

const trustFeatures = [
  {
    icon: BadgeCheck,
    title: "Genuine Brands",
    description: "Trusted brand partnerships",
  },
  {
    icon: Boxes,
    title: "Quality Products",
    description: "Carefully selected products",
  },
  {
    icon: Truck,
    title: "Reliable Supply",
    description: "Business-focused distribution",
  },
];

const Brands = () => {
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeCategory, setActiveCategory] = useState("All Brands");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    let isMounted = true;

    const fetchBrands = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("/brands", {
          params: {
            status: "active",
            limit: 100,
          },
        });

        const result = response?.data?.data;

        const brandList = Array.isArray(result)
          ? result
          : result?.brands || result?.items || [];

        if (isMounted) {
          setBrands(
            brandList.filter((brand) => brand.isActive !== false)
          );
        }
      } catch (err) {
        console.error("Unable to fetch brands:", err);

        if (isMounted) {
          setError(
            "We couldn't load our brand portfolio. Please try again."
          );
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchBrands();

    return () => {
      isMounted = false;
    };
  }, []);

  // Build available filters from the returned brand data.
  const categories = useMemo(() => {
    const uniqueCategories = [
      ...new Set(
        brands
          .map(getBrandCategory)
          .filter((category) => category !== "Other")
      ),
    ];

    return ["All Brands", ...uniqueCategories];
  }, [brands]);

  const filteredBrands = useMemo(() => {
    return brands.filter((brand) => {
      const matchesCategory =
        activeCategory === "All Brands" ||
        getBrandCategory(brand).toLowerCase() ===
          activeCategory.toLowerCase();

      const matchesSearch =
        brand.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        getBrandDescription(brand)
          .toLowerCase()
          .includes(searchTerm.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [brands, activeCategory, searchTerm]);

  const clearFilters = () => {
    setActiveCategory("All Brands");
    setSearchTerm("");
  };

  return (
    <main className="rbrands-page">

      {/* ==================================
          HERO SECTION
      ================================== */}
      <section className="rbrands-hero">
        <div className="rbrands-hero-decoration rbrands-decoration-one" />
        <div className="rbrands-hero-decoration rbrands-decoration-two" />

        <div className="rbrands-container rbrands-hero-grid">

          <motion.div
            className="rbrands-hero-content"
            initial={{ opacity: 0, x: -35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75 }}
          >
            <div className="rbrands-eyebrow">
              <span />
              OUR BRANDS
              <span />
            </div>

            <h1>
              Trusted Brands
              <br />
              for <span>Food & Bakery</span>
              <br />
              Professionals.
            </h1>

            <p>
              We partner with leading and trusted brands to bring
              high-quality ingredients, food products and solutions
              for bakeries, cafés and food businesses.
            </p>

            <div className="rbrands-trust-features">
              {trustFeatures.map(({ icon: Icon, title, description }) => (
                <div className="rbrands-trust-feature" key={title}>
                  <div className="rbrands-trust-icon">
                    <Icon size={25} strokeWidth={1.7} />
                  </div>

                  <div>
                    <strong>{title}</strong>
                    <span>{description}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="rbrands-hero-actions">
              <a href="#brand-portfolio" className="rbrands-primary-btn">
                Explore Our Brands
                <ArrowRight size={18} />
              </a>

              <Link to="/contact" className="rbrands-secondary-btn">
                Become a Partner
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </motion.div>

          <motion.div
            className="rbrands-hero-visual"
            initial={{ opacity: 0, scale: 0.94, x: 25 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.9 }}
          >
            <div className="rbrands-hero-image">
              <img
                src={brand}
                alt="Bakery products and food ingredients"
              />
            </div>

            <div className="rbrands-hero-image-overlay" />

            <div className="rbrands-hero-image-caption">
              <span>OUR BRAND PORTFOLIO</span>
              <strong>Quality Partnerships. Better Possibilities.</strong>
            </div>

            <div className="rbrands-floating-mark">
              <PackageCheck size={27} />
            </div>
          </motion.div>

        </div>
      </section>

      {/* ==================================
          BRAND PORTFOLIO
      ================================== */}
      <section className="rbrands-portfolio" id="brand-portfolio">
        <div className="rbrands-container">

          <motion.div
            className="rbrands-section-heading"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
          >
            <div className="rbrands-eyebrow">
              <span />
              OUR BRAND PORTFOLIO
              <span />
            </div>

            <h2>
              Brands We <span>Distribute.</span>
            </h2>

            <p>
              Discover our portfolio of trusted brands and product
              partners across different food and bakery categories.
            </p>
          </motion.div>

          {/* Search */}
          <div className="rbrands-toolbar">
            <div className="rbrands-search">
              <Search size={19} />

              <input
                type="search"
                placeholder="Search for a brand..."
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                aria-label="Search brands"
              />
            </div>

            <span className="rbrands-result-count">
              {filteredBrands.length}{" "}
              {filteredBrands.length === 1 ? "Brand" : "Brands"}
            </span>
          </div>

          {/* Category filters */}
          {categories.length > 1 && (
            <div className="rbrands-filter-list">
              {categories.map((category) => (
                <button
                  type="button"
                  key={category}
                  className={`rbrands-filter-btn ${
                    activeCategory === category ? "active" : ""
                  }`}
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={activeCategory === category}
                >
                  {category === "All Brands" && <Boxes size={16} />}
                  {category}
                </button>
              ))}
            </div>
          )}

          {/* Loading */}
          {loading && (
            <div className="rbrands-loading">
              <span className="rbrands-loader" />
              <p>Loading our brand portfolio...</p>
            </div>
          )}

          {/* Error */}
          {!loading && error && (
            <div className="rbrands-message">
              <PackageCheck size={35} />
              <h3>Unable to load brands</h3>
              <p>{error}</p>

              <button
                type="button"
                className="rbrands-primary-btn"
                onClick={() => window.location.reload()}
              >
                Reload Page
                <ArrowRight size={17} />
              </button>
            </div>
          )}

          {/* Brand grid */}
          {!loading && !error && filteredBrands.length > 0 && (
            <motion.div
              className="rbrands-grid"
              layout
            >
              <AnimatePresence mode="popLayout">
                {filteredBrands.map((brand, index) => {
                  const brandId = getBrandId(brand);
                  const brandLogo = getImageUrl(brand.logo);

                  return (
                    <motion.div
                      className="rbrands-card"
                      key={brandId}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{
                        duration: 0.35,
                        delay: Math.min(index * 0.035, 0.25),
                      }}
                    >
                      <Link
                        to={`/brands/${brand.slug || brandId}`}
                        className="rbrands-card-link"
                        aria-label={`View ${brand.name}`}
                      >
                        <div className="rbrands-card-logo">
                          {brandLogo ? (
                            <img
                              src={brandLogo}
                              alt={`${brand.name} logo`}
                              loading="lazy"
                            />
                          ) : (
                            <div className="rbrands-text-logo">
                              {brand.name}
                            </div>
                          )}
                        </div>

                        <div className="rbrands-card-info">
                          <div>
                            <h3>{brand.name}</h3>
                            <span>{getBrandDescription(brand)}</span>
                          </div>

                          <span className="rbrands-card-arrow">
                            <ArrowUpRight size={17} />
                          </span>
                        </div>
                      </Link>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          )}

          {/* Empty state */}
          {!loading && !error && filteredBrands.length === 0 && (
            <div className="rbrands-empty">
              <div className="rbrands-empty-icon">
                <Tag size={30} />
              </div>

              <h3>No brands found</h3>

              <p>
                We couldn't find any brands matching your search.
                Try another name or category.
              </p>

              <button
                type="button"
                className="rbrands-primary-btn"
                onClick={clearFilters}
              >
                Clear Filters
                <ArrowRight size={17} />
              </button>
            </div>
          )}

        </div>
      </section>

      {/* ==================================
          BRAND PARTNERSHIP CTA
      ================================== */}
      <section className="rbrands-cta-section">
        <div className="rbrands-container">

          <motion.div
            className="rbrands-cta"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="rbrands-cta-image">
              <img
                src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=85"
                alt="Warehouse distribution and product storage"
                loading="lazy"
              />
            </div>

            <div className="rbrands-cta-content">
              <span>LET'S WORK TOGETHER</span>

              <h2>
                Looking for a
                <strong>Specific Brand?</strong>
              </h2>

              <p>
                Get in touch with our team for product availability,
                brand enquiries and business requirements.
              </p>
            </div>

            <Link to="/contact" className="rbrands-cta-button">
              Enquire Now
              <ArrowRight size={19} />
            </Link>
          </motion.div>

        </div>
      </section>

    </main>
  );
};

export default Brands;
