
import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  Boxes,
  Headset,
  Truck,
} from "lucide-react";
import { Link } from "react-router-dom";

import "./HeroSection.css";

import hero1 from "../../assets/hero1.png";
import hero2 from "../../assets/hero1.png";
import hero3 from "../../assets/hero1.png";

const slides = [
  {
    id: 1,
    eyebrow: "BAKERY & FOOD INGREDIENTS",
    title: "The Right Ingredients for",
    highlight: "Exceptional Baking.",
    description:
      "Premium quality bakery and food ingredients from trusted brands, for bakeries, confectioneries, cafés and food businesses.",
    primaryText: "Explore Products",
    primaryLink: "/products",
    secondaryText: "Our Brands",
    secondaryLink: "/brands",
    image: hero1,
    imageAlt: "Premium bakery ingredients and baking essentials",
    imagePosition: "center",
  },
  {
    id: 2,
    eyebrow: "TRUSTED BRAND PARTNERS",
    title: "Bringing Leading Brands",
    highlight: "Closer to You.",
    description:
      "Discover recognised brands and carefully selected products that help businesses maintain quality and consistency.",
    primaryText: "Explore Our Brands",
    primaryLink: "/brands",
    secondaryText: "Partner With Us",
    secondaryLink: "/contact",
    image: hero2,
    imageAlt: "Premium food brands and professional ingredients",
    imagePosition: "center",
  },
  {
    id: 3,
    eyebrow: "COMPLETE FOOD SOLUTIONS",
    title: "Everything Your Food",
    highlight: "Business Needs.",
    description:
      "From bakery essentials to frozen foods and food ingredients, discover products that support your business every day.",
    primaryText: "Explore Products",
    primaryLink: "/products",
    secondaryText: "Contact Us",
    secondaryLink: "/contact",
    image: hero3,
    imageAlt: "Complete food ingredients and product selection",
    imagePosition: "center",
  },
];

const strengths = [
  {
    icon: Award,
    title: "Trusted",
    subtitle: "Brands",
  },
  {
    icon: Boxes,
    title: "Wide",
    subtitle: "Product Range",
  },
  {
    icon: Truck,
    title: "Reliable",
    subtitle: "Supply",
  },
  {
    icon: Headset,
    title: "Expert",
    subtitle: "Support",
  },
];

const textVariants = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
  exit: {
    opacity: 0,
    y: -15,
    transition: {
      duration: 0.25,
    },
  },
};

