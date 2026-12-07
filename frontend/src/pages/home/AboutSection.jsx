
// import { motion } from "framer-motion";
// import {
//   Award,
//   Boxes,
//   Truck,
//   Headset,
//   ArrowRight,
// } from "lucide-react";
// import { Link } from "react-router-dom";
// import "./AboutSection.css";

// const strengths = [
//   {
//     icon: Award,
//     title: "Quality",
//     subtitle: "Products",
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
//     title: "Dedicated",
//     subtitle: "Support",
//   },
// ];

// const stats = [
//   { value: "500+", label: "Happy Businesses" },
//   { value: "1,000+", label: "Products" },
//   { value: "50+", label: "Trusted Brands" },
//   { value: "10+", label: "Years of Service" },
// ];

// const AboutSection = () => {
//   return (
//     <section className="ra-about">
//       <div className="ra-about-container">

//         {/* LEFT IMAGE */}
//         <motion.div
//           className="ra-about-visual"
//           initial={{ opacity: 0, x: -45 }}
//           whileInView={{ opacity: 1, x: 0 }}
//           viewport={{ once: true, amount: 0.2 }}
//           transition={{ duration: 0.8 }}
//         >
//           <div className="ra-about-image-frame">
//             <img
//               src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1200&q=90"
//               alt="Fresh bakery ingredients and baking preparation"
//               loading="lazy"
//             />
//           </div>

//           <div className="ra-about-image-accent" />

//           <div className="ra-about-image-label">
//             <span className="ra-about-label-line" />
//             <span>QUALITY IN EVERY INGREDIENT</span>
//           </div>
//         </motion.div>

//         {/* RIGHT CONTENT */}
//         <motion.div
//           className="ra-about-content"
//           initial={{ opacity: 0, x: 40 }}
//           whileInView={{ opacity: 1, x: 0 }}
//           viewport={{ once: true, amount: 0.2 }}
//           transition={{ duration: 0.8 }}
//         >
//           <div className="ra-about-eyebrow">
//             <span />
//             ABOUT US
//           </div>

//           <h2>
//             Rajalakshmi Agency
//             <span>
//               Your Trusted Partner for Bakery & Food Ingredients
//             </span>
//           </h2>

//           <p className="ra-about-description">
//             Rajalakshmi Agency is a supplier of bakery and food
//             ingredients, serving bakeries, confectioneries, cafés,
//             hotels and food businesses with quality products,
//             trusted brands and reliable supply.
//           </p>

//           {/* BUSINESS STRENGTHS */}
//           <div className="ra-about-strengths">
//             {strengths.map((item, index) => {
//               const Icon = item.icon;

//               return (
//                 <motion.div
//                   className="ra-about-strength"
//                   key={item.title}
//                   initial={{ opacity: 0, y: 20 }}
//                   whileInView={{ opacity: 1, y: 0 }}
//                   viewport={{ once: true }}
//                   transition={{
//                     duration: 0.5,
//                     delay: index * 0.1,
//                   }}
//                 >
//                   <Icon size={32} strokeWidth={1.6} />

//                   <div>
//                     <strong>{item.title}</strong>
//                     <span>{item.subtitle}</span>
//                   </div>
//                 </motion.div>
//               );
//             })}
//           </div>

//           <Link to="/about" className="ra-about-button">
//             Know More About Us
//             <ArrowRight size={18} />
//           </Link>
//         </motion.div>
//       </div>

//       {/* STATISTICS */}
//       <motion.div
//         className="ra-about-stats"
//         initial={{ opacity: 0, y: 25 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         viewport={{ once: true }}
//         transition={{ duration: 0.7 }}
//       >
//         {stats.map((stat, index) => (
//           <div className="ra-about-stat" key={stat.label}>
//             <strong>{stat.value}</strong>
//             <span>{stat.label}</span>
//           </div>
//         ))}
//       </motion.div>
//     </section>
//   );
// };

// export default AboutSection;



import { motion, useReducedMotion } from "framer-motion";
import {
  Award,
  UsersRound,
  Truck,
  Handshake,
  ArrowRight,
  Warehouse,
} from "lucide-react";
import { Link } from "react-router-dom";

import "./AboutSection.css";

const strengths = [
  {
    icon: Award,
    title: "Quality Brands",
    subtitle: "A curated range of trusted products",
  },
  {
    icon: UsersRound,
    title: "Business Focused",
    subtitle: "Solutions for bakeries and retailers",
  },
  {
    icon: Truck,
    title: "Reliable Supply",
    subtitle: "Timely and efficient distribution",
  },
  {
    icon: Handshake,
    title: "Long-Term Partnerships",
    subtitle: "Built on trust and mutual growth",
  },
];

const AboutSection = () => {
  const reduceMotion = useReducedMotion();

  const revealLeft = {
    hidden: { opacity: 0, x: reduceMotion ? 0 : -35 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const revealRight = {
    hidden: { opacity: 0, x: reduceMotion ? 0 : 35 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section className="ra-about">
      <div className="ra-about-container">

        {/* LEFT VISUAL COMPOSITION */}
        <motion.div
          className="ra-about-visual"
          variants={revealLeft}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="ra-about-main-image">
            <img
              src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=90"
              alt="Warehouse and distribution operations"
              loading="lazy"
            />
            <div className="ra-about-image-shade" />
          </div>

          {/* FLOATING BAKERY IMAGE */}
          <motion.div
            className="ra-about-floating-image ra-about-bakery-image"
            initial={reduceMotion ? false : { opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.7 }}
          >
            <img
              src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=85"
              alt="Fresh bakery products"
              loading="lazy"
            />
          </motion.div>

          {/* FLOATING INGREDIENT IMAGE */}
          <motion.div
            className="ra-about-floating-image ra-about-ingredient-image"
            initial={reduceMotion ? false : { opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.45, duration: 0.7 }}
          >
            <img
              src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=85"
              alt="Bakery ingredients and fresh bread"
              loading="lazy"
            />
          </motion.div>

          {/* DISTRIBUTION LABEL */}
          <div className="ra-about-image-badge">
            <div className="ra-about-badge-icon">
              <Warehouse size={34} strokeWidth={1.5} />
            </div>

            <div>
              <span>Your Reliable</span>
              <strong>Food Distribution Partner</strong>
            </div>
          </div>

          <div className="ra-about-visual-decoration" />
        </motion.div>

        {/* RIGHT CONTENT */}
        <motion.div
          className="ra-about-content"
          variants={revealRight}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="ra-about-eyebrow">
            <span />
            ABOUT US
            <span />
          </div>

          <h2 className="ra-about-title">
            Rajalakshmi Agency
            <span>A Trusted Distribution Partner.</span>
          </h2>

          <p className="ra-about-description">
            Rajalakshmi Agency is a supplier of bakery and food
            ingredients, serving bakeries, confectioneries, cafés,
            hotels and food businesses with quality products,
            trusted brands and reliable supply.
          </p>

          {/* BUSINESS STRENGTHS */}
          <div className="ra-about-strengths">
            {strengths.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  className="ra-about-strength"
                  key={item.title}
                  initial={
                    reduceMotion ? false : { opacity: 0, y: 18 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: reduceMotion ? 0 : index * 0.09,
                  }}
                >
                  <div className="ra-about-strength-icon">
                    <Icon size={29} strokeWidth={1.65} />
                  </div>

                  <div className="ra-about-strength-copy">
                    <strong>{item.title}</strong>
                    <span>{item.subtitle}</span>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* CTA */}
          <Link to="/about" className="ra-about-button">
            Know More About Us
            <span className="ra-about-button-icon">
              <ArrowRight size={19} />
            </span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
