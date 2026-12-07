
// import { Link } from "react-router-dom";
// import { motion } from "framer-motion";
// import {
//   ArrowUpRight,
//   ShieldCheck,
//   PackageCheck,
//   Truck,
//   Headset,
//   Target,
//   Eye,
//   Award,
//   Handshake,
//   CheckCircle2,
//   Building2,
//   Globe2,
//   Boxes,
//   Users,
// } from "lucide-react";

// import "./About.css";

// const fadeUp = {
//   hidden: { opacity: 0, y: 35 },
//   visible: {
//     opacity: 1,
//     y: 0,
//     transition: { duration: 0.7, ease: "easeOut" },
//   },
// };

// const benefits = [
//   {
//     icon: ShieldCheck,
//     title: "Trusted Brand Partnerships",
//     description:
//       "We work with established brands to bring dependable product solutions to our customers.",
//   },
//   {
//     icon: PackageCheck,
//     title: "Quality Product Range",
//     description:
//       "A carefully selected range of bakery, confectionery, dairy and food ingredients.",
//   },
//   {
//     icon: Truck,
//     title: "Reliable Supply",
//     description:
//       "We focus on consistent product availability and dependable business support.",
//   },
//   {
//     icon: Headset,
//     title: "Customer Support",
//     description:
//       "Our team helps customers identify suitable products for their business requirements.",
//   },
// ];

// const values = [
//   {
//     icon: Award,
//     title: "Quality",
//     description:
//       "We believe quality ingredients make a meaningful difference to every product.",
//   },
//   {
//     icon: Handshake,
//     title: "Trust",
//     description:
//       "We value long-term relationships built through transparency and reliability.",
//   },
//   {
//     icon: Users,
//     title: "Customer Focus",
//     description:
//       "Understanding customer requirements is central to the way we work.",
//   },
//   {
//     icon: Globe2,
//     title: "Excellence",
//     description:
//       "We continuously strive to improve our products, services and business relationships.",
//   },
// ];

// const expertise = [
//   "Bakery Ingredients",
//   "Confectionery Ingredients",
//   "Food Ingredients",
//   "Dairy Products",
//   "Frozen Foods",
//   "Packaging Solutions",
// ];

// const AboutPage = () => {
//   return (
//     <main className="rap-about-page">

//       {/* HERO SECTION */}
//       <section className="rap-about-hero">
//         <div className="ra-container">
//           <div className="rap-about-hero-grid">

//             <motion.div
//               className="rap-about-hero-content"
//               initial="hidden"
//               animate="visible"
//               variants={fadeUp}
//             >
//               <div className="rap-about-eyebrow">
//                 <span />
//                 ABOUT RAJALAKSHMI AGENCY
//               </div>

//               <h1>
//                 Your Trusted Partner in
//                 <span> Quality Ingredients.</span>
//               </h1>

//               <p>
//                 Connecting businesses with trusted brands and quality
//                 bakery, confectionery, dairy and food ingredients.
//                 We help businesses find the right products for their needs.
//               </p>

//               <div className="rap-about-hero-actions">
//                 <Link to="/products" className="rap-about-primary-btn">
//                   Explore Products
//                   <ArrowUpRight size={18} />
//                 </Link>

//                 <Link to="/contact" className="rap-about-secondary-btn">
//                   Talk to Our Team
//                 </Link>
//               </div>

//               <div className="rap-about-hero-trust">
//                 <ShieldCheck size={19} />
//                 <span>Quality • Trust • Excellence</span>
//               </div>
//             </motion.div>

//             <motion.div
//               className="rap-about-hero-image"
//               initial={{ opacity: 0, scale: 0.94 }}
//               animate={{ opacity: 1, scale: 1 }}
//               transition={{ duration: 0.9 }}
//             >
//               <img
//                 src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=1100&q=85"
//                 alt="Fresh bakery products and ingredients"
//               />

//               <div className="rap-about-image-label">
//                 <span>OUR COMMITMENT</span>
//                 <strong>Quality in Every Connection.</strong>
//               </div>

//               <div className="rap-about-floating-icon">
//                 <PackageCheck size={27} />
//               </div>
//             </motion.div>

