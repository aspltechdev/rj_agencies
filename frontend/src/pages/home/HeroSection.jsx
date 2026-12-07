
// import { useEffect, useState } from "react";
// import {
//   AnimatePresence,
//   motion,
//   useReducedMotion,
// } from "framer-motion";
// import {
//   ArrowLeft,
//   ArrowRight,
//   ArrowUpRight,
//   Award,
//   Boxes,
//   Headset,
//   Truck,
// } from "lucide-react";
// import { Link } from "react-router-dom";

// import "./HeroSection.css";

// import hero1 from "../../assets/hero1.png";
// import hero2 from "../../assets/hero1.png";
// import hero3 from "../../assets/hero1.png";

// const slides = [
//   {
//     id: 1,
//     eyebrow: "BAKERY & FOOD INGREDIENTS",
//     title: "The Right Ingredients for",
//     highlight: "Exceptional Baking.",
//     description:
//       "Premium quality bakery and food ingredients from trusted brands, for bakeries, confectioneries, cafés and food businesses.",
//     primaryText: "Explore Products",
//     primaryLink: "/products",
//     secondaryText: "Our Brands",
//     secondaryLink: "/brands",
//     image: hero1,
//     imageAlt: "Premium bakery ingredients and baking essentials",
//     imagePosition: "center",
//   },
//   {
//     id: 2,
//     eyebrow: "TRUSTED BRAND PARTNERS",
//     title: "Bringing Leading Brands",
//     highlight: "Closer to You.",
//     description:
//       "Discover recognised brands and carefully selected products that help businesses maintain quality and consistency.",
//     primaryText: "Explore Our Brands",
//     primaryLink: "/brands",
//     secondaryText: "Partner With Us",
//     secondaryLink: "/contact",
//     image: hero2,
//     imageAlt: "Premium food brands and professional ingredients",
//     imagePosition: "center",
//   },
//   {
//     id: 3,
//     eyebrow: "COMPLETE FOOD SOLUTIONS",
//     title: "Everything Your Food",
//     highlight: "Business Needs.",
//     description:
//       "From bakery essentials to frozen foods and food ingredients, discover products that support your business every day.",
//     primaryText: "Explore Products",
//     primaryLink: "/products",
//     secondaryText: "Contact Us",
//     secondaryLink: "/contact",
//     image: hero3,
//     imageAlt: "Complete food ingredients and product selection",
//     imagePosition: "center",
//   },
// ];

// const strengths = [
//   {
//     icon: Award,
//     title: "Trusted",
//     subtitle: "Brands",
//   },
//   {
//     icon: Boxes,
//     title: "Wide",
//     subtitle: "Product Range",
//   },
//   {
//     icon: Truck,
//     title: "Reliable",
//     subtitle: "Supply",
//   },
//   {
//     icon: Headset,
//     title: "Expert",
//     subtitle: "Support",
//   },
// ];

// const textVariants = {
//   hidden: {
//     opacity: 0,
//     y: 25,
//   },
//   visible: {
//     opacity: 1,
//     y: 0,
//     transition: {
//       duration: 0.65,
//       ease: [0.22, 1, 0.36, 1],
//     },
//   },
//   exit: {
//     opacity: 0,
//     y: -15,
//     transition: {
//       duration: 0.25,
//     },
//   },
// };

// const HeroSection = () => {
//   const [activeSlide, setActiveSlide] = useState(0);
//   const [isPaused, setIsPaused] = useState(false);

//   const reduceMotion = useReducedMotion();

//   const currentSlide = slides[activeSlide];

//   const nextSlide = () => {
//     setActiveSlide((current) => (current + 1) % slides.length);
//   };

//   const previousSlide = () => {
//     setActiveSlide(
//       (current) => (current - 1 + slides.length) % slides.length
//     );
//   };

//   const goToSlide = (index) => {
//     setActiveSlide(index);
//   };

//   useEffect(() => {
//     if (isPaused || reduceMotion) return undefined;

//     const timer = window.setInterval(() => {
//       setActiveSlide((current) => (current + 1) % slides.length);
//     }, 6500);

