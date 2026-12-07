
// import { useState } from "react";
// import { motion } from "framer-motion";
// import {
//   ArrowRight,
//   ArrowUpRight,
//   MapPin,
//   Phone,
//   Mail,
//   Clock,
//   MessageCircle,
//   Send,
//   CheckCircle2,
//   Building2,
//   Headphones,
// } from "lucide-react";
// import api from "../../../services/api";
// import "./Contact.css";

// const initialForm = {
//   name: "",
//   phone: "",
//   email: "",
//   subject: "",
//   message: "",
// };

// const contactDetails = [
//   {
//     icon: Phone,
//     label: "Call Us",
//     value: "+91 XXXXX XXXXX",
//     href: "tel:+91XXXXXXXXXX",
//   },
//   {
//     icon: Mail,
//     label: "Email Us",
//     value: "your-email@example.com",
//     href: "mailto:your-email@example.com",
//   },
//   {
//     icon: MapPin,
//     label: "Visit Us",
//     value: "Add your business address here",
//     href: null,
//   },
//   {
//     icon: Clock,
//     label: "Business Hours",
//     value: "Monday – Saturday | 9:00 AM – 6:00 PM",
//     href: null,
//   },
// ];

// const containerVariants = {
//   hidden: {},
//   visible: {
//     transition: { staggerChildren: 0.12 },
//   },
// };

// const itemVariants = {
//   hidden: { opacity: 0, y: 25 },
//   visible: {
//     opacity: 1,
//     y: 0,
//     transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
//   },
// };

// function Contact() {
//   const [form, setForm] = useState(initialForm);
//   const [submitting, setSubmitting] = useState(false);
//   const [status, setStatus] = useState({
//     type: "",
//     message: "",
//   });

//   const handleChange = (event) => {
//     const { name, value } = event.target;

//     setForm((previous) => ({
//       ...previous,
//       [name]: value,
//     }));
//   };

//   const handleSubmit = async (event) => {
//     event.preventDefault();
//     setStatus({ type: "", message: "" });

//     try {
//       setSubmitting(true);

//       // Connect this endpoint to your backend enquiry route.
//       await api.post("/enquiries", {
//         ...form,
//         source: "Website Contact Page",
//       });

//       setStatus({
//         type: "success",
//         message: "Thank you! Your enquiry has been submitted successfully.",
//       });

//       setForm(initialForm);
//     } catch (error) {
//       console.error("Contact form submission error:", error);

//       setStatus({
//         type: "error",
//         message:
//           error.response?.data?.message ||
//           "Unable to submit your enquiry. Please try again or contact us on WhatsApp.",
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const whatsappMessage = encodeURIComponent(
//     "Hello Rajalakshmi Agency, I would like to know more about your products and services."
//   );

//   const whatsappUrl = `https://wa.me/91XXXXXXXXXX?text=${whatsappMessage}`;

//   return (
//     <div className="contact-page">
//       {/* HERO */}
//       <section className="contact-hero">
//         <div className="contact-hero-glow contact-glow-one" />
//         <div className="contact-hero-glow contact-glow-two" />

//         <div className="ra-container contact-hero-inner">
//           <motion.div
//             className="contact-hero-content"
//             initial={{ opacity: 0, y: 35 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.75 }}
//           >
//             <span className="contact-eyebrow">
//               <span />
//               WE'RE HERE TO HELP
//             </span>

//             <h1>
//               Let's Start a
//               <br />
//               <span>Conversation.</span>
//             </h1>

//             <p>
//               Have a question, product enquiry or business requirement?
//               Our team is ready to help you find the right solution.
//             </p>

//             <div className="contact-hero-actions">
//               <a href="#contact-form" className="contact-primary-btn">
//                 Send an Enquiry <ArrowRight size={18} />
//               </a>

//               <a
//                 href={whatsappUrl}
//                 target="_blank"
//                 rel="noreferrer"
//                 className="contact-secondary-btn"
//               >
//                 <MessageCircle size={18} />
//                 WhatsApp Us
//               </a>
//             </div>

//             <div className="contact-hero-note">
//               <span className="contact-online-dot" />
//               Here to assist you with your enquiries
//             </div>
//           </motion.div>

//           <motion.div
//             className="contact-hero-visual"
//             initial={{ opacity: 0, scale: 0.9, x: 25 }}
//             animate={{ opacity: 1, scale: 1, x: 0 }}
//             transition={{ duration: 0.9, delay: 0.15 }}
//           >
//             <div className="contact-visual-orbit orbit-one" />
//             <div className="contact-visual-orbit orbit-two" />

//             <div className="contact-visual-card">
//               <div className="contact-visual-icon">
//                 <Headphones size={34} />
//               </div>

//               <span className="contact-visual-label">
//                 CUSTOMER SUPPORT
//               </span>

//               <h3>
//                 Every great
//                 <br />
//                 connection starts
//                 <br />
//                 with a conversation.
//               </h3>

//               <div className="contact-visual-bottom">
//                 <span>RAJALAKSHMI AGENCY</span>
//                 <ArrowUpRight size={21} />
//               </div>
//             </div>

//             <div className="contact-floating-icon floating-icon-one">
//               <MessageCircle size={22} />
//             </div>

//             <div className="contact-floating-icon floating-icon-two">
//               <Mail size={22} />
//             </div>
//           </motion.div>
//         </div>
//       </section>

//       {/* CONTACT INFORMATION */}
//       <section className="contact-info-section">
//         <div className="ra-container">
//           <motion.div
//             className="contact-info-grid"
//             variants={containerVariants}
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true, amount: 0.2 }}
//           >
//             {contactDetails.map((item, index) => {
//               const Icon = item.icon;