//           </div>
//         </div>
//       </section>

//       {/* INTRODUCTION */}
//       <section className="rap-about-intro rap-about-section">
//         <div className="ra-container">
//           <div className="rap-about-intro-grid">

//             <motion.div
//               className="rap-about-intro-image"
//               initial="hidden"
//               whileInView="visible"
//               viewport={{ once: true, amount: 0.2 }}
//               variants={fadeUp}
//             >
//               <img
//                 src="https://images.unsplash.com/photo-1608198093002-ad4e005484e2?w=1000&q=85"
//                 alt="Bakery preparation and ingredients"
//               />

//               <div className="rap-about-image-caption">
//                 <span>R</span>
//                 <div>
//                   <strong>Rajalakshmi Agency</strong>
//                   <small>Your Ingredient Partner</small>
//                 </div>
//               </div>
//             </motion.div>

//             <motion.div
//               className="rap-about-intro-content"
//               initial="hidden"
//               whileInView="visible"
//               viewport={{ once: true, amount: 0.2 }}
//               variants={fadeUp}
//             >
//               <div className="rap-about-eyebrow">
//                 <span />
//                 WHO WE ARE
//               </div>

//               <h2>
//                 Building Better Businesses Through
//                 <span> Better Ingredients.</span>
//               </h2>

//               <p>
//                 Rajalakshmi Agency is focused on connecting bakeries,
//                 food businesses and other professional customers with
//                 quality ingredients and trusted product brands.
//               </p>

//               <p>
//                 From bakery and confectionery ingredients to dairy
//                 products, frozen foods and packaging solutions, we aim
//                 to make product sourcing simpler and more dependable.
//               </p>

//               <div className="rap-about-check-list">
//                 <div>
//                   <CheckCircle2 size={19} />
//                   Trusted product brands
//                 </div>
//                 <div>
//                   <CheckCircle2 size={19} />
//                   Diverse product categories
//                 </div>
//                 <div>
//                   <CheckCircle2 size={19} />
//                   Customer-focused support
//                 </div>
//                 <div>
//                   <CheckCircle2 size={19} />
//                   Reliable business relationships
//                 </div>
//               </div>

//               <Link to="/contact" className="rap-about-text-link">
//                 Connect With Us
//                 <ArrowUpRight size={18} />
//               </Link>
//             </motion.div>

//           </div>
//         </div>
//       </section>

//       {/* MISSION AND VISION */}
//       <section className="rap-about-purpose rap-about-section">
//         <div className="ra-container">
//           <motion.div
//             className="rap-about-section-heading"
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true }}
//             variants={fadeUp}
//           >
//             <div className="rap-about-eyebrow">
//               <span />
//               OUR PURPOSE
//             </div>

//             <h2>
//               What Drives <span>Us Forward.</span>
//             </h2>

//             <p>
//               Our commitment is to make quality ingredients and
//               dependable product solutions accessible to businesses.
//             </p>
//           </motion.div>

//           <div className="rap-about-purpose-grid">

//             <motion.article
//               className="rap-about-purpose-card"
//               whileHover={{ y: -7 }}
//               transition={{ duration: 0.3 }}
//             >
//               <div className="rap-about-purpose-icon">
//                 <Target size={28} />
//               </div>

//               <span>01 / OUR MISSION</span>

//               <h3>Our Mission</h3>

//               <p>
//                 To provide businesses with quality ingredients,
//                 trusted brands and dependable customer support
//                 while building lasting business relationships.
//               </p>
//             </motion.article>

//             <motion.article
//               className="rap-about-purpose-card vision"
//               whileHover={{ y: -7 }}
//               transition={{ duration: 0.3 }}
//             >
//               <div className="rap-about-purpose-icon">
//                 <Eye size={28} />
//               </div>

//               <span>02 / OUR VISION</span>

//               <h3>Our Vision</h3>

//               <p>
//                 To become a preferred ingredient sourcing partner
//                 recognised for product quality, customer trust
//                 and consistent business support.
//               </p>
//             </motion.article>

//           </div>
//         </div>
//       </section>

//       {/* WHY CHOOSE US */}
//       <section className="rap-about-benefits rap-about-section">
//         <div className="ra-container">

