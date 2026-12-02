
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  BadgeCheck,
  Tag,
  Layers3,
  Truck,
  Headset,
  Croissant,
  CakeSlice,
  Utensils,
  Snowflake,
  Milk,
  Package,
} from "lucide-react";
import { Link } from "react-router-dom";
import "./FeaturedProducts.css";

const collections = [
  {
    name: "Bakery Ingredients",
    slug: "bakery-ingredients",
    image:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=900&q=85",
    icon: Croissant,
  },
  {
    name: "Confectionery Ingredients",
    slug: "confectionery-ingredients",
    image:
      "https://images.unsplash.com/photo-1511381939415-e44015466834?w=900&q=85",
    icon: CakeSlice,
  },
  {
    name: "Food Ingredients",
    slug: "food-ingredients",
    image:
      "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=900&q=85",
    icon: Utensils,
  },
  {
    name: "Frozen Foods",
    slug: "frozen-foods",
    image:
      "https://images.unsplash.com/photo- frozen-placeholder",
    icon: Snowflake,
  },
  {
    name: "Dairy Products",
    slug: "dairy-products",
    image:
      "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=900&q=85",
    icon: Milk,
  },
  {
    name: "Packaging Solutions",
    slug: "packaging-solutions",
    image:
      "https://images.unsplash.com/photo-1607166452427-7e4477079cb9?w=900&q=85",
    icon: Package,
  },
];

const benefits = [
  { label: "Premium Quality", icon: BadgeCheck },
  { label: "Trusted Brands", icon: Tag },
  { label: "Wide Product Range", icon: Layers3 },
  { label: "Reliable Supply", icon: Truck },
  { label: "Expert Support", icon: Headset },
];

function FeaturedCollection() {
  const [paused, setPaused] = useState(false);
  const [reverse, setReverse] = useState(false);

  const repeatedCollections = [...collections, ...collections];

  return (
    <section className="fc-section">
      <div className="fc-container">

        {/* Section heading */}
        <motion.div
          className="fc-header"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
        >
          <div className="fc-heading">
            <span className="fc-eyebrow">
              <span className="fc-eyebrow-line" />
              FEATURED COLLECTION
            </span>

            <h2>
              Our Featured <span>Collection.</span>
            </h2>
          </div>

          <p className="fc-description">
            A curated selection of our most popular and high-demand
            product categories for your business.
          </p>

          <Link to="/products" className="fc-explore-btn">
            Explore All Products
            <ArrowRight size={18} />
          </Link>
        </motion.div>

        {/* Marquee */}
        <div
          className={`fc-marquee ${paused ? "fc-paused" : ""}`}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setPaused(false);
            }
          }}
        >
          <div
            className={`fc-track ${reverse ? "fc-reverse" : ""}`}
          >
            {repeatedCollections.map((item, index) => {
              const Icon = item.icon;

              return (
                <Link
                  to={`/products?category=${encodeURIComponent(item.slug)}`}
                  className="fc-card"
                  key={`${item.slug}-${index}`}
                  aria-label={`Explore ${item.name}`}
                  tabIndex={index < collections.length ? 0 : -1}
                >
                  <div className="fc-card-image">
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                    />

                    <span className="fc-card-number">
                      {String((index % collections.length) + 1).padStart(2, "0")}
                    </span>

                    <span className="fc-card-image-arrow">
                      <ArrowUpRight size={20} />
                    </span>
                  </div>

                  <div className="fc-card-bottom">
                    <span className="fc-card-icon">
                      <Icon size={29} strokeWidth={1.7} />
                    </span>

                    <h3>{item.name}</h3>

                    <span className="fc-card-link-icon">
                      <ArrowRight size={18} />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Marquee controls */}
        <div className="fc-controls">
          <span className="fc-controls-line" />

          <div className="fc-control-buttons">
            <button
              type="button"
              aria-label="Reverse collection direction"
              onClick={() => setReverse((value) => !value)}
            >
              <ArrowLeft size={19} />
            </button>

            <button
              type="button"
              aria-label={paused ? "Resume collection movement" : "Pause collection movement"}
              onClick={() => setPaused((value) => !value)}
            >
              {paused ? "PLAY" : "PAUSE"}
            </button>

            <button
              type="button"
              aria-label="Change collection direction"
              onClick={() => setReverse((value) => !value)}
            >
              <ArrowRight size={19} />
            </button>
          </div>

          <span className="fc-controls-line" />
        </div>

        {/* Trust benefits */}
        <motion.div
          className="fc-benefits"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;

            return (
              <div className="fc-benefit" key={benefit.label}>
                <Icon size={27} strokeWidth={1.7} />
                <span>{benefit.label}</span>
              </div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}

export default FeaturedCollection;