//               return (
//                 <motion.div
//                   className="contact-info-card"
//                   key={item.label}
//                   variants={itemVariants}
//                 >
//                   <div className="contact-info-icon">
//                     <Icon size={22} />
//                   </div>

//                   <div className="contact-info-content">
//                     <span>{item.label}</span>

//                     {item.href ? (
//                       <a href={item.href}>{item.value}</a>
//                     ) : (
//                       <p>{item.value}</p>
//                     )}
//                   </div>

//                   <span className="contact-info-index">
//                     0{index + 1}
//                   </span>
//                 </motion.div>
//               );
//             })}
//           </motion.div>
//         </div>
//       </section>

//       {/* FORM SECTION */}
//       <section className="contact-form-section" id="contact-form">
//         <div className="ra-container contact-form-layout">
//           <motion.div
//             className="contact-form-intro"
//             initial={{ opacity: 0, x: -35 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.7 }}
//           >
//             <span className="contact-section-label">
//               GET IN TOUCH
//             </span>

//             <h2>
//               Tell Us What
//               <br />
//               You're <span>Looking For.</span>
//             </h2>

//             <p>
//               Share your requirements with us. Whether you're exploring
//               our products or need assistance, we'll get back to you.
//             </p>

//             <div className="contact-promise">
//               <div className="contact-promise-icon">
//                 <CheckCircle2 size={21} />
//               </div>
//               <div>
//                 <strong>Personalised Assistance</strong>
//                 <span>Our team will help you with your enquiry.</span>
//               </div>
//             </div>

//             <div className="contact-promise">
//               <div className="contact-promise-icon">
//                 <Building2 size={21} />
//               </div>
//               <div>
//                 <strong>Business Enquiries</strong>
//                 <span>Discuss your requirements directly with us.</span>
//               </div>
//             </div>

//             <div className="contact-direct-box">
//               <span>Prefer a direct conversation?</span>
//               <a
//                 href={whatsappUrl}
//                 target="_blank"
//                 rel="noreferrer"
//               >
//                 Chat with us on WhatsApp
//                 <ArrowUpRight size={17} />
//               </a>
//             </div>
//           </motion.div>

//           <motion.div
//             className="contact-form-card"
//             initial={{ opacity: 0, y: 35 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.7 }}
//           >
//             <div className="contact-form-heading">
//               <span>CONTACT FORM</span>
//               <h3>Send Us an Enquiry</h3>
//               <p>Fill in your details and we'll be in touch.</p>
//             </div>

//             <form onSubmit={handleSubmit}>
//               <div className="contact-input-row">
//                 <div className="contact-field">
//                   <label htmlFor="contact-name">Full Name *</label>
//                   <input
//                     id="contact-name"
//                     name="name"
//                     type="text"
//                     placeholder="Enter your name"
//                     value={form.name}
//                     onChange={handleChange}
//                     required
//                     maxLength={100}
//                   />
//                 </div>

//                 <div className="contact-field">
//                   <label htmlFor="contact-phone">Phone Number *</label>
//                   <input
//                     id="contact-phone"
//                     name="phone"
//                     type="tel"
//                     placeholder="Enter your phone number"
//                     value={form.phone}
//                     onChange={handleChange}
//                     required
//                     maxLength={20}
//                   />
//                 </div>
//               </div>

