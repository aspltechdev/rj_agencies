
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  X,
  ChevronLeft,
  ChevronRight,
  Package,
  Warehouse,
  Truck,
  Handshake,
  CalendarDays,
  Image as ImageIcon,
} from "lucide-react";
import { Link } from "react-router-dom";

import "./Gallery.css";

const galleryItems = [
  {
    id: 1,
    title: "Our Warehouse",
    category: "Warehouse",
    description: "Organised storage and distribution operations",
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1400&q=90",
    featured: true,
  },
  {
    id: 2,
    title: "Bakery Ingredients",
    category: "Products",
    description: "Essential ingredients for professional baking",
    image:
      "https://images.unsplash.com/photo-1608198093002-ad4e005484a0?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 3,
    title: "Fresh Bakery Products",
    category: "Products",
    description: "Quality products for bakeries and cafés",
    image:
      "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 4,
    title: "Confectionery Creations",
    category: "Products",
    description: "Desserts and confectionery inspiration",
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 5,
    title: "Distribution Network",
    category: "Distribution",
    description: "Supporting businesses with product distribution",
    image:
      "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 6,
    title: "Food Ingredients",
    category: "Products",
    description: "A selection of everyday food essentials",
    image:
      "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 7,
    title: "Business Partnerships",
    category: "Partnerships",
    description: "Building strong relationships with businesses",
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 8,
    title: "Business Highlights",
    category: "Events",
    description: "People, partnerships and business activities",
    image:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=900&q=85",
  },
];

const filters = [
  { label: "All", icon: ImageIcon },
  { label: "Products", icon: Package },
  { label: "Warehouse", icon: Warehouse },
  { label: "Distribution", icon: Truck },
  { label: "Partnerships", icon: Handshake },
  { label: "Events", icon: CalendarDays },
];

const stats = [
  { value: "01", label: "Quality Products", icon: Package },
  { value: "02", label: "Organised Storage", icon: Warehouse },
  { value: "03", label: "Distribution", icon: Truck },
  { value: "04", label: "Business Partnerships", icon: Handshake },
];

const Gallery = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedImage, setSelectedImage] = useState(null);

  const filteredItems =
    activeFilter === "All"
      ? galleryItems
      : galleryItems.filter(
          (item) => item.category === activeFilter
        );

  const openImage = (item) => {
    setSelectedImage(item);
  };

  const closeImage = () => {
    setSelectedImage(null);
  };

  const showNext = () => {
    if (!selectedImage) return;

    const currentIndex = filteredItems.findIndex(
      (item) => item.id === selectedImage.id
    );

    const nextIndex = (currentIndex + 1) % filteredItems.length;
    setSelectedImage(filteredItems[nextIndex]);
  };

  const showPrevious = () => {
    if (!selectedImage) return;

    const currentIndex = filteredItems.findIndex(
      (item) => item.id === selectedImage.id
    );

    const previousIndex =
      (currentIndex - 1 + filteredItems.length) %
      filteredItems.length;

    setSelectedImage(filteredItems[previousIndex]);
  };

  useEffect(() => {
    if (!selectedImage) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") closeImage();
      if (event.key === "ArrowRight") showNext();
      if (event.key === "ArrowLeft") showPrevious();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedImage, filteredItems]);

  return (
    <section className="ra-gallery-section">
      <div className="ra-gallery-glow ra-gallery-glow-left" />
      <div className="ra-gallery-glow ra-gallery-glow-right" />

      <div className="ra-gallery-container">

        {/* SECTION HEADER */}
        <motion.div
          className="ra-gallery-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
        >
          <div className="ra-gallery-eyebrow">
            <span />
            BUSINESS HIGHLIGHTS
            <span />
          </div>

          <h2>
            Our <span>Gallery</span>
          </h2>

          <p>
            A glimpse of our products, distribution operations
            and partnerships with food businesses.
          </p>
        </motion.div>

        {/* CATEGORY FILTERS */}
        <motion.div
          className="ra-gallery-filters"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          role="group"
          aria-label="Filter gallery images"
        >
          {filters.map((filter) => {
            const Icon = filter.icon;
            const isActive = activeFilter === filter.label;

            return (
              <button
                type="button"
                key={filter.label}
                className={`ra-gallery-filter ${
                  isActive ? "active" : ""
                }`}
                onClick={() => setActiveFilter(filter.label)}
                aria-pressed={isActive}
              >
                <Icon size={17} strokeWidth={1.8} />
                {filter.label}
              </button>
            );
          })}
        </motion.div>

        {/* GALLERY GRID */}
        <motion.div
          layout
          className={`ra-gallery-grid ${
            activeFilter !== "All" ? "is-filtered" : ""
          }`}
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.button
                layout
                type="button"
                className={`ra-gallery-card ${
                  activeFilter === "All" && item.featured
                    ? "ra-gallery-featured"
                    : ""
                }`}
                key={item.id}
                onClick={() => openImage(item)}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.035,
                  layout: { duration: 0.35 },
                }}
                aria-label={`View ${item.title}`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                />

                <span className="ra-gallery-card-overlay" />

                <span className="ra-gallery-card-content">
                  <span className="ra-gallery-card-category">
                    {item.category}
                  </span>

                  <strong>{item.title}</strong>

                  <span className="ra-gallery-card-description">
                    {item.description}
                  </span>
                </span>

                <span className="ra-gallery-card-arrow">
                  <ArrowUpRight size={20} />
                </span>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* BOTTOM HIGHLIGHTS */}
        <motion.div
          className="ra-gallery-bottom"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="ra-gallery-highlights">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div className="ra-gallery-highlight" key={stat.label}>
                  <div className="ra-gallery-highlight-icon">
                    <Icon size={25} strokeWidth={1.7} />
                  </div>

                  <div>
                    <strong>{stat.value}</strong>
                    <span>{stat.label}</span>
                  </div>
                </div>
              );
            })}
          </div>

          <Link to="/gallery" className="ra-gallery-view-all">
            View Full Gallery
            <ArrowRight size={19} />
          </Link>
        </motion.div>
      </div>

      {/* IMAGE LIGHTBOX */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="ra-gallery-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeImage}
            role="dialog"
            aria-modal="true"
            aria-label="Gallery image preview"
          >
            <button
              type="button"
              className="ra-gallery-lightbox-close"
              onClick={closeImage}
              aria-label="Close image preview"
            >
              <X size={25} />
            </button>

            <button
              type="button"
              className="ra-gallery-lightbox-arrow previous"
              onClick={(event) => {
                event.stopPropagation();
                showPrevious();
              }}
              aria-label="Previous image"
            >
              <ChevronLeft size={27} />
            </button>

            <motion.div
              className="ra-gallery-lightbox-content"
              initial={{ opacity: 0, scale: 0.94, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(event) => event.stopPropagation()}
            >
              <img
                src={selectedImage.image}
                alt={selectedImage.title}
              />

              <div className="ra-gallery-lightbox-caption">
                <span>{selectedImage.category}</span>
                <h3>{selectedImage.title}</h3>
                <p>{selectedImage.description}</p>
              </div>
            </motion.div>

            <button
              type="button"
              className="ra-gallery-lightbox-arrow next"
              onClick={(event) => {
                event.stopPropagation();
                showNext();
              }}
              aria-label="Next image"
            >
              <ChevronRight size={27} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Gallery;