//     return () => window.clearInterval(timer);
//   }, [isPaused, reduceMotion]);

//   return (
//     <section
//       className="ra-cinematic-hero"
//       onMouseEnter={() => setIsPaused(true)}
//       onMouseLeave={() => setIsPaused(false)}
//       aria-roledescription="carousel"
//       aria-label="Rajalakshmi Agency highlights"
//     >
//       {/* BACKGROUND */}
//       <div className="ra-hero-background" />

//       {/* RIGHT IMAGE */}
//       <AnimatePresence mode="sync">
//         <motion.div
//           key={currentSlide.id}
//           className="ra-hero-image-layer"
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           exit={{ opacity: 0 }}
//           transition={{ duration: 0.7 }}
//         >
//           <motion.img
//             src={currentSlide.image}
//             alt={currentSlide.imageAlt}
//             className="ra-hero-image"
//             style={{
//               objectPosition: currentSlide.imagePosition,
//             }}
//             initial={
//               reduceMotion
//                 ? false
//                 : { scale: 1.08 }
//             }
//             animate={{ scale: 1 }}
//             transition={{
//               duration: 7,
//               ease: "linear",
//             }}
//           />
//         </motion.div>
//       </AnimatePresence>

//       {/* IMAGE BLENDING */}
//       <div className="ra-hero-overlay" />

//       {/* MAIN CONTENT */}
//       <div className="ra-hero-container">
//         <div className="ra-hero-content">
//           <AnimatePresence mode="wait">
//             <motion.div
//               key={currentSlide.id}
//               className="ra-hero-copy"
//               initial="hidden"
//               animate="visible"
//               exit="exit"
//             >
//               {/* EYEBROW */}
//               <motion.div
//                 className="ra-hero-eyebrow"
//                 variants={textVariants}
//               >
//                 <span className="ra-hero-eyebrow-dot" />

//                 {currentSlide.eyebrow}

//                 <span className="ra-hero-eyebrow-line" />
//               </motion.div>

//               {/* HEADING */}
//               <motion.h1 variants={textVariants}>
//                 {currentSlide.title}

//                 <span className="ra-hero-highlight">
//                   {currentSlide.highlight}
//                 </span>
//               </motion.h1>

//               {/* ACCENT */}
//               <motion.div
//                 className="ra-hero-underline"
//                 initial={{ width: 0 }}
//                 animate={{ width: "min(330px, 75%)" }}
//                 transition={{
//                   duration: 0.8,
//                   delay: 0.3,
//                 }}
//               />

//               {/* DESCRIPTION */}
//               <motion.p
//                 className="ra-hero-description"
//                 variants={textVariants}
//               >
//                 {currentSlide.description}
//               </motion.p>

//               {/* BUTTONS */}
//               <motion.div
//                 className="ra-hero-actions"
//                 variants={textVariants}
//               >
//                 <Link
//                   to={currentSlide.primaryLink}
//                   className="ra-hero-primary-btn"
//                 >
//                   {currentSlide.primaryText}

//                   <ArrowUpRight size={19} />
//                 </Link>

//                 <Link
//                   to={currentSlide.secondaryLink}
//                   className="ra-hero-secondary-btn"
//                 >
//                   {currentSlide.secondaryText}
//                 </Link>
//               </motion.div>

//               {/* BUSINESS STRENGTHS */}
//               <motion.div
//                 className="ra-hero-strengths"
//                 variants={textVariants}
//               >
//                 {strengths.map((item, index) => {
//                   const Icon = item.icon;

//                   return (
//                     <div
//                       className="ra-hero-strength"
//                       key={item.title}
//                     >
//                       <Icon
//                         size={29}
//                         strokeWidth={1.6}
//                       />

//                       <div>
//                         <strong>{item.title}</strong>
//                         <span>{item.subtitle}</span>
//                       </div>

//                       {index !== strengths.length - 1 && (
//                         <span className="ra-hero-strength-divider" />
//                       )}
//                     </div>
//                   );
//                 })}
//               </motion.div>
//             </motion.div>
//           </AnimatePresence>
//         </div>