//           <motion.div
//             className="rap-about-section-heading"
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true }}
//             variants={fadeUp}
//           >
//             <div className="rap-about-eyebrow">
//               <span />
//               WHY RAJALAKSHMI AGENCY
//             </div>

//             <h2>
//               More Than Products.
//               <span> A Reliable Partnership.</span>
//             </h2>

//             <p>
//               We focus on the essentials that help our customers
//               build and grow their businesses.
//             </p>
//           </motion.div>

//           <div className="rap-about-benefit-grid">
//             {benefits.map(({ icon: Icon, title, description }, index) => (
//               <motion.article
//                 className="rap-about-benefit-card"
//                 key={title}
//                 initial={{ opacity: 0, y: 30 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true }}
//                 transition={{
//                   duration: 0.5,
//                   delay: index * 0.1,
//                 }}
//               >
//                 <div className="rap-about-benefit-icon">
//                   <Icon size={25} />
//                 </div>

//                 <h3>{title}</h3>
//                 <p>{description}</p>

//                 <span className="rap-about-card-number">
//                   0{index + 1}
//                 </span>
//               </motion.article>
//             ))}
//           </div>

//         </div>
//       </section>

//       {/* OUR VALUES */}
//       <section className="rap-about-values rap-about-section">
//         <div className="ra-container">
//           <div className="rap-about-values-heading">
//             <div>
//               <div className="rap-about-eyebrow">
//                 <span />
//                 WHAT WE BELIEVE IN
//               </div>

//               <h2>
//                 Our Values Define
//                 <span> Our Approach.</span>
//               </h2>
//             </div>

//             <p>
//               Every relationship, product and interaction is guided
//               by the values we believe in.
//             </p>
//           </div>

//           <div className="rap-about-values-grid">
//             {values.map(({ icon: Icon, title, description }, index) => (
//               <motion.div
//                 className="rap-about-value-item"
//                 key={title}
//                 initial={{ opacity: 0, y: 25 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ delay: index * 0.1 }}
//               >
//                 <div className="rap-about-value-icon">
//                   <Icon size={25} />
//                 </div>

//                 <div>
//                   <span>0{index + 1}</span>
//                   <h3>{title}</h3>
//                   <p>{description}</p>
//                 </div>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* PRODUCT EXPERTISE */}
//       <section className="rap-about-expertise rap-about-section">
//         <div className="ra-container">
//           <div className="rap-about-expertise-grid">

//             <div className="rap-about-expertise-content">
//               <div className="rap-about-eyebrow">
//                 <span />
//                 OUR PRODUCT EXPERTISE
//               </div>

//               <h2>
//                 Solutions Across
//                 <span> Multiple Categories.</span>
//               </h2>

//               <p>
//                 Explore our product categories and discover
//                 ingredient solutions for different food and
//                 business requirements.
//               </p>

//               <div className="rap-about-expertise-list">
//                 {expertise.map((item) => (
//                   <Link
//                     to={`/products?category=${encodeURIComponent(
//                       item.toLowerCase().replaceAll(" ", "-")
//                     )}`}
//                     key={item}
//                   >
//                     <CheckCircle2 size={17} />
//                     {item}
//                     <ArrowUpRight size={16} />
//                   </Link>
//                 ))}
//               </div>

//               <Link to="/products" className="rap-about-primary-btn">
//                 Explore All Products
//                 <ArrowUpRight size={18} />
//               </Link>
//             </div>

//             <div className="rap-about-expertise-image">
//               <img
//                 src="https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1000&q=85"
//                 alt="Fresh bakery products"
//               />

//               <div className="rap-about-expertise-overlay">
//                 <Boxes size={27} />
//                 <div>
//                   <strong>Product Categories</strong>
//                   <span>Explore our range of solutions</span>
//                 </div>
//               </div>
//             </div>

//           </div>
//         </div>
//       </section>

//       {/* FINAL CTA */}
//       <section className="rap-about-cta">
//         <div className="ra-container">
//           <motion.div
//             className="rap-about-cta-inner"
//             initial={{ opacity: 0, y: 25 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.6 }}
//           >
//             <div>
//               <span>LET'S BUILD A BETTER PARTNERSHIP</span>

