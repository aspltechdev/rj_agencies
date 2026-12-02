
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ShieldCheck,
  PackageCheck,
  Truck,
  Headset,
  Target,
  Eye,
  Award,
  Handshake,
  CheckCircle2,
  Building2,
  Globe2,
  Boxes,
  Users,
} from "lucide-react";

import "./About.css";

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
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
  {
    icon: Globe2,
    title: "Excellence",
    description:
      "We continuously strive to improve our products, services and business relationships.",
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

const AboutPage = () => {
  return (
    <main className="ra-about-page">

      {/* HERO SECTION */}
      <section className="ra-about-hero">
        <div className="ra-container">
          <div className="ra-about-hero-grid">

            <motion.div
              className="ra-about-hero-content"
              initial="hidden"
              animate="visible"
              variants={fadeUp}
            >
              <div className="ra-about-eyebrow">
                <span />
                ABOUT RAJALAKSHMI AGENCY
              </div>

              <h1>
                Your Trusted Partner in
                <span> Quality Ingredients.</span>
              </h1>

              <p>
                Connecting businesses with trusted brands and quality
                bakery, confectionery, dairy and food ingredients.
                We help businesses find the right products for their needs.
              </p>

              <div className="ra-about-hero-actions">
                <Link to="/products" className="ra-about-primary-btn">
                  Explore Products
                  <ArrowUpRight size={18} />
                </Link>

                <Link to="/contact" className="ra-about-secondary-btn">
                  Talk to Our Team
                </Link>
              </div>

              <div className="ra-about-hero-trust">
                <ShieldCheck size={19} />
                <span>Quality • Trust • Excellence</span>
              </div>
            </motion.div>

            <motion.div
              className="ra-about-hero-image"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9 }}
            >
              <img
                src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=1100&q=85"
                alt="Fresh bakery products and ingredients"
              />

              <div className="ra-about-image-label">
                <span>OUR COMMITMENT</span>
                <strong>Quality in Every Connection.</strong>
              </div>

              <div className="ra-about-floating-icon">
                <PackageCheck size={27} />
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="ra-about-intro ra-about-section">
        <div className="ra-container">
          <div className="ra-about-intro-grid">

            <motion.div
              className="ra-about-intro-image"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
            >
              <img
                src="https://images.unsplash.com/photo-1608198093002-ad4e005484e2?w=1000&q=85"
                alt="Bakery preparation and ingredients"
              />

              <div className="ra-about-image-caption">
                <span>R</span>
                <div>
                  <strong>Rajalakshmi Agency</strong>
                  <small>Your Ingredient Partner</small>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="ra-about-intro-content"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
            >
              <div className="ra-about-eyebrow">
                <span />
                WHO WE ARE
              </div>

              <h2>
                Building Better Businesses Through
                <span> Better Ingredients.</span>
              </h2>

              <p>
                Rajalakshmi Agency is focused on connecting bakeries,
                food businesses and other professional customers with
                quality ingredients and trusted product brands.
              </p>

              <p>
                From bakery and confectionery ingredients to dairy
                products, frozen foods and packaging solutions, we aim
                to make product sourcing simpler and more dependable.
              </p>

              <div className="ra-about-check-list">
                <div>
                  <CheckCircle2 size={19} />
                  Trusted product brands
                </div>
                <div>
                  <CheckCircle2 size={19} />
                  Diverse product categories
                </div>
                <div>
                  <CheckCircle2 size={19} />
                  Customer-focused support
                </div>
                <div>
                  <CheckCircle2 size={19} />
                  Reliable business relationships
                </div>
              </div>

              <Link to="/contact" className="ra-about-text-link">
                Connect With Us
                <ArrowUpRight size={18} />
              </Link>
            </motion.div>

          </div>
        </div>
      </section>

      {/* MISSION AND VISION */}
      <section className="ra-about-purpose ra-about-section">
        <div className="ra-container">
          <motion.div
            className="ra-about-section-heading"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <div className="ra-about-eyebrow">
              <span />
              OUR PURPOSE
            </div>

            <h2>
              What Drives <span>Us Forward.</span>
            </h2>

            <p>
              Our commitment is to make quality ingredients and
              dependable product solutions accessible to businesses.
            </p>
          </motion.div>

          <div className="ra-about-purpose-grid">

            <motion.article
              className="ra-about-purpose-card"
              whileHover={{ y: -7 }}
              transition={{ duration: 0.3 }}
            >
              <div className="ra-about-purpose-icon">
                <Target size={28} />
              </div>

              <span>01 / OUR MISSION</span>

              <h3>Our Mission</h3>

              <p>
                To provide businesses with quality ingredients,
                trusted brands and dependable customer support
                while building lasting business relationships.
              </p>
            </motion.article>

            <motion.article
              className="ra-about-purpose-card vision"
              whileHover={{ y: -7 }}
              transition={{ duration: 0.3 }}
            >
              <div className="ra-about-purpose-icon">
                <Eye size={28} />
              </div>

              <span>02 / OUR VISION</span>

              <h3>Our Vision</h3>

              <p>
                To become a preferred ingredient sourcing partner
                recognised for product quality, customer trust
                and consistent business support.
              </p>
            </motion.article>

          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="ra-about-benefits ra-about-section">
        <div className="ra-container">

          <motion.div
            className="ra-about-section-heading"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <div className="ra-about-eyebrow">
              <span />
              WHY RAJALAKSHMI AGENCY
            </div>

            <h2>
              More Than Products.
              <span> A Reliable Partnership.</span>
            </h2>

            <p>
              We focus on the essentials that help our customers
              build and grow their businesses.
            </p>
          </motion.div>

          <div className="ra-about-benefit-grid">
            {benefits.map(({ icon: Icon, title, description }, index) => (
              <motion.article
                className="ra-about-benefit-card"
                key={title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
              >
                <div className="ra-about-benefit-icon">
                  <Icon size={25} />
                </div>

                <h3>{title}</h3>
                <p>{description}</p>

                <span className="ra-about-card-number">
                  0{index + 1}
                </span>
              </motion.article>
            ))}
          </div>

        </div>
      </section>

      {/* OUR VALUES */}
      <section className="ra-about-values ra-about-section">
        <div className="ra-container">
          <div className="ra-about-values-heading">
            <div>
              <div className="ra-about-eyebrow">
                <span />
                WHAT WE BELIEVE IN
              </div>

              <h2>
                Our Values Define
                <span> Our Approach.</span>
              </h2>
            </div>

            <p>
              Every relationship, product and interaction is guided
              by the values we believe in.
            </p>
          </div>

          <div className="ra-about-values-grid">
            {values.map(({ icon: Icon, title, description }, index) => (
              <motion.div
                className="ra-about-value-item"
                key={title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="ra-about-value-icon">
                  <Icon size={25} />
                </div>

                <div>
                  <span>0{index + 1}</span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCT EXPERTISE */}
      <section className="ra-about-expertise ra-about-section">
        <div className="ra-container">
          <div className="ra-about-expertise-grid">

            <div className="ra-about-expertise-content">
              <div className="ra-about-eyebrow">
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

              <div className="ra-about-expertise-list">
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

              <Link to="/products" className="ra-about-primary-btn">
                Explore All Products
                <ArrowUpRight size={18} />
              </Link>
            </div>

            <div className="ra-about-expertise-image">
              <img
                src="https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1000&q=85"
                alt="Fresh bakery products"
              />

              <div className="ra-about-expertise-overlay">
                <Boxes size={27} />
                <div>
                  <strong>Product Categories</strong>
                  <span>Explore our range of solutions</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="ra-about-cta">
        <div className="ra-container">
          <motion.div
            className="ra-about-cta-inner"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div>
              <span>LET'S BUILD A BETTER PARTNERSHIP</span>

              <h2>
                Looking for a trusted ingredient partner?
              </h2>

              <p>
                Let's discuss your product requirements and
                find the right solutions for your business.
              </p>
            </div>

            <Link to="/contact" className="ra-about-cta-button">
              Get in Touch
              <ArrowUpRight size={19} />
            </Link>
          </motion.div>
        </div>
      </section>

    </main>
  );
};

export default AboutPage;