//         {/* SLIDE ARROWS */}
//         <div className="ra-hero-navigation">
//           <button
//             type="button"
//             className="ra-hero-arrow"
//             onClick={previousSlide}
//             aria-label="Previous slide"
//           >
//             <ArrowLeft size={20} />
//           </button>

//           <button
//             type="button"
//             className="ra-hero-arrow"
//             onClick={nextSlide}
//             aria-label="Next slide"
//           >
//             <ArrowRight size={20} />
//           </button>
//         </div>

//         {/* SLIDE PAGINATION */}
//         <div className="ra-hero-pagination">
//           <div className="ra-hero-slide-count">
//             <strong>
//               {String(activeSlide + 1).padStart(2, "0")}
//             </strong>

//             <span>
//               / {String(slides.length).padStart(2, "0")}
//             </span>
//           </div>

//           <div className="ra-hero-progress">
//             <span
//               key={activeSlide}
//               className={isPaused ? "is-paused" : ""}
//             />
//           </div>

//           <div className="ra-hero-dots">
//             {slides.map((slide, index) => (
//               <button
//                 type="button"
//                 key={slide.id}
//                 onClick={() => goToSlide(index)}
//                 className={
//                   activeSlide === index ? "active" : ""
//                 }
//                 aria-label={`Go to slide ${index + 1}`}
//                 aria-current={
//                   activeSlide === index ? "true" : undefined
//                 }
//               />
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* BOTTOM ACCENT */}
//       <div className="ra-hero-bottom-wave">
//         <svg
//           viewBox="0 0 1440 90"
//           preserveAspectRatio="none"
//           aria-hidden="true"
//         >
//           <path
//             d="M0 48 C250 5 420 105 720 58 C1010 10 1190 0 1440 48 L1440 90 L0 90 Z"
//             fill="#DCEEFF"
//           />
//         </svg>
//       </div>
//     </section>
//   );
// };

// export default HeroSection;


// import { useEffect, useState } from "react";
// import {
//   AnimatePresence,
//   motion,
//   useReducedMotion,
// } from "framer-motion";
// import {
//   ArrowLeft,
//   ArrowRight,
//   ArrowUpRight,
//   Award,
//   Boxes,
//   Headset,
//   Truck,
// } from "lucide-react";
// import { Link } from "react-router-dom";

// import "./HeroSection.css";

// import hero1 from "../../assets/h1.png";
// import hero2 from "../../assets/h2.png";
// import hero3 from "../../assets/h3.png";

// const slides = [
//   {
//     id: 1,
//     eyebrow: "YOUR TRUSTED FOOD DISTRIBUTION PARTNER",
//     title: "Quality Ingredients.",
//     highlight: "Better Possibilities.",
//     description:
//       "Connecting bakeries, cafés, food businesses and retailers with quality ingredients and trusted brands.",
//     primaryText: "Explore Products",
//     primaryLink: "/products",
//     secondaryText: "Discover Our Brands",
//     secondaryLink: "/brands",
//     image: hero1,
//     imageAlt: "Premium bakery ingredients and food products",
//     imagePosition: "center",
//     number: "01",
//   },
//   {
//     id: 2,
//     eyebrow: "PARTNERSHIPS BUILT ON TRUST",
//     title: "Bringing Trusted Brands",
//     highlight: "Closer to You.",
//     description:
//       "We partner with recognised brands to make quality products accessible to businesses and customers.",
//     primaryText: "Explore Our Brands",
//     primaryLink: "/brands",
//     secondaryText: "Partner With Us",
//     secondaryLink: "/contact",
//     image: hero2,
//     imageAlt: "Trusted food and consumer product brands",
//     imagePosition: "center",
//     number: "02",
//   },
//   {
//     id: 3,
//     eyebrow: "COMPLETE FOOD SOLUTIONS",
//     title: "Supporting Businesses.",
//     highlight: "Every Step Forward.",
//     description:
//       "From bakery essentials to frozen foods and ingredients, find products that support your everyday business needs.",
//     primaryText: "View Our Products",
//     primaryLink: "/products",
//     secondaryText: "Contact Our Team",
//     secondaryLink: "/contact",
//     image: hero3,
//     imageAlt: "Food ingredients and professional product selection",
//     imagePosition: "center",
//     number: "03",
//   },
// ];