const HeroSection = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const reduceMotion = useReducedMotion();

  const currentSlide = slides[activeSlide];

  const nextSlide = () => {
    setActiveSlide((current) => (current + 1) % slides.length);
  };

  const previousSlide = () => {
    setActiveSlide(
      (current) => (current - 1 + slides.length) % slides.length
    );
  };

  const goToSlide = (index) => {
    setActiveSlide(index);
  };

  useEffect(() => {
    if (isPaused || reduceMotion) return undefined;

    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 6500);

    return () => window.clearInterval(timer);
  }, [isPaused, reduceMotion]);

  return (
    <section
      className="ra-cinematic-hero"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-roledescription="carousel"
      aria-label="Rajalakshmi Agency highlights"
    >
      {/* BACKGROUND */}
      <div className="ra-hero-background" />

      {/* RIGHT IMAGE */}
      <AnimatePresence mode="sync">
        <motion.div
          key={currentSlide.id}
          className="ra-hero-image-layer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7 }}
        >
          <motion.img
            src={currentSlide.image}
            alt={currentSlide.imageAlt}
            className="ra-hero-image"
            style={{
              objectPosition: currentSlide.imagePosition,
            }}
            initial={
              reduceMotion
                ? false
                : { scale: 1.08 }
            }
            animate={{ scale: 1 }}
            transition={{
              duration: 7,
              ease: "linear",
            }}
          />
        </motion.div>
      </AnimatePresence>

      {/* IMAGE BLENDING */}
      <div className="ra-hero-overlay" />

      {/* MAIN CONTENT */}
      <div className="ra-hero-container">
        <div className="ra-hero-content">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide.id}
              className="ra-hero-copy"
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              {/* EYEBROW */}
              <motion.div
                className="ra-hero-eyebrow"
                variants={textVariants}
              >
                <span className="ra-hero-eyebrow-dot" />

                {currentSlide.eyebrow}

                <span className="ra-hero-eyebrow-line" />
              </motion.div>

              {/* HEADING */}
              <motion.h1 variants={textVariants}>
                {currentSlide.title}

                <span className="ra-hero-highlight">
                  {currentSlide.highlight}
                </span>
              </motion.h1>

              {/* ACCENT */}
              <motion.div
                className="ra-hero-underline"
                initial={{ width: 0 }}
                animate={{ width: "min(330px, 75%)" }}
                transition={{
                  duration: 0.8,
                  delay: 0.3,
                }}
              />

              {/* DESCRIPTION */}
              <motion.p
                className="ra-hero-description"
                variants={textVariants}
              >
                {currentSlide.description}
              </motion.p>

              {/* BUTTONS */}
              <motion.div
                className="ra-hero-actions"
                variants={textVariants}
              >
                <Link
                  to={currentSlide.primaryLink}
                  className="ra-hero-primary-btn"
                >
                  {currentSlide.primaryText}

                  <ArrowUpRight size={19} />
                </Link>

                <Link
                  to={currentSlide.secondaryLink}
                  className="ra-hero-secondary-btn"
                >
                  {currentSlide.secondaryText}
                </Link>
              </motion.div>

              {/* BUSINESS STRENGTHS */}
              <motion.div
                className="ra-hero-strengths"
                variants={textVariants}
              >
                {strengths.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <div
                      className="ra-hero-strength"
                      key={item.title}
                    >
                      <Icon
                        size={29}
                        strokeWidth={1.6}
                      />

                      <div>
                        <strong>{item.title}</strong>
                        <span>{item.subtitle}</span>
                      </div>

                      {index !== strengths.length - 1 && (
                        <span className="ra-hero-strength-divider" />
                      )}
                    </div>
                  );
                })}
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* SLIDE ARROWS */}
        <div className="ra-hero-navigation">
          <button
            type="button"
            className="ra-hero-arrow"
            onClick={previousSlide}
            aria-label="Previous slide"
          >
            <ArrowLeft size={20} />
          </button>

          <button
            type="button"
            className="ra-hero-arrow"
            onClick={nextSlide}
            aria-label="Next slide"
          >
            <ArrowRight size={20} />
          </button>
        </div>

        {/* SLIDE PAGINATION */}
        <div className="ra-hero-pagination">
          <div className="ra-hero-slide-count">
            <strong>
              {String(activeSlide + 1).padStart(2, "0")}
            </strong>

            <span>
              / {String(slides.length).padStart(2, "0")}
            </span>
          </div>

          <div className="ra-hero-progress">
            <span
              key={activeSlide}
              className={isPaused ? "is-paused" : ""}
            />
          </div>

          <div className="ra-hero-dots">
            {slides.map((slide, index) => (
              <button
                type="button"
                key={slide.id}
                onClick={() => goToSlide(index)}
                className={
                  activeSlide === index ? "active" : ""
                }
                aria-label={`Go to slide ${index + 1}`}
                aria-current={
                  activeSlide === index ? "true" : undefined
                }
              />
            ))}
          </div>
        </div>
      </div>

      {/* BOTTOM ACCENT */}
      <div className="ra-hero-bottom-wave">
        <svg
          viewBox="0 0 1440 90"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 48 C250 5 420 105 720 58 C1010 10 1190 0 1440 48 L1440 90 L0 90 Z"
            fill="#DCEEFF"
          />
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;
