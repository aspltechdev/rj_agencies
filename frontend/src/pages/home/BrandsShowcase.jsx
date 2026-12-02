
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Box,
  Store,
  Handshake,
} from "lucide-react";
import { Link } from "react-router-dom";
import api from "../../services/api";
import "./BrandsShowcase.css";

const fallbackBrands = [
  { id: "1", name: "Puratos", tagline: "Food Innovation" },
  { id: "2", name: "Callebaut", tagline: "Belgian Chocolate" },
  { id: "3", name: "Anchor", tagline: "Quality Since 1888" },
  { id: "4", name: "Fleischmann", tagline: "Baking Essentials" },
  { id: "5", name: "Lesaffre", tagline: "Baking With Passion" },
  { id: "6", name: "Rich's", tagline: "Simply Great Desserts" },
  { id: "7", name: "Millac", tagline: "Professional Dairy" },
  { id: "8", name: "Dawn", tagline: "Baking Solutions" },
];

const stats = [
  {
    value: "25+",
    label: "Trusted Brands",
    icon: BadgeCheck,
  },
  {
    value: "500+",
    label: "Products",
    icon: Box,
  },
  {
    value: "1,000+",
    label: "Business Customers",
    icon: Store,
  },
  {
    value: "Long-Term",
    label: "Brand Partnerships",
    icon: Handshake,
  },
];

const getLogoUrl = (logo) => {
  if (!logo) return null;
  if (logo.startsWith("http")) return logo;

  const baseURL =
    import.meta.env.VITE_API_URL?.replace(/\/api\/?$/, "") || "";

  return `${baseURL}${logo}`;
};

function TrustedBrands() {
  const [brands, setBrands] = useState(fallbackBrands);
  const [currentPage, setCurrentPage] = useState(0);
  const [loading, setLoading] = useState(true);

  const visibleCount = 6;
  const totalPages = Math.max(
    1,
    Math.ceil(brands.length / visibleCount)
  );

  useEffect(() => {
    let isMounted = true;

    const fetchBrands = async () => {
      try {
        const response = await api.get("/brands", {
          params: {
            status: "active",
            limit: 30,
          },
        });

        const result = response?.data?.data;

        if (isMounted && Array.isArray(result) && result.length > 0) {
          setBrands(result);
        }
      } catch (error) {
        console.error("Unable to load trusted brands:", error);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchBrands();

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    setCurrentPage((page) => Math.min(page, totalPages - 1));
  }, [totalPages]);

  const nextPage = () => {
    setCurrentPage((page) => (page + 1) % totalPages);
  };

  const previousPage = () => {
    setCurrentPage((page) => (page - 1 + totalPages) % totalPages);
  };

  const visibleBrands = brands.slice(
    currentPage * visibleCount,
    currentPage * visibleCount + visibleCount
  );

  return (
    <section className="trusted-section">
      <div className="trusted-container">

        {/* Heading and visual */}
        <div className="trusted-hero">
          <motion.div
            className="trusted-hero-content"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
          >
            <span className="trusted-eyebrow">
              <span />
              OUR BRAND PARTNERS
            </span>

            <h2>
              Trusted Brands <span>We Work With.</span>
            </h2>

            <p>
              Partnering with leading and globally recognised brands
              to bring you high-quality and reliable food and bakery
              solutions.
            </p>
          </motion.div>

          <motion.div
            className="trusted-hero-image"
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <img
              src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=1100&q=85"
              alt="Bakery ingredients and baking essentials"
              loading="lazy"
            />
          </motion.div>
        </div>

        {/* Brand carousel */}
        <div className="trusted-carousel-area">
          <button
            type="button"
            className="trusted-arrow trusted-arrow-left"
            onClick={previousPage}
            aria-label="Previous brands"
            disabled={loading || totalPages <= 1}
          >
            <ArrowLeft size={21} />
          </button>

          <div className="trusted-brand-window">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentPage}
                className="trusted-brand-grid"
                initial={{ opacity: 0, x: 25 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -25 }}
                transition={{ duration: 0.3 }}
              >
                {visibleBrands.map((brand) => (
                  <Link
                    to={`/brands/${brand.slug || brand.id}`}
                    className="trusted-brand-card"
                    key={brand.id}
                  >
                    <div className="trusted-brand-logo">
                      {brand.logo ? (
                        <img
                          src={getLogoUrl(brand.logo)}
                          alt={`${brand.name} logo`}
                          loading="lazy"
                        />
                      ) : (
                        <div className="trusted-brand-wordmark">
                          <span>{brand.name}</span>
                          <small>
                            {brand.tagline || "Trusted Brand Partner"}
                          </small>
                        </div>
                      )}
                    </div>
                  </Link>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          <button
            type="button"
            className="trusted-arrow trusted-arrow-right"
            onClick={nextPage}
            aria-label="Next brands"
            disabled={loading || totalPages <= 1}
          >
            <ArrowRight size={21} />
          </button>
        </div>

        {/* Pagination */}
        <div className="trusted-pagination">
          {Array.from({ length: totalPages }).map((_, index) => (
            <button
              type="button"
              key={index}
              className={`trusted-dot ${
                currentPage === index ? "active" : ""
              }`}
              onClick={() => setCurrentPage(index)}
              aria-label={`Show brand page ${index + 1}`}
              aria-current={currentPage === index ? "page" : undefined}
            />
          ))}
        </div>

        {/* Statistics */}
        <motion.div
          className="trusted-stats"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div className="trusted-stat" key={stat.label}>
                <Icon size={43} strokeWidth={1.6} />

                <div>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              </div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}

export default TrustedBrands;