//               <div className="contact-input-row">
//                 <div className="contact-field">
//                   <label htmlFor="contact-email">Email Address *</label>
//                   <input
//                     id="contact-email"
//                     name="email"
//                     type="email"
//                     placeholder="Enter your email"
//                     value={form.email}
//                     onChange={handleChange}
//                     required
//                     maxLength={150}
//                   />
//                 </div>

//                 <div className="contact-field">
//                   <label htmlFor="contact-subject">Enquiry Type *</label>
//                   <select
//                     id="contact-subject"
//                     name="subject"
//                     value={form.subject}
//                     onChange={handleChange}
//                     required
//                   >
//                     <option value="">Select an enquiry type</option>
//                     <option value="Product Enquiry">Product Enquiry</option>
//                     <option value="Business Enquiry">Business Enquiry</option>
//                     <option value="Wholesale Enquiry">Wholesale Enquiry</option>
//                     <option value="General Enquiry">General Enquiry</option>
//                     <option value="Other">Other</option>
//                   </select>
//                 </div>
//               </div>

//               <div className="contact-field">
//                 <label htmlFor="contact-message">Your Message *</label>
//                 <textarea
//                   id="contact-message"
//                   name="message"
//                   placeholder="Tell us a little about your requirements..."
//                   value={form.message}
//                   onChange={handleChange}
//                   required
//                   rows={5}
//                   maxLength={2000}
//                 />
//                 <span className="contact-character-count">
//                   {form.message.length}/2000
//                 </span>
//               </div>

//               {status.message && (
//                 <div
//                   className={`contact-form-status ${status.type}`}
//                   role="status"
//                 >
//                   {status.type === "success" ? (
//                     <CheckCircle2 size={19} />
//                   ) : (
//                     <span>!</span>
//                   )}
//                   {status.message}
//                 </div>
//               )}

//               <button
//                 type="submit"
//                 className="contact-submit-btn"
//                 disabled={submitting}
//               >
//                 {submitting ? "Submitting..." : "Submit Enquiry"}
//                 {!submitting && <Send size={17} />}
//               </button>

//               <p className="contact-form-privacy">
//                 Your information will only be used to respond to your enquiry.
//               </p>
//             </form>
//           </motion.div>
//         </div>
//       </section>

//       {/* LOCATION SECTION */}
//       <section className="contact-location-section">
//         <div className="ra-container">
//           <div className="contact-location-card">
//             <div className="contact-location-content">
//               <span className="contact-section-label">
//                 FIND OUR LOCATION
//               </span>

//               <h2>
//                 We'd Love to
//                 <br />
//                 <span>Meet You.</span>
//               </h2>

//               <p>
//                 Visit our office to connect with our team and discuss
//                 your requirements in person.
//               </p>

//               <div className="contact-location-address">
//                 <MapPin size={21} />
//                 <span>Add your complete office address here.</span>
//               </div>

//               <a
//                 href="https://www.google.com/maps"
//                 target="_blank"
//                 rel="noreferrer"
//                 className="contact-map-link"
//               >
//                 Get Directions <ArrowUpRight size={18} />
//               </a>
//             </div>

//             <div className="contact-map-placeholder">
//               <div className="contact-map-grid" />
//               <div className="contact-map-pin">
//                 <MapPin size={27} />
//               </div>
//               <span>RAJALAKSHMI AGENCY</span>
//               <small>ADD YOUR GOOGLE MAP EMBED HERE</small>
//             </div>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// }

