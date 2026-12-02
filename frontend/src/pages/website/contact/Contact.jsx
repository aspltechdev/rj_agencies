
import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  Send,
  CheckCircle2,
  Building2,
  Headphones,
} from "lucide-react";
import api from "../../../services/api";
import "./Contact.css";

const initialForm = {
  name: "",
  phone: "",
  email: "",
  subject: "",
  message: "",
};

const contactDetails = [
  {
    icon: Phone,
    label: "Call Us",
    value: "+91 XXXXX XXXXX",
    href: "tel:+91XXXXXXXXXX",
  },
  {
    icon: Mail,
    label: "Email Us",
    value: "your-email@example.com",
    href: "mailto:your-email@example.com",
  },
  {
    icon: MapPin,
    label: "Visit Us",
    value: "Add your business address here",
    href: null,
  },
  {
    icon: Clock,
    label: "Business Hours",
    value: "Monday – Saturday | 9:00 AM – 6:00 PM",
    href: null,
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

function Contact() {
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus({ type: "", message: "" });

    try {
      setSubmitting(true);

      // Connect this endpoint to your backend enquiry route.
      await api.post("/enquiries", {
        ...form,
        source: "Website Contact Page",
      });

      setStatus({
        type: "success",
        message: "Thank you! Your enquiry has been submitted successfully.",
      });

      setForm(initialForm);
    } catch (error) {
      console.error("Contact form submission error:", error);

      setStatus({
        type: "error",
        message:
          error.response?.data?.message ||
          "Unable to submit your enquiry. Please try again or contact us on WhatsApp.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappMessage = encodeURIComponent(
    "Hello Rajalakshmi Agency, I would like to know more about your products and services."
  );

  const whatsappUrl = `https://wa.me/91XXXXXXXXXX?text=${whatsappMessage}`;

  return (
    <div className="contact-page">
      {/* HERO */}
      <section className="contact-hero">
        <div className="contact-hero-glow contact-glow-one" />
        <div className="contact-hero-glow contact-glow-two" />

        <div className="ra-container contact-hero-inner">
          <motion.div
            className="contact-hero-content"
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75 }}
          >
            <span className="contact-eyebrow">
              <span />
              WE'RE HERE TO HELP
            </span>

            <h1>
              Let's Start a
              <br />
              <span>Conversation.</span>
            </h1>

            <p>
              Have a question, product enquiry or business requirement?
              Our team is ready to help you find the right solution.
            </p>

            <div className="contact-hero-actions">
              <a href="#contact-form" className="contact-primary-btn">
                Send an Enquiry <ArrowRight size={18} />
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="contact-secondary-btn"
              >
                <MessageCircle size={18} />
                WhatsApp Us
              </a>
            </div>

            <div className="contact-hero-note">
              <span className="contact-online-dot" />
              Here to assist you with your enquiries
            </div>
          </motion.div>

          <motion.div
            className="contact-hero-visual"
            initial={{ opacity: 0, scale: 0.9, x: 25 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.15 }}
          >
            <div className="contact-visual-orbit orbit-one" />
            <div className="contact-visual-orbit orbit-two" />

            <div className="contact-visual-card">
              <div className="contact-visual-icon">
                <Headphones size={34} />
              </div>

              <span className="contact-visual-label">
                CUSTOMER SUPPORT
              </span>

              <h3>
                Every great
                <br />
                connection starts
                <br />
                with a conversation.
              </h3>

              <div className="contact-visual-bottom">
                <span>RAJALAKSHMI AGENCY</span>
                <ArrowUpRight size={21} />
              </div>
            </div>

            <div className="contact-floating-icon floating-icon-one">
              <MessageCircle size={22} />
            </div>

            <div className="contact-floating-icon floating-icon-two">
              <Mail size={22} />
            </div>
          </motion.div>
        </div>
      </section>

      {/* CONTACT INFORMATION */}
      <section className="contact-info-section">
        <div className="ra-container">
          <motion.div
            className="contact-info-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {contactDetails.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  className="contact-info-card"
                  key={item.label}
                  variants={itemVariants}
                >
                  <div className="contact-info-icon">
                    <Icon size={22} />
                  </div>

                  <div className="contact-info-content">
                    <span>{item.label}</span>

                    {item.href ? (
                      <a href={item.href}>{item.value}</a>
                    ) : (
                      <p>{item.value}</p>
                    )}
                  </div>

                  <span className="contact-info-index">
                    0{index + 1}
                  </span>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* FORM SECTION */}
      <section className="contact-form-section" id="contact-form">
        <div className="ra-container contact-form-layout">
          <motion.div
            className="contact-form-intro"
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="contact-section-label">
              GET IN TOUCH
            </span>

            <h2>
              Tell Us What
              <br />
              You're <span>Looking For.</span>
            </h2>

            <p>
              Share your requirements with us. Whether you're exploring
              our products or need assistance, we'll get back to you.
            </p>

            <div className="contact-promise">
              <div className="contact-promise-icon">
                <CheckCircle2 size={21} />
              </div>
              <div>
                <strong>Personalised Assistance</strong>
                <span>Our team will help you with your enquiry.</span>
              </div>
            </div>

            <div className="contact-promise">
              <div className="contact-promise-icon">
                <Building2 size={21} />
              </div>
              <div>
                <strong>Business Enquiries</strong>
                <span>Discuss your requirements directly with us.</span>
              </div>
            </div>

            <div className="contact-direct-box">
              <span>Prefer a direct conversation?</span>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
              >
                Chat with us on WhatsApp
                <ArrowUpRight size={17} />
              </a>
            </div>
          </motion.div>

          <motion.div
            className="contact-form-card"
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="contact-form-heading">
              <span>CONTACT FORM</span>
              <h3>Send Us an Enquiry</h3>
              <p>Fill in your details and we'll be in touch.</p>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="contact-input-row">
                <div className="contact-field">
                  <label htmlFor="contact-name">Full Name *</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    placeholder="Enter your name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    maxLength={100}
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-phone">Phone Number *</label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    placeholder="Enter your phone number"
                    value={form.phone}
                    onChange={handleChange}
                    required
                    maxLength={20}
                  />
                </div>
              </div>

              <div className="contact-input-row">
                <div className="contact-field">
                  <label htmlFor="contact-email">Email Address *</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder="Enter your email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    maxLength={150}
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-subject">Enquiry Type *</label>
                  <select
                    id="contact-subject"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select an enquiry type</option>
                    <option value="Product Enquiry">Product Enquiry</option>
                    <option value="Business Enquiry">Business Enquiry</option>
                    <option value="Wholesale Enquiry">Wholesale Enquiry</option>
                    <option value="General Enquiry">General Enquiry</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div className="contact-field">
                <label htmlFor="contact-message">Your Message *</label>
                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Tell us a little about your requirements..."
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  maxLength={2000}
                />
                <span className="contact-character-count">
                  {form.message.length}/2000
                </span>
              </div>

              {status.message && (
                <div
                  className={`contact-form-status ${status.type}`}
                  role="status"
                >
                  {status.type === "success" ? (
                    <CheckCircle2 size={19} />
                  ) : (
                    <span>!</span>
                  )}
                  {status.message}
                </div>
              )}

              <button
                type="submit"
                className="contact-submit-btn"
                disabled={submitting}
              >
                {submitting ? "Submitting..." : "Submit Enquiry"}
                {!submitting && <Send size={17} />}
              </button>

              <p className="contact-form-privacy">
                Your information will only be used to respond to your enquiry.
              </p>
            </form>
          </motion.div>
        </div>
      </section>

      {/* LOCATION SECTION */}
      <section className="contact-location-section">
        <div className="ra-container">
          <div className="contact-location-card">
            <div className="contact-location-content">
              <span className="contact-section-label">
                FIND OUR LOCATION
              </span>

              <h2>
                We'd Love to
                <br />
                <span>Meet You.</span>
              </h2>

              <p>
                Visit our office to connect with our team and discuss
                your requirements in person.
              </p>

              <div className="contact-location-address">
                <MapPin size={21} />
                <span>Add your complete office address here.</span>
              </div>

              <a
                href="https://www.google.com/maps"
                target="_blank"
                rel="noreferrer"
                className="contact-map-link"
              >
                Get Directions <ArrowUpRight size={18} />
              </a>
            </div>

            <div className="contact-map-placeholder">
              <div className="contact-map-grid" />
              <div className="contact-map-pin">
                <MapPin size={27} />
              </div>
              <span>RAJALAKSHMI AGENCY</span>
              <small>ADD YOUR GOOGLE MAP EMBED HERE</small>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;