// const strengths = [
//   {
//     icon: Award,
//     title: "Trusted Brands",
//     subtitle: "Quality partnerships",
//   },
//   {
//     icon: Boxes,
//     title: "Product Range",
//     subtitle: "Multiple categories",
//   },
//   {
//     icon: Truck,
//     title: "Reliable Supply",
//     subtitle: "Business focused",
//   },
//   {
//     icon: Headset,
//     title: "Customer Support",
//     subtitle: "Here to help",
//   },
// ];

// const textVariants = {
//   hidden: {
//     opacity: 0,
//     y: 18,
//   },
//   visible: {
//     opacity: 1,
//     y: 0,
//     transition: {
//       duration: 0.55,
//       ease: [0.22, 1, 0.36, 1],
//     },
//   },
//   exit: {
//     opacity: 0,
//     y: -10,
//     transition: {
//       duration: 0.2,
//     },
//   },
// };

// const HeroSection = () => {
//   const [activeSlide, setActiveSlide] = useState(0);
//   const [isPaused, setIsPaused] = useState(false);
//   const reduceMotion = useReducedMotion();

//   const currentSlide = slides[activeSlide];

//   const nextSlide = () => {
//     setActiveSlide((current) => (current + 1) % slides.length);
//   };

//   const previousSlide = () => {
//     setActiveSlide(
//       (current) => (current - 1 + slides.length) % slides.length
//     );
//   };

//   useEffect(() => {
//     if (isPaused || reduceMotion) return undefined;

//     const timer = window.setInterval(() => {
//       setActiveSlide((current) => (current + 1) % slides.length);
//     }, 7000);

//     return () => window.clearInterval(timer);
//   }, [isPaused, reduceMotion]);

//   return (
//     <section
//       className="ra-corporate-hero"
//       onMouseEnter={() => setIsPaused(true)}
//       onMouseLeave={() => setIsPaused(false)}
//       aria-roledescription="carousel"
//       aria-label="Rajalakshmi Agency highlights"
//     >
//       <div className="ra-corporate-hero-inner">
//         {/* LEFT CONTENT */}
//         <div className="ra-corporate-hero-copy">
//           <AnimatePresence mode="wait">
//             <motion.div
//               key={currentSlide.id}
//               className="ra-corporate-hero-text"
//               initial="hidden"
//               animate="visible"
//               exit="exit"
//             >
//               <motion.div
//                 className="ra-corporate-eyebrow"
//                 variants={textVariants}
//               >
//                 <span className="ra-corporate-eyebrow-line" />
//                 {currentSlide.eyebrow}
//               </motion.div>

//               <motion.h1 variants={textVariants}>
//                 {currentSlide.title}
//                 <span>{currentSlide.highlight}</span>
//               </motion.h1>

//               <motion.p
//                 className="ra-corporate-description"
//                 variants={textVariants}
//               >
//                 {currentSlide.description}
//               </motion.p>

//               <motion.div
//                 className="ra-corporate-actions"
//                 variants={textVariants}
//               >
//                 <Link
//                   to={currentSlide.primaryLink}
//                   className="ra-corporate-primary-btn"
//                 >
//                   {currentSlide.primaryText}
//                   <ArrowUpRight size={18} />
//                 </Link>

//                 <Link
//                   to={currentSlide.secondaryLink}
//                   className="ra-corporate-secondary-btn"
//                 >
//                   {currentSlide.secondaryText}
//                   <ArrowRight size={17} />
//                 </Link>
//               </motion.div>
//             </motion.div>
//           </AnimatePresence>

//           {/* SLIDE CONTROLS */}
//           <div className="ra-corporate-controls">
//             <div className="ra-corporate-slide-count">
//               <strong>{currentSlide.number}</strong>
//               <span>/ 03</span>
//             </div>

//             <div className="ra-corporate-progress">
//               {slides.map((slide, index) => (
//                 <button
//                   type="button"
//                   key={slide.id}
//                   onClick={() => setActiveSlide(index)}
//                   className={activeSlide === index ? "active" : ""}
//                   aria-label={`Go to slide ${index + 1}`}
//                   aria-current={activeSlide === index ? "true" : undefined}
//                 />
//               ))}
//             </div>

