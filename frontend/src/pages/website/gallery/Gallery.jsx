
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ArrowUpRight,
  Image as ImageIcon,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import api from "../../../services/api";
import "./Gallery.css";

const API_BASE = (
  import.meta.env.VITE_API_URL || "http://localhost:5177/api"
).replace(/\/api\/?$/, "");

const getImageUrl = (image) => {
  if (!image) return "";

  const value =
    typeof image === "string"
      ? image
      : image.url || image.image || image.path || image.imageUrl;

  if (!value) return "";

  if (value.startsWith("http://") || value.startsWith("https://")) {
    return value;
  }

  return `${API_BASE}${value.startsWith("/") ? "" : "/"}${value}`;
};

const getGalleryImage = (item) =>
  getImageUrl(item.image || item.imageUrl || item.thumbnail);

const getGalleryItems = (response) => {
  const data = response?.data?.data ?? response?.data;

  if (Array.isArray(data)) return data;

  return (
    data?.gallery ||
    data?.items ||
    data?.images ||
    data?.data ||
    []
  );
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

function Gallery() {
  const [gallery, setGallery] = useState([]);
  const [categories, setCategories] = useState(["All"]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("/gallery");
        const items = getGalleryItems(response);

        const activeItems = items.filter(
          (item) => item.isActive !== false
        );

        setGallery(activeItems);

        const uniqueCategories = [
          ...new Set(
            activeItems
              .map((item) => item.category?.name || item.category)
              .filter(Boolean)
          ),
        ];

        setCategories(["All", ...uniqueCategories]);
      } catch (err) {
        console.error("Gallery fetch error:", err);
        setError("Unable to load gallery images. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchGallery();
  }, []);

  const filteredGallery =
    activeCategory === "All"
      ? gallery
      : gallery.filter(
          (item) =>
            (item.category?.name || item.category) === activeCategory
        );

  const openImage = (item) => {
    setSelectedImage(item);
    document.body.style.overflow = "hidden";
  };

  const closeImage = () => {
    setSelectedImage(null);
    document.body.style.overflow = "";
  };

  const navigateImage = (direction) => {
    if (!selectedImage || !filteredGallery.length) return;

    const currentIndex = filteredGallery.findIndex(
      (item) => item.id === selectedImage.id
    );

    const nextIndex =
      (currentIndex + direction + filteredGallery.length) %
      filteredGallery.length;

    setSelectedImage(filteredGallery[nextIndex]);
  };

  useEffect(() => {
    if (!selectedImage) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") closeImage();
      if (event.key === "ArrowRight") navigateImage(1);
      if (event.key === "ArrowLeft") navigateImage(-1);
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedImage, filteredGallery]);

  return (
    <div className="gallery-page">
      {/* HERO */}
      <section className="gallery-hero">
        <div className="gallery-hero-glow gallery-glow-one" />
        <div className="gallery-hero-glow gallery-glow-two" />

        <div className="ra-container gallery-hero-inner">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="gallery-hero-content"
          >
            <span className="gallery-eyebrow">
              <span className="gallery-eyebrow-dot" />
              OUR VISUAL JOURNEY
            </span>

            <h1>
              Moments That
              <br />
              <span>Tell Our Story.</span>
            </h1>

            <p>
              A collection of our products, experiences and memorable
              moments. Explore the world of Rajalakshmi Agency.
            </p>

            <div className="gallery-hero-meta">
              <span>
                <ImageIcon size={17} />
                {gallery.length} Visual Moments
              </span>
              <span className="gallery-meta-divider" />
              <span>Explore Our Collection</span>
            </div>
          </motion.div>

          <motion.div
            className="gallery-hero-art"
            initial={{ opacity: 0, scale: 0.92, rotate: 3 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.9, delay: 0.15 }}
          >
            <div className="gallery-art-frame">
              <div className="gallery-art-placeholder">
                <ImageIcon size={54} strokeWidth={1.1} />
                <span>RAJALAKSHMI AGENCY</span>
                <small>OUR STORY IN PICTURES</small>
              </div>
              <div className="gallery-art-caption">
                <span>01 / OUR JOURNEY</span>
                <ArrowUpRight size={20} />
              </div>
            </div>
            <div className="gallery-art-orbit" />
          </motion.div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="gallery-main ra-container">
        <div className="gallery-section-heading">
          <div>
            <span className="gallery-section-label">THE COLLECTION</span>
            <h2>
              Explore Our <span>Gallery</span>
            </h2>
            <p>
              Every picture captures a part of our journey.
            </p>
          </div>

          <div className="gallery-total">
            <strong>{filteredGallery.length.toString().padStart(2, "0")}</strong>
            <span>IMAGES</span>
          </div>
        </div>

        {/* CATEGORY FILTERS */}
        <div className="gallery-filters">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={`gallery-filter ${
                activeCategory === category ? "active" : ""
              }`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* LOADING */}
        {loading && (
          <div className="gallery-loading">
            <div className="gallery-loader" />
            <p>Discovering our moments...</p>
          </div>
        )}

        {/* ERROR */}
        {!loading && error && (
          <div className="gallery-empty">
            <ImageIcon size={36} />
            <h3>Gallery unavailable</h3>
            <p>{error}</p>
          </div>
        )}

        {/* IMAGE GRID */}
        {!loading && !error && filteredGallery.length > 0 && (
          <motion.div
            className="gallery-grid"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            key={activeCategory}
          >
            {filteredGallery.map((item, index) => {
              const imageUrl = getGalleryImage(item);

              if (!imageUrl) return null;

              return (
                <motion.button
                  type="button"
                  className={`gallery-card gallery-card-${index % 6}`}
                  key={item.id || item._id || index}
                  variants={itemVariants}
                  onClick={() => openImage(item)}
                  aria-label={`View ${item.title || "gallery image"}`}
                >
                  <div className="gallery-card-image">
                    <img
                      src={imageUrl}
                      alt={item.altText || item.title || "Rajalakshmi Agency"}
                      loading="lazy"
                    />

                    <div className="gallery-card-overlay">
                      <span className="gallery-card-category">
                        {item.category?.name || item.category || "Gallery"}
                      </span>

                      <span className="gallery-card-open">
                        <ArrowUpRight size={21} />
                      </span>
                    </div>
                  </div>

                  <div className="gallery-card-info">
                    <div>
                      <h3>{item.title || "A Moment With Us"}</h3>
                      {item.description && (
                        <p>{item.description}</p>
                      )}
                    </div>
                    <span className="gallery-card-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </motion.div>
        )}

        {/* EMPTY */}
        {!loading && !error && filteredGallery.length === 0 && (
          <div className="gallery-empty">
            <ImageIcon size={42} strokeWidth={1.2} />
            <h3>No images found</h3>
            <p>
              Gallery images will appear here once they are added through
              the admin panel.
            </p>
          </div>
        )}
      </section>

      {/* CTA */}
      <section className="gallery-cta">
        <div className="ra-container gallery-cta-inner">
          <div>
            <span>LET'S CREATE SOMETHING TOGETHER</span>
            <h2>
              Have a project in mind?
              <br />
              <em>Let's make it happen.</em>
            </h2>
          </div>

          <a href="/contact" className="gallery-cta-button">
            Get In Touch <ArrowUpRight size={19} />
          </a>
        </div>
      </section>

      {/* LIGHTBOX */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="gallery-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeImage}
          >
            <button
              type="button"
              className="gallery-lightbox-close"
              onClick={closeImage}
              aria-label="Close image preview"
            >
              <X size={25} />
            </button>

            <button
              type="button"
              className="gallery-lightbox-nav gallery-lightbox-prev"
              onClick={(event) => {
                event.stopPropagation();
                navigateImage(-1);
              }}
              aria-label="Previous image"
            >
              <ChevronLeft size={28} />
            </button>

            <motion.div
              className="gallery-lightbox-content"
              initial={{ opacity: 0, scale: 0.94, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(event) => event.stopPropagation()}
            >
              <img
                src={getGalleryImage(selectedImage)}
                alt={selectedImage.title || "Gallery preview"}
              />

              <div className="gallery-lightbox-caption">
                <div>
                  <span>
                    {selectedImage.category?.name ||
                      selectedImage.category ||
                      "RAJALAKSHMI AGENCY"}
                  </span>
                  <h3>{selectedImage.title || "Our Gallery"}</h3>
                  {selectedImage.description && (
                    <p>{selectedImage.description}</p>
                  )}
                </div>
              </div>
            </motion.div>

            <button
              type="button"
              className="gallery-lightbox-nav gallery-lightbox-next"
              onClick={(event) => {
                event.stopPropagation();
                navigateImage(1);
              }}
              aria-label="Next image"
            >
              <ChevronRight size={28} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Gallery;
