
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  MessageCircle,
  Phone,
  MapPin,
  Mail,
  Truck,
  Headset,
  Handshake,
  Package,
  Clock,
} from "lucide-react";
import { Link } from "react-router-dom";

import "./ContactEnquiry.css";

// Replace with actual business contact details.
const WHATSAPP_NUMBER = "91XXXXXXXXXX";
const CONTACT_PHONE = "+91 XXXXX XXXXX";
const CONTACT_EMAIL = "info@rajalakshmiagency.com";
const CONTACT_ADDRESS = "Pondicherry, India";

const services = [
  {
    icon: Package,
    title: "Product Solutions",
    subtitle: "Quality ingredients",
  },
  {
    icon: Truck,
    title: "Reliable Supply",
    subtitle: "Distribution support",
  },
  {
    icon: Headset,
    title: "Customer Support",
    subtitle: "Dedicated assistance",
  },
  {
    icon: Handshake,
    title: "Business Partnership",
    subtitle: "Grow together",
  },
];

function ContactEnquiry() {
  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Hello Rajalakshmi Agency! I would like to know more about your products and business partnership opportunities."
  )}`;

  return (
    <section className="ra-contact-cta">
      <div className="ra-contact-bg-glow ra-contact-glow-one" />
      <div className="ra-contact-bg-glow ra-contact-glow-two" />

      <div className="ra-contact-container">

        {/* MAIN CONTACT HERO */}
        <div className="ra-contact-hero">

          {/* LEFT CONTENT */}
          <motion.div
            className="ra-contact-content"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.75 }}
          >
            <div className="ra-contact-eyebrow">
              <span />
              LET'S WORK TOGETHER
            </div>

            <h2>
              Looking for a
              <br />
              <span>Reliable Supply</span>
              <br />
              Partner?
            </h2>

            <p className="ra-contact-description">
              From bakery essentials to food ingredients and
              trusted brands, Rajalakshmi Agency is here to
              support your business with quality products
              and dependable service.
            </p>

            {/* PRIMARY ACTIONS */}
            <div className="ra-contact-actions">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="ra-contact-whatsapp"
              >
                <MessageCircle size={20} />
                Chat With Our Team
                <ArrowUpRight size={18} />
              </a>

              <a
                href={`tel:${CONTACT_PHONE.replace(/\s/g, "")}`}
                className="ra-contact-call"
              >
                <Phone size={19} />
                Call Us
              </a>
            </div>

            {/* CONTACT DETAILS */}
            <div className="ra-contact-details">
              <div className="ra-contact-detail">
                <span>
                  <MapPin size={19} />
                </span>
                <div>
                  <small>VISIT US</small>
                  <strong>{CONTACT_ADDRESS}</strong>
                </div>
              </div>

              <div className="ra-contact-detail">
                <span>
                  <Mail size={19} />
                </span>
                <div>
                  <small>EMAIL US</small>
                  <a href={`mailto:${CONTACT_EMAIL}`}>
                    {CONTACT_EMAIL}
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT IMAGE COMPOSITION */}
          <motion.div
            className="ra-contact-visual"
            initial={{ opacity: 0, x: 40, scale: 0.97 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.85 }}
          >
            <div className="ra-contact-image-main">
              <img
                src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1200&q=90"
                alt="Fresh bakery products and ingredients"
                loading="lazy"
              />
            </div>

            <div className="ra-contact-image-secondary">
              <img
                src="https://images.unsplash.com/photo-1608198093002-ad4e005484a0?auto=format&fit=crop&w=700&q=85"
                alt="Professional bakery ingredients"
                loading="lazy"
              />
            </div>

            <div className="ra-contact-floating-card">
              <div className="ra-contact-floating-icon">
                <Handshake size={29} />
              </div>
              <div>
                <strong>Your Business.</strong>
                <span>Our Partnership.</span>
              </div>
            </div>

            <div className="ra-contact-visual-label">
              <span>RAJALAKSHMI AGENCY</span>
              <strong>Quality. Trust. Partnership.</strong>
            </div>
          </motion.div>
        </div>

        {/* BOTTOM SERVICE STRIP */}
        <motion.div
          className="ra-contact-services"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
        >
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <div className="ra-contact-service" key={service.title}>
                <div className="ra-contact-service-icon">
                  <Icon size={25} strokeWidth={1.7} />
                </div>

                <div>
                  <strong>{service.title}</strong>
                  <span>{service.subtitle}</span>
                </div>
              </div>
            );
          })}
        </motion.div>

        {/* FINAL BLUE CTA */}
        <motion.div
          className="ra-contact-bottom-cta"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <span>HAVE A BUSINESS REQUIREMENT?</span>
            <h3>Let's start a conversation.</h3>
          </div>

          <Link to="/contact" className="ra-contact-bottom-button">
            Contact Our Team
            <ArrowRight size={19} />
          </Link>
        </motion.div>

      </div>
    </section>
  );
}

export default ContactEnquiry;