//             <div className="ra-corporate-arrows">
//               <button
//                 type="button"
//                 onClick={previousSlide}
//                 aria-label="Previous slide"
//               >
//                 <ArrowLeft size={18} />
//               </button>

//               <button
//                 type="button"
//                 onClick={nextSlide}
//                 aria-label="Next slide"
//               >
//                 <ArrowRight size={18} />
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* RIGHT IMAGE */}
//         <div className="ra-corporate-hero-media">
//           <AnimatePresence mode="sync">
//             <motion.div
//               key={currentSlide.id}
//               className="ra-corporate-image-wrap"
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               exit={{ opacity: 0 }}
//               transition={{ duration: 0.55 }}
//             >
//               <motion.img
//                 src={currentSlide.image}
//                 alt={currentSlide.imageAlt}
//                 className="ra-corporate-hero-image"
//                 style={{
//                   objectPosition: currentSlide.imagePosition,
//                 }}
//                 initial={
//                   reduceMotion ? false : { scale: 1.04 }
//                 }
//                 animate={{ scale: 1 }}
//                 transition={{
//                   duration: 5,
//                   ease: "linear",
//                 }}
//               />
//             </motion.div>
//           </AnimatePresence>

//           <div className="ra-corporate-image-caption">
//             <div>
//               <span>RAJALAKSHMI AGENCY</span>
//               <strong>Quality. Trust. Partnership.</strong>
//             </div>

//             <span className="ra-corporate-image-number">
//               {currentSlide.number}
//             </span>
//           </div>
//         </div>
//       </div>

//       {/* BUSINESS STRENGTHS */}
//       <div className="ra-corporate-strength-strip">
//         <div className="ra-corporate-strength-inner">
//           {strengths.map((item) => {
//             const Icon = item.icon;

//             return (
//               <div className="ra-corporate-strength" key={item.title}>
//                 <div className="ra-corporate-strength-icon">
//                   <Icon size={23} strokeWidth={1.7} />
//                 </div>

//                 <div>
//                   <strong>{item.title}</strong>
//                   <span>{item.subtitle}</span>
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default HeroSection;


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
  Leaf,
  Users,
  Package,
} from "lucide-react";
import { Link } from "react-router-dom";

import "./HeroSection.css";

import hero1 from "../../assets/h1.png";
import hero2 from "../../assets/h2.png";
import hero3 from "../../assets/h3.png";

const slides = [
  {
    id: 1,
    eyebrow: "YOUR TRUSTED DISTRIBUTION PARTNER",
    title: "Trusted Brands.",
    secondLine: "Everyday Value",
    highlight: "for Consumers.",
    description:
      "We bring a portfolio of quality products and trusted brands to homes and businesses across the region.",
    buttonText: "Explore Our Brands",
    buttonLink: "/brands",
    image: hero1,
    alt: "Rajalakshmi Agency consumer product portfolio",
    position: "center center",
  },
  {
    id: 2,
    eyebrow: "A PORTFOLIO THAT BRINGS MORE",
    title: "Quality Products.",
    secondLine: "Stronger Partnerships",
    highlight: "Better Together.",
    description:
      "Discover a diverse range of food, bakery and everyday consumer products from recognised brands.",
    buttonText: "Discover Products",
    buttonLink: "/products",
    image: hero2,
    alt: "Rajalakshmi Agency product and brand collection",
    position: "center center",
  },
  {
    id: 3,
    eyebrow: "CONNECTING BRANDS AND BUSINESSES",
    title: "Building Trust.",
    secondLine: "Creating Value",
    highlight: "Every Day.",
    description:
      "Committed to dependable distribution, strong relationships and products that meet everyday needs.",
    buttonText: "Know Our Company",
    buttonLink: "/about",
    image: hero3,
    alt: "Rajalakshmi Agency distribution and product portfolio",
    position: "center center",
  },
];

