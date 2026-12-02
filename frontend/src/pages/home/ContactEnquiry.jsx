
import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  MessageCircle,
  Phone,
  MapPin,
  Mail,
  User,
  Store,
  LayoutGrid,
  Truck,
  Headset,
  FileText,
  Handshake,
  CalendarDays,
  CheckCircle2,
  LoaderCircle,
} from "lucide-react";
import { Link } from "react-router-dom";
import api from "../../services/api";
import "./ContactEnquiry.css";

// Replace with Rajalakshmi Agency's actual WhatsApp number.
// Include country code without + or spaces.
const WHATSAPP_NUMBER = "91XXXXXXXXXX";

// Update with the actual business contact details.
const CONTACT_PHONE = "+91 XXXXX XXXXX";
const CONTACT_ADDRESS =
  "Rajalakshmi Agency, Puducherry, Tamil Nadu";

const enquiryTypes = [
  "Product Enquiry",
  "Bulk Supply & Trade Orders",
  "Bakery Ingredients",
  "Frozen Foods",
  "Brand Partnership",
  "Product Consultation",
  "Other",
];

const services = [
  { icon: Truck, title: "Bulk Supply", subtitle: "& Trade Orders" },
  { icon: Headset, title: "Product", subtitle: "Consultation" },
  { icon: FileText, title: "Technical", subtitle: "Support" },
  { icon: Handshake, title: "Business", subtitle: "Partnership" },
  { icon: CalendarDays, title: "Schedule a", subtitle: "Meeting" },
];

const initialForm = {
  name: "",
  businessName: "",
  phone: "",
  email: "",
  enquiryType: "",
  message: "",
};