// export default Contact;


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
  Globe2,
  Sparkles,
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
    label: "Call our team",
    value: "+91 XXXXX XXXXX",
    detail: "Speak directly with us",
    href: "tel:+91XXXXXXXXXX",
  },
  {
    icon: Mail,
    label: "Email us",
    value: "your-email@example.com",
    detail: "Send us your requirements",
    href: "mailto:your-email@example.com",
  },
  {
    icon: MapPin,
    label: "Visit our office",
    value: "Add your business address here",
    detail: "We would love to meet you",
    href: null,
  },
  {
    icon: Clock,
    label: "Business hours",
    value: "Monday – Saturday",
    detail: "9:00 AM – 6:00 PM",
    href: null,
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

function Contact() {
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });

  const whatsappMessage = encodeURIComponent(
    "Hello Rajalakshmi Agency, I would like to know more about your products and services."
  );

  const whatsappUrl = `https://wa.me/91XXXXXXXXXX?text=${whatsappMessage}`;

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus({ type: "", message: "" });

    try {
      setSubmitting(true);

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

  return (
    <main className="rap-contact">
      {/* HERO */}
      <section className="rap-contact-hero">
        <div className="rap-contact-hero-pattern" />
        <div className="ra-container rap-contact-hero-inner">
          <motion.div
            className="rap-contact-hero-copy"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.12 } },
            }}
          >
            <motion.div className="rap-contact-eyebrow" variants={fadeUp}>
              <span className="rap-contact-eyebrow-dot" />
              LET'S CONNECT
            </motion.div>

            <motion.h1 variants={fadeUp}>
              Good business
              <br />
              starts with a
              <br />
              <span>conversation.</span>
            </motion.h1>

            <motion.p variants={fadeUp}>
              Whether you have a product enquiry, a business requirement or
              simply want to know more about us, we're here to help.
            </motion.p>

            <motion.div className="rap-contact-hero-buttons" variants={fadeUp}>
              <a href="#contact-form" className="rap-contact-btn-primary">
                Send an enquiry <ArrowRight size={18} />
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="rap-contact-btn-outline"
              >
                <MessageCircle size={18} /> WhatsApp us
              </a>
            </motion.div>

            <motion.div className="rap-contact-hero-caption" variants={fadeUp}>
              <span className="rap-contact-caption-line" />
              RAJALAKSHMI AGENCY · CUSTOMER SUPPORT
            </motion.div>
          </motion.div>

          <motion.div
            className="rap-contact-hero-art"
            initial={{ opacity: 0, x: 35, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.2 }}
          >
            <div className="rap-contact-art-top">
              <span>WE'RE HERE FOR YOU</span>
              <ArrowUpRight size={22} />
            </div>

            <div className="rap-contact-art-main">
              <div className="rap-contact-art-icon">
                <Headphones size={34} strokeWidth={1.5} />
              </div>
              <span className="rap-contact-art-kicker">CUSTOMER EXPERIENCE</span>
              <h2>
                Your needs.
                <br />
                Our attention.
                <br />
                <span>One conversation.</span>
              </h2>
            </div>

            <div className="rap-contact-art-bottom">
              <div className="rap-contact-art-avatar">
                <MessageCircle size={19} />
              </div>
              <div>
                <strong>Let's talk business</strong>
                <span>Our team is ready to assist</span>
              </div>
              <Sparkles size={20} />
            </div>

            <div className="rap-contact-art-decoration" />
          </motion.div>
        </div>
      </section>

      {/* CONTACT DETAILS */}
      <section className="rap-contact-details">
        <div className="ra-container">
          <div className="rap-contact-details-heading">
            <span className="rap-contact-section-tag">REACH OUT TO US</span>
            <h2>We're just a message away.</h2>
          </div>

          <div className="rap-contact-details-grid">
            {contactDetails.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  className="rap-contact-detail-card"
                  key={item.label}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: index * 0.08 }}
                >
                  <div className="rap-contact-detail-icon">
                    <Icon size={21} strokeWidth={1.8} />
                  </div>

                  <span className="rap-contact-detail-label">{item.label}</span>

                  {item.href ? (
                    <a href={item.href} className="rap-contact-detail-value">
                      {item.value}
                    </a>
                  ) : (
                    <strong className="rap-contact-detail-value">
                      {item.value}
                    </strong>
                  )}

                  <span className="rap-contact-detail-note">{item.detail}</span>
                  <span className="rap-contact-detail-number">
                    0{index + 1}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ENQUIRY FORM */}
      <section className="rap-contact-form-section" id="contact-form">
        <div className="ra-container rap-contact-form-layout">
          <motion.div
            className="rap-contact-form-copy"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.12 } },
            }}
          >
            <motion.span className="rap-contact-section-tag" variants={fadeUp}>
              HAVE A REQUIREMENT?
            </motion.span>

            <motion.h2 variants={fadeUp}>
              Tell us what
              <br />
              you're <span>looking for.</span>
            </motion.h2>

            <motion.p variants={fadeUp}>
              Share a few details about your requirement. Our team will connect
              with you and help you find the right solution.
            </motion.p>

            <motion.div className="rap-contact-benefit" variants={fadeUp}>
              <div className="rap-contact-benefit-icon">
                <CheckCircle2 size={21} />
              </div>
              <div>
                <strong>Personalised assistance</strong>
                <span>Get guidance based on your requirements.</span>
              </div>
            </motion.div>

            <motion.div className="rap-contact-benefit" variants={fadeUp}>
              <div className="rap-contact-benefit-icon">
                <Building2 size={21} />
              </div>
              <div>
                <strong>Business enquiries</strong>
                <span>Discuss your product and business needs.</span>
              </div>
            </motion.div>

            <motion.div className="rap-contact-benefit" variants={fadeUp}>
              <div className="rap-contact-benefit-icon">
                <Globe2 size={21} />
              </div>
              <div>
                <strong>Let's build a connection</strong>
                <span>We're happy to hear from you.</span>
              </div>
            </motion.div>

            <motion.div className="rap-contact-direct" variants={fadeUp}>
              <span>Need a quicker response?</span>
              <a href={whatsappUrl} target="_blank" rel="noreferrer">
                Start a WhatsApp conversation <ArrowUpRight size={17} />
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            className="rap-contact-form-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7 }}
          >
            <div className="rap-contact-form-heading">
              <div>
                <span>CONTACT FORM</span>
                <h3>Send us an enquiry</h3>
                <p>Fill in the details below. We'll take it from there.</p>
              </div>
              <div className="rap-contact-form-heading-icon">
                <Send size={23} />
              </div>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="rap-contact-field-grid">
                <div className="rap-contact-field">
                  <label htmlFor="contact-name">Full name *</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    placeholder="Your full name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    maxLength={100}
                  />
                </div>

                <div className="rap-contact-field">
                  <label htmlFor="contact-phone">Phone number *</label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    placeholder="Your phone number"
                    value={form.phone}
                    onChange={handleChange}
                    required
                    maxLength={20}
                  />
                </div>

                <div className="rap-contact-field">
                  <label htmlFor="contact-email">Email address *</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder="Your email address"
                    value={form.email}
                    onChange={handleChange}
                    required
                    maxLength={150}
                  />
                </div>

                <div className="rap-contact-field">
                  <label htmlFor="contact-subject">Enquiry type *</label>
                  <select
                    id="contact-subject"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Choose an enquiry type</option>
                    <option value="Product Enquiry">Product enquiry</option>
                    <option value="Business Enquiry">Business enquiry</option>
                    <option value="Wholesale Enquiry">Wholesale enquiry</option>
                    <option value="General Enquiry">General enquiry</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div className="rap-contact-field rap-contact-message-field">
                <div className="rap-contact-label-row">
                  <label htmlFor="contact-message">Your message *</label>
                  <span>{form.message.length}/2000</span>
                </div>
                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Tell us about your requirements..."
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  maxLength={2000}
                />
              </div>

              {status.message && (
                <div
                  className={`rap-contact-status ${status.type}`}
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
                className="rap-contact-submit"
                disabled={submitting}
              >
                {submitting ? "Submitting enquiry..." : "Submit enquiry"}
                {!submitting && <ArrowRight size={19} />}
              </button>

              <p className="rap-contact-privacy">
                Your information will only be used to respond to your enquiry.
              </p>
            </form>
          </motion.div>
        </div>
      </section>

      {/* LOCATION */}
      <section className="rap-contact-location">
        <div className="ra-container">
          <div className="rap-contact-location-card">
            <div className="rap-contact-location-copy">
              <span className="rap-contact-section-tag">COME SAY HELLO</span>
              <h2>
                Let's meet
                <br />
                <span>in person.</span>
              </h2>
              <p>
                We'd love to welcome you to our office. Connect with our team
                and discuss your requirements in person.
              </p>

              <div className="rap-contact-location-address">
                <MapPin size={21} />
                <span>Add your complete office address here.</span>
              </div>

              <a
                href="https://www.google.com/maps"
                target="_blank"
                rel="noreferrer"
                className="rap-contact-directions"
              >
                Get directions <ArrowUpRight size={18} />
              </a>
            </div>

            <div className="rap-contact-location-visual">
              <div className="rap-contact-map-grid" />
              <div className="rap-contact-map-ring ring-one" />
              <div className="rap-contact-map-ring ring-two" />
              <div className="rap-contact-map-marker">
                <MapPin size={27} />
              </div>
              <div className="rap-contact-map-caption">
                <span>RAJALAKSHMI AGENCY</span>
                <small>YOUR LOCAL BUSINESS PARTNER</small>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Contact;