const strengths = [
  {
    icon: Leaf,
    title: "Diverse Portfolio",
    subtitle: "Quality products across categories",
  },
  {
    icon: Award,
    title: "Trusted Brands",
    subtitle: "Strong brand partnerships",
  },
  {
    icon: Truck,
    title: "Strong Distribution",
    subtitle: "Reliable reach and availability",
  },
  {
    icon: Users,
    title: "Consumer Focused",
    subtitle: "Quality, service and value",
  },
];

const textVariants = {
  hidden: {
    opacity: 0,
    y: 22,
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
    y: -12,
    transition: {
      duration: 0.2,
    },
  },
};

function HeroSection() {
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

  useEffect(() => {
    if (isPaused || reduceMotion) return undefined;

    const timer = window.setInterval(nextSlide, 7000);

    return () => window.clearInterval(timer);
  }, [isPaused, reduceMotion]);

  return (
    <section
      className="ra-home-hero"
      aria-label="Rajalakshmi Agency homepage highlights"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* FULL SCREEN HERO VISUAL */}
      <div className="ra-home-hero-stage">
        <AnimatePresence mode="sync">
          <motion.div
            className="ra-home-hero-background"
            key={currentSlide.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.img
              src={currentSlide.image}
              alt={currentSlide.alt}
              className="ra-home-hero-background-image"
              style={{ objectPosition: currentSlide.position }}
              initial={reduceMotion ? false : { scale: 1.04 }}
              animate={{ scale: 1 }}
              transition={{ duration: 7, ease: "linear" }}
            />
          </motion.div>
        </AnimatePresence>

        <div className="ra-home-hero-overlay" />

        {/* CONTENT */}
        <div className="ra-home-hero-container">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide.id}
              className="ra-home-hero-content"
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <motion.div
                className="ra-home-hero-eyebrow"
                variants={textVariants}
              >
                <span />
                {currentSlide.eyebrow}
              </motion.div>

              <motion.h1 variants={textVariants}>
                {currentSlide.title}
                <br />
                {currentSlide.secondLine}
                <span>{currentSlide.highlight}</span>
              </motion.h1>

              <motion.p
                className="ra-home-hero-description"
                variants={textVariants}
              >
                {currentSlide.description}
              </motion.p>

              <motion.div
                className="ra-home-hero-actions"
                variants={textVariants}
              >
                <Link
                  to={currentSlide.buttonLink}
                  className="ra-home-hero-button"
                >
                  {currentSlide.buttonText}
                  <ArrowRight size={19} />
                </Link>
              </motion.div>
            </motion.div>
          </AnimatePresence>

          {/* SLIDE CONTROLS */}
          <div className="ra-home-hero-controls">
            <div className="ra-home-hero-count">
              <strong>
                {String(activeSlide + 1).padStart(2, "0")}
              </strong>
              <span>/ {String(slides.length).padStart(2, "0")}</span>
            </div>

            <div className="ra-home-hero-dots">
              {slides.map((slide, index) => (
                <button
                  type="button"
                  key={slide.id}
                  className={activeSlide === index ? "active" : ""}
                  onClick={() => setActiveSlide(index)}
                  aria-label={`Show slide ${index + 1}`}
                  aria-current={activeSlide === index ? "true" : undefined}
                />
              ))}
            </div>

            <div className="ra-home-hero-arrows">
              <button
                type="button"
                onClick={previousSlide}
                aria-label="Previous slide"
              >
                <ArrowLeft size={18} />
              </button>

              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next slide"
              >
                <ArrowRight size={18} />
              </button>
            </div>
          </div>

          <div className="ra-home-hero-scroll">
            <span />
            <small>SCROLL TO EXPLORE</small>
          </div>
        </div>
      </div>

      {/* CORPORATE TRUST STRIP */}
      <div className="ra-home-strength-strip">
        <div className="ra-home-strength-inner">
          {strengths.map((item) => {
            const Icon = item.icon;

            return (
              <div className="ra-home-strength-item" key={item.title}>
                <div className="ra-home-strength-icon">
                  <Icon size={27} strokeWidth={1.7} />
                </div>

                <div className="ra-home-strength-copy">
                  <strong>{item.title}</strong>
                  <span>{item.subtitle}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
