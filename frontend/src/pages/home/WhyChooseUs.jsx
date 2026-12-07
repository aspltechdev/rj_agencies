
// import React from "react";
// import { motion } from "framer-motion";
// import {
//   ArrowRight,
//   BadgeCheck,
//   Boxes,
//   Truck,
//   ChefHat,
//   Tag,
//   Handshake,
// } from "lucide-react";
// import { Link } from "react-router-dom";
// import "./WhyChooseUs.css";

// const benefits = [
//   {
//     icon: BadgeCheck,
//     title: "Genuine & Trusted Brands",
//     description:
//       "Partnering with recognised brands to bring quality products to your business.",
//   },
//   {
//     icon: Boxes,
//     title: "Wide Product Range",
//     description:
//       "A broad selection of bakery, confectionery, dairy and food ingredients.",
//   },
//   {
//     icon: Truck,
//     title: "Reliable Supply",
//     description:
//       "Dependable product availability and delivery support for your requirements.",
//   },
//   {
//     icon: ChefHat,
//     title: "Expert Guidance",
//     description:
//       "Product selection support and practical guidance for your business needs.",
//   },
//   {
//     icon: Tag,
//     title: "Competitive Pricing",
//     description:
//       "Quality products and value-focused solutions for your business.",
//   },
//   {
//     icon: Handshake,
//     title: "Long-Term Partnership",
//     description:
//       "Building lasting relationships through consistent service and support.",
//   },
// ];

// function WhyChooseUs() {
//   return (
//     <section className="why-section">
//       <div className="why-container">

//         {/* Image composition */}
//         <motion.div
//           className="why-visual"
//           initial={{ opacity: 0, x: -45 }}
//           whileInView={{ opacity: 1, x: 0 }}
//           viewport={{ once: true, amount: 0.2 }}
//           transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
//         >
//           <div className="why-visual-main">
//             <img
//               src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=1000&q=85"
//               alt="Freshly prepared bakery cake"
//               loading="lazy"
//             />
//           </div>

//           <div className="why-visual-accent why-accent-top">
//             <img
//               src="https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&q=85"
//               alt="Premium baking flour"
//               loading="lazy"
//             />
//           </div>

//           <div className="why-visual-accent why-accent-bottom">
//             <img
//               src="https://images.unsplash.com/photo-1511381939415-e44015466834?w=600&q=85"
//               alt="Chocolate ingredients"
//               loading="lazy"
//             />
//           </div>

//           <div className="why-trust-badge">
//             <div className="why-trust-icon">
//               <BadgeCheck size={39} strokeWidth={1.7} />
//             </div>

//             <div>
//               <strong>Your Trusted Ingredient Partner</strong>
//               <span>For Bakery & Food Businesses</span>
//             </div>
//           </div>
//         </motion.div>

//         {/* Content */}
//         <div className="why-content">
//           <motion.div
//             className="why-heading"
//             initial={{ opacity: 0, y: 25 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.65 }}
//           >
//             <span className="why-eyebrow">
//               <span />
//               WHY CHOOSE US
//             </span>

//             <h2>
//               Why Choose
//               <br />
//               <span>Rajalakshmi Agency?</span>
//             </h2>

//             <p>
//               More than a supplier — we are your growth partner,
//               bringing quality products, trusted brands and dedicated
//               support for your business.
//             </p>
//           </motion.div>

//           {/* Benefit cards */}
//           <div className="why-benefits-grid">
//             {benefits.map((benefit, index) => {
//               const Icon = benefit.icon;

//               return (
//                 <motion.article
//                   className="why-benefit-card"
//                   key={benefit.title}
//                   initial={{ opacity: 0, y: 25 }}
//                   whileInView={{ opacity: 1, y: 0 }}
//                   viewport={{ once: true, amount: 0.15 }}
//                   transition={{
//                     duration: 0.55,
//                     delay: index * 0.08,
//                   }}
//                 >
//                   <div className="why-benefit-top">
//                     <span className="why-benefit-icon">
//                       <Icon size={30} strokeWidth={1.7} />
//                     </span>

//                     <h3>{benefit.title}</h3>
//                   </div>

//                   <span className="why-benefit-line" />

//                   <p>{benefit.description}</p>
//                 </motion.article>
//               );
//             })}
//           </div>

//           {/* CTA */}
//           <motion.div
//             className="why-cta-row"
//             initial={{ opacity: 0, y: 15 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.5 }}
//           >
//             <span className="why-cta-line" />