function ContactEnquiry() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const updateField = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    try {
      // Expected backend endpoint: POST /enquiries
      await api.post("/enquiries", {
        name: form.name.trim(),
        businessName: form.businessName.trim(),
        phone: form.phone.trim(),
        email: form.email.trim(),
        enquiryType: form.enquiryType,
        message: form.message.trim(),
      });

      setStatus("success");
      setForm(initialForm);
    } catch (error) {
      console.error("Enquiry submission failed:", error);

      setStatus("error");
      setErrorMessage(
        error.response?.data?.message ||
        "Unable to submit your enquiry. Please try again or contact us on WhatsApp."
      );
    }
  };

  const openWhatsApp = () => {
    const message = encodeURIComponent(
      "Hello Rajalakshmi Agency! I would like to know more about your products and services."
    );

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section className="contact-enquiry-section">
      <div className="contact-enquiry-container">

        <div className="contact-enquiry-main">

          {/* LEFT: Contact details */}
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="contact-eyebrow">
              <span />
              GET IN TOUCH
            </span>

            <h2>
              Let's Grow
              <br />
              Your Food Business
              <br />
              <span>Together.</span>
            </h2>

            <p className="contact-description">
              Have a requirement, bulk order or partnership enquiry?
              Our team is here to help you with the right products,
              brands and solutions.
            </p>

            {/* WhatsApp */}
            <button
              type="button"
              className="contact-whatsapp-card"
              onClick={openWhatsApp}
            >
              <span className="contact-whatsapp-icon">
                <MessageCircle size={29} />
              </span>

              <span className="contact-whatsapp-text">
                <strong>Chat on WhatsApp</strong>
                <small>Get instant support & product details</small>
              </span>

              <span className="contact-whatsapp-arrow">
                <ArrowRight size={20} />
              </span>
            </button>

            {/* Phone */}
            <a
              href={`tel:${CONTACT_PHONE.replace(/\s/g, "")}`}
              className="contact-detail-card"
            >
              <span className="contact-detail-icon">
                <Phone size={31} />
              </span>

              <span>
                <strong>{CONTACT_PHONE}</strong>
                <small>Contact our team for assistance</small>
              </span>
            </a>

            {/* Address */}
            <div className="contact-detail-card">
              <span className="contact-detail-icon">
                <MapPin size={33} />
              </span>

              <span>
                <strong>Pondicherry (HO)</strong>
                <small>{CONTACT_ADDRESS}</small>
              </span>
            </div>

            <a
              href={`mailto:info@rajalakshmiagency.com`}
              className="contact-email-link"
            >
              <Mail size={16} />
              info@rajalakshmiagency.com
            </a>
          </motion.div>

          {/* CENTRE: Enquiry form */}
          <motion.div
            className="contact-form-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <div className="contact-form-heading">
              <span className="contact-form-heading-icon">
                <Mail size={32} />
              </span>

              <div>
                <h3>Enquire Now</h3>
                <p>
                  Tell us your requirement and our team will
                  get back to you shortly.
                </p>
              </div>
            </div>

            {status === "success" ? (
              <div className="contact-success">
                <CheckCircle2 size={48} />
                <h3>Thank You!</h3>
                <p>
                  Your enquiry has been submitted successfully.
                  Our team will contact you shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                >
                  Send Another Enquiry
                </button>
              </div>
            ) : (
              <form
                className="contact-form"
                onSubmit={handleSubmit}
              >
                <div className="contact-form-grid">

                  <label className="contact-field">
                    <span className="contact-field-icon">
                      <User size={19} />
                    </span>
                    <input
                      type="text"
                      name="name"
                      placeholder="Your Name *"
                      value={form.name}
                      onChange={updateField}
                      required
                      maxLength={100}
                    />
                  </label>

                  <label className="contact-field">
                    <span className="contact-field-icon">
                      <Store size={19} />
                    </span>
                    <input
                      type="text"
                      name="businessName"
                      placeholder="Business Name"
                      value={form.businessName}
                      onChange={updateField}
                      maxLength={150}
                    />
                  </label>

                  <label className="contact-field">
                    <span className="contact-field-icon">
                      <Phone size={19} />
                    </span>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Phone Number *"
                      value={form.phone}
                      onChange={updateField}
                      required
                      maxLength={20}
                    />
                  </label>

                  <label className="contact-field">
                    <span className="contact-field-icon">
                      <Mail size={19} />
                    </span>
                    <input
                      type="email"
                      name="email"
                      placeholder="Email Address"
                      value={form.email}
                      onChange={updateField}
                      maxLength={150}
                    />
                  </label>

                </div>

                <label className="contact-field contact-select-field">
                  <span className="contact-field-icon">
                    <LayoutGrid size={19} />
                  </span>

                  <select
                    name="enquiryType"
                    value={form.enquiryType}
                    onChange={updateField}
                    required
                  >
                    <option value="">Select Enquiry Type *</option>
                    {enquiryTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="contact-message-field">
                  <span className="contact-field-icon">
                    <FileText size={19} />
                  </span>

                  <textarea
                    name="message"
                    placeholder="Your Requirement / Message *"
                    value={form.message}
                    onChange={updateField}
                    required
                    rows={4}
                    maxLength={2000}
                  />
                </label>

                {status === "error" && (
                  <p className="contact-error-message">
                    {errorMessage}
                  </p>
                )}

                <button
                  type="submit"
                  className="contact-submit-button"
                  disabled={status === "loading"}
                >
                  {status === "loading" ? (
                    <>
                      <LoaderCircle className="contact-spinner" size={19} />
                      Submitting...
                    </>
                  ) : (
                    <>
                      Submit Enquiry
                      <ArrowRight size={19} />
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>

          {/* RIGHT: Bakery image */}
          <motion.div
            className="contact-side-image"
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <img
              src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=1000&q=85"
              alt="Beautiful bakery cake and dessert"
              loading="lazy"
            />
            <div className="contact-image-overlay">
              <span>QUALITY INGREDIENTS</span>
              <h3>Made for Your Business.</h3>
            </div>
          </motion.div>

        </div>

        {/* Bottom service strip */}
        <motion.div
          className="contact-services"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div className="contact-service-item" key={service.title}>
                <Icon size={34} strokeWidth={1.7} />
                <div>
                  <strong>{service.title}</strong>
                  <span>{service.subtitle}</span>
                </div>
              </div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}

export default ContactEnquiry;