//               <h2>
//                 Looking for a trusted ingredient partner?
//               </h2>

//               <p>
//                 Let's discuss your product requirements and
//                 find the right solutions for your business.
//               </p>
//             </div>

//             <Link to="/contact" className="rap-about-cta-button">
//               Get in Touch
//               <ArrowUpRight size={19} />
//             </Link>
//           </motion.div>
//         </div>
//       </section>

//     </main>
//   );
// };

// export default AboutPage;



import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Boxes,
  CheckCircle2,
  Eye,
  Handshake,
  Headset,
  PackageCheck,
  ShieldCheck,
  Target,
  Truck,
  Users,
} from "lucide-react";

import "./About.css";

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

const benefits = [
  {
    icon: ShieldCheck,
    title: "Trusted Brand Partnerships",
    description:
      "We work with established brands to bring dependable product solutions to our customers.",
  },
  {
    icon: PackageCheck,
    title: "Quality Product Range",
    description:
      "A carefully selected range of bakery, confectionery, dairy and food ingredients.",
  },
  {
    icon: Truck,
    title: "Reliable Supply",
    description:
      "We focus on consistent product availability and dependable business support.",
  },
  {
    icon: Headset,
    title: "Customer Support",
    description:
      "Our team helps customers identify suitable products for their business requirements.",
  },
];

const values = [
  {
    icon: Award,
    title: "Quality",
    description:
      "We believe quality ingredients make a meaningful difference to every product.",
  },
  {
    icon: Handshake,
    title: "Trust",
    description:
      "We value long-term relationships built through transparency and reliability.",
  },
  {
    icon: Users,
    title: "Customer Focus",
    description:
      "Understanding customer requirements is central to the way we work.",
  },
];

const expertise = [
  "Bakery Ingredients",
  "Confectionery Ingredients",
  "Food Ingredients",
  "Dairy Products",
  "Frozen Foods",
  "Packaging Solutions",
];

const strengths = [
  { icon: Award, title: "Trusted", subtitle: "Brand Portfolio" },
  { icon: Boxes, title: "Diverse", subtitle: "Product Range" },
  { icon: Truck, title: "Reliable", subtitle: "Distribution" },
  { icon: Headset, title: "Dedicated", subtitle: "Business Support" },
];

