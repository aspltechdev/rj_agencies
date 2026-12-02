
import { Link } from "react-router-dom";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowUpRight,
  ShieldCheck,
  PackageCheck,
  Truck,
  Headset,
} from "lucide-react";

import {
  FaInstagram,
  FaFacebookF,
  FaYoutube,
  FaLinkedinIn,
} from "react-icons/fa";

import "./Footer.css";

const quickLinks = [
  { label: "Home", path: "/" },
  { label: "About Us", path: "/about" },
  { label: "Products", path: "/products" },
  { label: "Brands", path: "/brands" },
  { label: "Gallery", path: "/gallery" },
  { label: "Contact Us", path: "/contact" },
];

const productLinks = [
  "Bakery Ingredients",
  "Confectionery Ingredients",
  "Food Ingredients",
  "Frozen Foods",
  "Dairy Products",
  "Packaging Solutions",
];

const supportLinks = [
  "Bulk Orders",
  "Product Consultation",
  "Technical Support",
  "Business Partnership",
  "Schedule a Meeting",
];

const benefits = [
  { icon: ShieldCheck, label: "Trusted Brands" },
  { icon: PackageCheck, label: "Quality Products" },
  { icon: Truck, label: "Reliable Supply" },
  { icon: Headset, label: "Expert Support" },
];

// Replace these with actual company details
const WHATSAPP_NUMBER = "91XXXXXXXXXX";
const CONTACT_PHONE = "+91 XXXXX XXXXX";
const CONTACT_EMAIL = "your-email@example.com";
const CONTACT_ADDRESS = "Your business address, Puducherry";

const socialLinks = [
  {
    icon: FaInstagram,
    label: "Instagram",
    url: "https://instagram.com/",
  },
  {
    icon: FaFacebookF,
    label: "Facebook",
    url: "https://facebook.com/",
  },
  {
    icon: FaYoutube,
    label: "YouTube",
    url: "https://youtube.com/",
  },
  {
    icon: FaLinkedinIn,
    label: "LinkedIn",
    url: "https://linkedin.com/",
  },
];

function Footer() {
  const currentYear = new Date().getFullYear();

  const handleWhatsApp = () => {
    const message = encodeURIComponent(
      "Hello Rajalakshmi Agency, I would like to know more about your products and services."
    );

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <footer className="ra-footer">
      <div className="ra-footer-main">
        <div className="ra-container">
          <div className="ra-footer-top">

            {/* Company Information */}
            <div className="ra-footer-company">
              <Link to="/" className="ra-footer-logo">
                <img
                  src="/images/rajalakshmi-logo.webp"
                  alt="Rajalakshmi Agency"
                />
              </Link>

              <p className="ra-footer-description">
                Your trusted partner for quality bakery, confectionery,
                dairy and food ingredients. We bring trusted brands and
                dependable product solutions closer to your business.
              </p>

              <div className="ra-footer-benefits">
                {benefits.map(({ icon: Icon, label }) => (
                  <div className="ra-footer-benefit" key={label}>
                    <Icon size={17} />
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div className="ra-footer-column">
              <h3>Quick Links</h3>

              <ul>
                {quickLinks.map((item) => (
                  <li key={item.label}>
                    <Link to={item.path}>
                      <ArrowUpRight size={14} />
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Product Categories */}
            <div className="ra-footer-column">
              <h3>Product Categories</h3>

              <ul>
                {productLinks.map((item) => (
                  <li key={item}>
                    <Link
                      to={`/products?category=${encodeURIComponent(
                        item.toLowerCase().replaceAll(" ", "-")
                      )}`}
                    >
                      <ArrowUpRight size={14} />
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Customer Support */}
            <div className="ra-footer-column">
              <h3>Customer Support</h3>

              <ul>
                {supportLinks.map((item) => (
                  <li key={item}>
                    <Link to="/contact">
                      <ArrowUpRight size={14} />
                      {item}
                    </Link>
                  </li>
                ))}

                <li>
                  <button
                    type="button"
                    className="ra-footer-link-button"
                    onClick={handleWhatsApp}
                  >
                    <ArrowUpRight size={14} />
                    WhatsApp Enquiry
                  </button>
                </li>
              </ul>
            </div>

            {/* Contact Information */}
            <div className="ra-footer-contact">
              <h3>Get in Touch</h3>

              <div className="ra-footer-contact-item">
                <span className="ra-footer-contact-icon">
                  <MapPin size={18} />
                </span>
                <p>{CONTACT_ADDRESS}</p>
              </div>

              <a
                href={`tel:${CONTACT_PHONE.replace(/\s/g, "")}`}
                className="ra-footer-contact-item"
              >
                <span className="ra-footer-contact-icon">
                  <Phone size={18} />
                </span>
                <p>{CONTACT_PHONE}</p>
              </a>

              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="ra-footer-contact-item"
              >
                <span className="ra-footer-contact-icon">
                  <Mail size={18} />
                </span>
                <p>{CONTACT_EMAIL}</p>
              </a>

              <div className="ra-footer-contact-item">
                <span className="ra-footer-contact-icon">
                  <Clock size={18} />
                </span>
                <p>Business hours: Update your working hours</p>
              </div>

              {/* Social Media */}
              <div className="ra-footer-socials">
                {socialLinks.map(({ icon: Icon, label, url }) => (
                  <a
                    key={label}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                  >
                    <Icon />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Enquiry Highlight */}
          <div className="ra-footer-highlight">
            <div>
              <span>LET'S WORK TOGETHER</span>

              <h3>
                Looking for the right ingredients for your business?
              </h3>

              <p>
                Connect with our team for product details and bulk enquiries.
              </p>
            </div>

            <Link to="/contact" className="ra-footer-cta">
              Enquire Now <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="ra-footer-bottom">
        <div className="ra-container ra-footer-bottom-inner">
          <p>
            © {currentYear} Rajalakshmi Agency. All rights reserved.
          </p>

          <div className="ra-footer-legal">
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/terms-and-conditions">
              Terms & Conditions
            </Link>
          </div>

          <p className="ra-footer-credit">
            Designed with care <span>♥</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