//             <Link to="/contact" className="why-cta-button">
//               Get in Touch Today
//               <ArrowRight size={18} />
//             </Link>

//             <span className="why-cta-line" />
//           </motion.div>
//         </div>

//       </div>
//     </section>
//   );
// }

// export default WhyChooseUs;



import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  Boxes,
  Truck,
  Handshake,
} from "lucide-react";
import { Link } from "react-router-dom";
import why from "../../assets/why.png";

import "./WhyChooseUs.css";

const benefits = [
  {
    icon: BadgeCheck,
    title: "Trusted Brands",
    description: "Leading and globally recognised products",
  },
  {
    icon: Truck,
    title: "Reliable & Timely Supply",
    description: "Consistent availability when you need it",
  },
  {
    icon: Boxes,
    title: "Wide Product Range",
    description: "One-stop solutions for bakery, food and dessert needs",
  },
  {
    icon: Handshake,
    title: "Customer-Centric Support",
    description: "A responsive team committed to your business",
  },
];

function WhyChooseUs() {
  const reduceMotion = useReducedMotion();

  const fadeUp = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduceMotion ? 0 : 0.65,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <section className="why-section">
      <div className="why-background-orb why-orb-one" />
      <div className="why-background-orb why-orb-two" />

      <div className="why-container">

        {/* LEFT: LARGE BAKERY IMAGE */}
        <motion.div
          className="why-visual"
          initial={
            reduceMotion ? false : { opacity: 0, x: -45 }
          }
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="why-image-frame">
            <img
              src={why}
              alt="Professional baker preparing fresh bakery products"
              loading="lazy"
            />
            <div className="why-image-overlay" />
          </div>

          {/* BLUE CURVED ACCENT */}
          <div className="why-visual-blue-curve" />

          {/* TRUST BADGE */}
          <motion.div
            className="why-trust-badge"
            initial={reduceMotion ? false : { opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.35, duration: 0.65 }}
          >
            <div className="why-trust-icon">
              <BadgeCheck size={39} strokeWidth={1.6} />
            </div>

            <div className="why-trust-copy">
              <span>A Trusted Partner</span>
              <strong>for Food Businesses</strong>
            </div>
          </motion.div>

          <div className="why-visual-corner" />
        </motion.div>

        {/* RIGHT: CONTENT */}
        <div className="why-content">

          <motion.div
            className="why-heading"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <div className="why-eyebrow">
              <span />
              WHY CHOOSE US
              <span />
            </div>

            <h2>
              More Than a Supplier,
              <span>A Growth Partner.</span>
            </h2>

            <p>
              We go beyond supply, delivering quality products,
              reliable service and the support your business
              needs to grow.
            </p>
          </motion.div>

          {/* FOUR BENEFIT CARDS */}
          <div className="why-benefits-grid">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;

              return (
                <motion.article
                  className="why-benefit-card"
                  key={benefit.title}
                  initial={
                    reduceMotion ? false : { opacity: 0, y: 22 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.55,
                    delay: reduceMotion ? 0 : index * 0.09,
                  }}
                >
                  <div className="why-benefit-icon">
                    <Icon size={36} strokeWidth={1.65} />
                  </div>

                  <span className="why-benefit-divider" />

                  <div className="why-benefit-copy">
                    <h3>{benefit.title}</h3>
                    <p>{benefit.description}</p>
                  </div>
                </motion.article>
              );
            })}
          </div>

          {/* CTA */}
          <motion.div
            className="why-cta-row"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <Link to="/contact" className="why-cta-button">
              Partner With Us Today

              <span>
                <ArrowRight size={20} />
              </span>
            </Link>
          </motion.div>
        </div>
      </div>

      {/* BOTTOM DECORATIVE WAVES */}
      <div className="why-bottom-waves" aria-hidden="true">
        <svg
          viewBox="0 0 1440 150"
          preserveAspectRatio="none"
        >
          <path
            d="M0 90 C230 10 420 150 680 90 C960 25 1130 35 1440 5 L1440 150 L0 150Z"
            fill="rgba(105,184,245,0.13)"
          />
          <path
            d="M0 115 C260 45 470 160 750 110 C1040 55 1210 65 1440 35 L1440 150 L0 150Z"
            fill="rgba(50,153,237,0.14)"
          />
        </svg>
      </div>
    </section>
  );
}

export default WhyChooseUs;