const AboutPage = () => {
  return (
    <main className="rap-about-page">

      {/* =================================
          ABOUT HERO
      ================================= */}
      <section className="rap-about-hero">
        <div className="rap-about-hero-bg" />

        <div className="rap-about-hero-inner">
          <motion.div
            className="rap-about-hero-content"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
          >
            <div className="rap-about-eyebrow">
              <span />
              ABOUT RAJALAKSHMI AGENCY
            </div>

            <h1>
              Your Trusted
              <br />
              Distribution Partner
              <br />
              for <span>Food & Bakery</span>
              <br />
              Businesses.
            </h1>

            <p>
              Rajalakshmi Agency connects bakeries, cafés and food
              businesses with trusted brands, quality ingredients
              and dependable product supply across Pondicherry.
            </p>

            <div className="rap-about-hero-highlights">
              <div>
                <ShieldCheck size={23} />
                <span>Trusted Brands</span>
              </div>
              <div>
                <Boxes size={23} />
                <span>Wide Product Range</span>
              </div>
              <div>
                <Truck size={23} />
                <span>Reliable Supply</span>
              </div>
            </div>

            <div className="rap-about-hero-actions">
              <Link to="/products" className="rap-about-primary-btn">
                Explore Products
                <ArrowUpRight size={18} />
              </Link>

              <Link to="/contact" className="rap-about-secondary-btn">
                Talk to Our Team
                <ArrowRight size={17} />
              </Link>
            </div>
          </motion.div>

          <motion.div
            className="rap-about-hero-visual"
            initial={{ opacity: 0, scale: 0.96, x: 30 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
          >
            <img
              src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1500&q=90"
              alt="Warehouse and distribution operations"
            />

            <div className="rap-about-hero-image-shade" />

            <div className="rap-about-warehouse-label">
              <span>RAJALAKSHMI AGENCY</span>
              <strong>Your Distribution Partner</strong>
            </div>

            <div className="rap-about-hero-image-mark">
              <Truck size={27} />
            </div>
          </motion.div>
        </div>

        <div className="rap-about-hero-wave" />
      </section>

      {/* =================================
          OUR STORY
      ================================= */}
      <section className="rap-about-story">
        <div className="rap-about-container rap-about-story-grid">

          <motion.div
            className="rap-about-story-visual"
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75 }}
          >
            <div className="rap-about-story-image">
              <img
                src="https://images.unsplash.com/photo-1608198093002-ad4e005484e2?auto=format&fit=crop&w=1200&q=90"
                alt="Bakery ingredients and food preparation"
                loading="lazy"
              />
            </div>

            <div className="rap-about-story-image-small">
              <img
                src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=700&q=85"
                alt="Fresh bakery products"
                loading="lazy"
              />
            </div>

            <div className="rap-about-story-badge">
              <PackageCheck size={25} />
              <div>
                <strong>Quality Products</strong>
                <span>Trusted Partnerships</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="rap-about-story-content"
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75 }}
          >
            <div className="rap-about-eyebrow">
              <span />
              OUR STORY
            </div>

            <h2>
              A Legacy of <span>Trust and Service.</span>
            </h2>

            <p>
              Rajalakshmi Agency is focused on connecting bakeries,
              food businesses and professional customers with
              quality ingredients and trusted product brands.
            </p>

            <p>
              From bakery and confectionery ingredients to dairy
              products, frozen foods and packaging solutions, we
              aim to make product sourcing simpler and more dependable.
            </p>

            <div className="rap-about-story-points">
              <div>
                <span className="rap-about-story-point-icon">
                  <PackageCheck size={25} />
                </span>
                <strong>Quality Product Range</strong>
                <small>Carefully selected products</small>
              </div>

              <div>
                <span className="rap-about-story-point-icon">
                  <Users size={25} />
                </span>
                <strong>Business Focused</strong>
                <small>Serving food businesses</small>
              </div>

              <div>
                <span className="rap-about-story-point-icon">
                  <Handshake size={25} />
                </span>
                <strong>Built on Trust</strong>
                <small>Long-term partnerships</small>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* =================================
          VISION / MISSION / VALUES
      ================================= */}
      <section className="rap-about-purpose">
        <div className="rap-about-container">

          <motion.div
            className="rap-about-section-heading"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <div className="rap-about-eyebrow">
              <span />
              OUR PURPOSE
              <span />
            </div>

            <h2>
              Our Vision, <span>Mission & Values.</span>
            </h2>

            <p>
              The principles that guide our products, service
              and business relationships.
            </p>
          </motion.div>

          <div className="rap-about-purpose-grid">

            <motion.article
              className="rap-about-purpose-card vision"
              whileHover={{ y: -7 }}
              transition={{ duration: 0.3 }}
            >
              <div className="rap-about-purpose-icon">
                <Eye size={31} />
              </div>

              <span>01 / OUR VISION</span>
              <h3>Our Vision</h3>

              <p>
                To become a preferred ingredient sourcing partner
                recognised for product quality, customer trust
                and consistent business support.
              </p>

              <div className="rap-about-purpose-card-accent" />
            </motion.article>

            <motion.article
              className="rap-about-purpose-card mission"
              whileHover={{ y: -7 }}
              transition={{ duration: 0.3 }}
            >
              <div className="rap-about-purpose-icon">
                <Target size={31} />
              </div>

              <span>02 / OUR MISSION</span>
              <h3>Our Mission</h3>

              <p>
                To provide businesses with quality ingredients,
                trusted brands and dependable customer support
                while building lasting business relationships.
              </p>

              <div className="rap-about-purpose-card-accent" />
            </motion.article>

            <motion.article
              className="rap-about-purpose-card values"
              whileHover={{ y: -7 }}
              transition={{ duration: 0.3 }}
            >
              <div className="rap-about-purpose-icon">
                <Award size={31} />
              </div>

              <span>03 / OUR VALUES</span>
              <h3>Our Values</h3>

              <ul>
                {values.map((value) => (
                  <li key={value.title}>
                    <CheckCircle2 size={16} />
                    {value.title}
                  </li>
                ))}
              </ul>

              <div className="rap-about-purpose-card-accent" />
            </motion.article>

          </div>
        </div>
      </section>

      {/* =================================
          WHY BUSINESSES CHOOSE US
      ================================= */}
      <section className="rap-about-benefits">
        <div className="rap-about-container">

          <div className="rap-about-benefits-heading">
            <div>
              <div className="rap-about-eyebrow">
                <span />
                WHY CHOOSE US
              </div>

              <h2>
                More Than a Supplier.
                <span> A Growth Partner.</span>
              </h2>
            </div>

            <p>
              We focus on the essentials that help food and
              bakery businesses move forward.
            </p>
          </div>

          <div className="rap-about-benefit-grid">
            {benefits.map(({ icon: Icon, title, description }, index) => (
              <motion.article
                className="rap-about-benefit-card"
                key={title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.09,
                }}
              >
                <div className="rap-about-benefit-icon">
                  <Icon size={28} strokeWidth={1.7} />
                </div>

                <span className="rap-about-benefit-number">
                  0{index + 1}
                </span>

                <h3>{title}</h3>
                <p>{description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* =================================
          BUSINESS STRENGTH STRIP
      ================================= */}
      <section className="rap-about-strength-strip">
        <div className="rap-about-container rap-about-strength-inner">

          <div className="rap-about-strength-heading">
            <h2>
              Why Businesses
              <span> Choose Us?</span>
            </h2>
          </div>

          {strengths.map(({ icon: Icon, title, subtitle }) => (
            <div className="rap-about-strength-item" key={title}>
              <Icon size={34} strokeWidth={1.7} />
              <strong>{title}</strong>
              <span>{subtitle}</span>
            </div>
          ))}
        </div>
      </section>

      {/* =================================
          PRODUCT EXPERTISE
      ================================= */}
      <section className="rap-about-expertise">
        <div className="rap-about-container rap-about-expertise-grid">

          <motion.div
            className="rap-about-expertise-content"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="rap-about-eyebrow">
              <span />
              OUR PRODUCT EXPERTISE
            </div>

            <h2>
              Solutions Across
              <span> Multiple Categories.</span>
            </h2>

            <p>
              Explore our product categories and discover
              ingredient solutions for different food and
              business requirements.
            </p>

            <div className="rap-about-expertise-list">
              {expertise.map((item) => (
                <Link
                  to={`/products?category=${encodeURIComponent(
                    item.toLowerCase().replaceAll(" ", "-")
                  )}`}
                  key={item}
                >
                  <CheckCircle2 size={17} />
                  {item}
                  <ArrowUpRight size={16} />
                </Link>
              ))}
            </div>

            <Link to="/products" className="rap-about-primary-btn">
              Explore All Products
              <ArrowUpRight size={18} />
            </Link>
          </motion.div>

          <motion.div
            className="rap-about-expertise-visual"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.75 }}
          >
            <img
              src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1200&q=90"
              alt="Fresh bread and bakery products"
              loading="lazy"
            />

            <div className="rap-about-expertise-image-label">
              <Boxes size={27} />
              <div>
                <strong>Our Product Categories</strong>
                <span>Explore our range of solutions</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* =================================
          FINAL CTA
      ================================= */}
      <section className="rap-about-cta">
        <div className="rap-about-container">
          <motion.div
            className="rap-about-cta-inner"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
          >
            <div className="rap-about-cta-image">
              <img
                src="https://images.unsplash.com/photo-1608198093002-ad4e005484e2?auto=format&fit=crop&w=700&q=85"
                alt="Bakery ingredients"
                loading="lazy"
              />
            </div>

            <div className="rap-about-cta-content">
              <span>LET'S BUILD A BETTER PARTNERSHIP</span>

              <h2>
                Partner With
                <strong>Rajalakshmi Agency.</strong>
              </h2>

              <p>
                Get the right products, trusted brands and
                dependable supply support for your business.
              </p>
            </div>

            <Link to="/contact" className="rap-about-cta-button">
              Get in Touch Today
              <ArrowRight size={19} />
            </Link>
          </motion.div>
        </div>
      </section>

    </main>
  );
};

export default AboutPage;
