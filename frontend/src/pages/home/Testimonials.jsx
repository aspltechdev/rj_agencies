
// import React, { useState } from "react";
// import { AnimatePresence, motion } from "framer-motion";
// import {
//   ArrowLeft,
//   ArrowRight,
//   Users,
//   Store,
//   Award,
//   Handshake,
//   Quote,
//   Star,
// } from "lucide-react";
// import "./Testimonials.css";

// const testimonials = [
//   {
//     id: 1,
//     name: "Customer Name 01",
//     role: "Bakery Owner",
//     company: "Bakery Business",
//     image:
//       "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=85",
//     rating: 5,
//     review:
//       "Excellent product quality and consistent supply. The team has been supportive and helpful with our bakery ingredient requirements.",
//   },
//   {
//     id: 2,
//     name: "Customer Name 02",
//     role: "Business Owner",
//     company: "Food Business",
//     image:
//       "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=85",
//     rating: 5,
//     review:
//       "A wide range of bakery and confectionery ingredients under one roof. Great service, reliable support and a smooth ordering experience.",
//   },
//   {
//     id: 3,
//     name: "Customer Name 03",
//     role: "Managing Partner",
//     company: "Cake & Dessert Business",
//     image:
//       "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=85",
//     rating: 5,
//     review:
//       "Quality products, trusted brands and helpful service. A dependable partner for our regular food ingredient requirements.",
//   },
//   {
//     id: 4,
//     name: "Customer Name 04",
//     role: "Executive Chef",
//     company: "Hospitality Business",
//     image:
//       "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&q=85",
//     rating: 5,
//     review:
//       "We value the product variety and consistent communication. Their team makes sourcing ingredients much easier for our business.",
//   },
//   {
//     id: 5,
//     name: "Customer Name 05",
//     role: "Bakery Partner",
//     company: "Retail Bakery",
//     image:
//       "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=85",
//     rating: 5,
//     review:
//       "A useful product range and responsive support. We appreciate having a dependable supplier for our bakery operations.",
//   },
//   {
//     id: 6,
//     name: "Customer Name 06",
//     role: "Food Business Owner",
//     company: "Food Service",
//     image:
//       "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=85",
//     rating: 5,
//     review:
//       "Good product selection and helpful assistance whenever we need guidance. We look forward to continuing our partnership.",
//   },
// ];

// const statistics = [
//   {
//     value: "1,000+",
//     label: "Happy Customers",
//     icon: Users,
//   },
//   {
//     value: "500+",
//     label: "Bakeries & Food Businesses",
//     icon: Store,
//   },
//   {
//     value: "4.9/5",
//     label: "Average Rating",
//     icon: Award,
//   },
//   {
//     value: "95%",
//     label: "Repeat Customers",
//     icon: Handshake,
//   },
// ];

// const CARDS_PER_PAGE = 3;

// function Testimonials() {
//   const [currentPage, setCurrentPage] = useState(0);

//   const totalPages = Math.ceil(
//     testimonials.length / CARDS_PER_PAGE
//   );

//   const visibleTestimonials = testimonials.slice(
//     currentPage * CARDS_PER_PAGE,
//     currentPage * CARDS_PER_PAGE + CARDS_PER_PAGE
//   );

//   const previousPage = () => {
//     setCurrentPage((page) => (page - 1 + totalPages) % totalPages);
//   };

//   const nextPage = () => {
//     setCurrentPage((page) => (page + 1) % totalPages);
//   };

//   return (
//     <section className="testimonials-section">
//       <div className="testimonials-container">

//         {/* Section heading */}
//         <div className="testimonials-header">
//           <motion.div
//             className="testimonials-heading"
//             initial={{ opacity: 0, y: 25 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.65 }}
//           >
//             <span className="testimonials-eyebrow">
//               <span />
//               CUSTOMER TESTIMONIALS
//             </span>

//             <h2>
//               Trusted by Businesses
//               <br />
//               <span>Across the Industry.</span>
//             </h2>

//             <p>
//               Here’s what our bakery, hotel and food business
//               partners say about working with Rajalakshmi Agency.
//             </p>
//           </motion.div>

//           <motion.div
//             className="testimonials-hero-image"
//             initial={{ opacity: 0, scale: 0.96 }}
//             whileInView={{ opacity: 1, scale: 1 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.7 }}
//           >
//             <img
//               src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=1100&q=85"
//               alt="Fresh bakery products"
//               loading="lazy"
//             />

//             <div className="testimonials-rating-badge">
//               <div className="rating-stars">
//                 {Array.from({ length: 5 }).map((_, index) => (
//                   <Star key={index} size={16} fill="currentColor" />
//                 ))}
//               </div>
//               <strong>Customer Trust</strong>
//               <span>Built on quality and service</span>
//             </div>
//           </motion.div>
//         </div>

//         {/* Testimonial cards */}
//         <div className="testimonials-carousel">

//           <button
//             type="button"
//             className="testimonial-arrow testimonial-arrow-left"
//             onClick={previousPage}
//             aria-label="Previous testimonials"
//           >
//             <ArrowLeft size={21} />
//           </button>

//           <div className="testimonials-cards-window">
//             <AnimatePresence mode="wait">
//               <motion.div
//                 key={currentPage}
//                 className="testimonials-cards-grid"
//                 initial={{ opacity: 0, x: 25 }}
//                 animate={{ opacity: 1, x: 0 }}
//                 exit={{ opacity: 0, x: -25 }}
//                 transition={{ duration: 0.35 }}
//               >
//                 {visibleTestimonials.map((item) => (
//                   <article
//                     className="testimonial-card"
//                     key={item.id}
//                   >
//                     <Quote className="testimonial-quote-icon" size={42} />

//                     <div className="testimonial-main">
//                       <div className="testimonial-customer-image">
//                         <img
//                           src={item.image}
//                           alt={item.name}
//                           loading="lazy"
//                         />
//                       </div>

//                       <div className="testimonial-review">
//                         <div
//                           className="testimonial-stars"
//                           aria-label={`${item.rating} out of 5 stars`}
//                         >
//                           {Array.from({ length: item.rating }).map(
//                             (_, index) => (
//                               <Star
//                                 key={index}
//                                 size={19}
//                                 fill="currentColor"
//                               />
//                             )
//                           )}
//                         </div>

//                         <p>“{item.review}”</p>
//                       </div>
//                     </div>

//                     <div className="testimonial-divider" />

//                     <div className="testimonial-customer-info">
//                       <div>
//                         <h3>{item.name}</h3>
//                         <span>
//                           {item.role}, {item.company}
//                         </span>
//                       </div>

//                       <span className="testimonial-customer-mark">
//                         RAJALAKSHMI
//                         <strong>AGENCY</strong>
//                       </span>
//                     </div>
//                   </article>
//                 ))}
//               </motion.div>
//             </AnimatePresence>
//           </div>

//           <button
//             type="button"
//             className="testimonial-arrow testimonial-arrow-right"
//             onClick={nextPage}
//             aria-label="Next testimonials"
//           >
//             <ArrowRight size={21} />
//           </button>
//         </div>

//         {/* Pagination */}
//         <div className="testimonials-pagination">
//           {Array.from({ length: totalPages }).map((_, index) => (
//             <button
//               type="button"
//               key={index}
//               className={`testimonial-dot ${
//                 currentPage === index ? "active" : ""
//               }`}
//               onClick={() => setCurrentPage(index)}
//               aria-label={`Show testimonial page ${index + 1}`}
//               aria-current={currentPage === index ? "page" : undefined}
//             />
//           ))}
//         </div>

//         {/* Statistics */}
//         <motion.div
//           className="testimonials-stats"
//           initial={{ opacity: 0, y: 25 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.6 }}
//         >
//           {statistics.map((stat) => {
//             const Icon = stat.icon;

//             return (
//               <div className="testimonial-stat" key={stat.label}>
//                 <Icon size={39} strokeWidth={1.7} />

//                 <div>
//                   <strong>{stat.value}</strong>
//                   <span>{stat.label}</span>
//                 </div>
//               </div>
//             );
//           })}
//         </motion.div>

//       </div>
//     </section>
//   );
// }

// export default Testimonials;



import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  MapPin,
  Quote,
  Star,
  ArrowUpRight,
  CakeSlice,
  Coffee,
  ChefHat,
} from "lucide-react";
import { Link } from "react-router-dom";

import "./Testimonials.css";

const testimonials = [
  {
    id: 1,
    name: "Customer Name 01",
    business: "Bakery Business",
    location: "Puducherry",
    role: "Bakery Owner",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=900&q=85",
    icon: CakeSlice,
    rating: 5,
    review:
      "Excellent product quality and consistent supply. The team has been supportive and helpful with our bakery ingredient requirements.",
  },
  {
    id: 2,
    name: "Customer Name 02",
    business: "Café Business",
    location: "Pondicherry",
    role: "Business Owner",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=900&q=85",
    icon: Coffee,
    rating: 5,
    review:
      "A wide range of bakery and confectionery ingredients under one roof. Great service, reliable support and a smooth ordering experience.",
  },
  {
    id: 3,
    name: "Customer Name 03",
    business: "Cake & Dessert Business",
    location: "Auroville",
    role: "Managing Partner",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=85",
    icon: ChefHat,
    rating: 5,
    review:
      "Quality products, trusted brands and helpful service. A dependable partner for our regular food ingredient requirements.",
  },
  {
    id: 4,
    name: "Customer Name 04",
    business: "Hospitality Business",
    location: "Puducherry",
    role: "Executive Chef",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=85",
    icon: ChefHat,
    rating: 5,
    review:
      "We value the product variety and consistent communication. Their team makes sourcing ingredients much easier for our business.",
  },
  {
    id: 5,
    name: "Customer Name 05",
    business: "Retail Bakery",
    location: "Puducherry",
    role: "Bakery Partner",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=85",
    icon: CakeSlice,
    rating: 5,
    review:
      "A useful product range and responsive support. We appreciate having a dependable supplier for our bakery operations.",
  },
  {
    id: 6,
    name: "Customer Name 06",
    business: "Food Service",
    location: "Pondicherry",
    role: "Food Business Owner",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=85",
    icon: Coffee,
    rating: 5,
    review:
      "Good product selection and helpful assistance whenever we need guidance. We look forward to continuing our partnership.",
  },
];

const CARDS_PER_PAGE = 3;

function Testimonials() {
  const [currentPage, setCurrentPage] = useState(0);

  const totalPages = Math.ceil(
    testimonials.length / CARDS_PER_PAGE
  );

  const visibleTestimonials = testimonials.slice(
    currentPage * CARDS_PER_PAGE,
    currentPage * CARDS_PER_PAGE + CARDS_PER_PAGE
  );

  const previousPage = () => {
    setCurrentPage(
      (page) => (page - 1 + totalPages) % totalPages
    );
  };

  const nextPage = () => {
    setCurrentPage((page) => (page + 1) % totalPages);
  };

  return (
    <section className="ra-testimonials">
      <div className="ra-testimonials-glow ra-testimonials-glow-one" />
      <div className="ra-testimonials-glow ra-testimonials-glow-two" />

      <div className="ra-testimonials-container">

        {/* HEADING */}
        <motion.div
          className="ra-testimonials-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
        >
          <div className="ra-testimonials-eyebrow">
            <span />
            TESTIMONIALS
            <span />
          </div>

          <h2>
            What Our <span>Customers Say</span>
          </h2>

          <p>
            Trusted by bakeries, cafés and food businesses across
            Pondicherry for quality products and reliable service.
          </p>
        </motion.div>

        {/* CAROUSEL */}
        <div className="ra-testimonials-carousel">

          <button
            type="button"
            className="ra-testimonial-arrow previous"
            onClick={previousPage}
            aria-label="Previous testimonials"
          >
            <ArrowLeft size={21} />
          </button>

          <div className="ra-testimonials-window">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentPage}
                className="ra-testimonials-grid"
                initial={{ opacity: 0, x: 35 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -35 }}
                transition={{ duration: 0.35 }}
              >
                {visibleTestimonials.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <motion.article
                      className="ra-testimonial-card"
                      key={item.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.5,
                        delay: index * 0.1,
                      }}
                    >
                      {/* CUSTOMER PHOTOGRAPH */}
                      <div className="ra-testimonial-photo">
                        <img
                          src={item.image}
                          alt={item.name}
                          loading="lazy"
                        />

                        <div className="ra-testimonial-photo-overlay" />

                        <span className="ra-testimonial-business-tag">
                          {item.business}
                        </span>
                      </div>

                      {/* FLOATING REVIEW */}
                      <div className="ra-testimonial-review-panel">
                        <Quote
                          className="ra-testimonial-quote"
                          size={39}
                          fill="currentColor"
                        />

                        <div
                          className="ra-testimonial-stars"
                          aria-label={`${item.rating} out of 5 stars`}
                        >
                          {Array.from(
                            { length: item.rating },
                            (_, starIndex) => (
                              <Star
                                key={starIndex}
                                size={19}
                                fill="currentColor"
                                strokeWidth={1.5}
                              />
                            )
                          )}
                        </div>

                        <p>“{item.review}”</p>

                        <div className="ra-testimonial-divider" />

                        {/* CUSTOMER DETAILS */}
                        <div className="ra-testimonial-customer">
                          <div className="ra-testimonial-customer-icon">
                            <Icon size={28} strokeWidth={1.7} />
                          </div>

                          <div className="ra-testimonial-customer-info">
                            <strong>{item.name}</strong>
                            <span>{item.role}</span>

                            <small>
                              <MapPin size={13} />
                              {item.location}
                            </small>
                          </div>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>

          <button
            type="button"
            className="ra-testimonial-arrow next"
            onClick={nextPage}
            aria-label="Next testimonials"
          >
            <ArrowRight size={21} />
          </button>
        </div>

        {/* PAGINATION */}
        <div className="ra-testimonials-pagination">
          {Array.from({ length: totalPages }, (_, index) => (
            <button
              type="button"
              key={index}
              className={
                currentPage === index ? "active" : ""
              }
              onClick={() => setCurrentPage(index)}
              aria-label={`Show testimonial page ${index + 1}`}
              aria-current={
                currentPage === index ? "page" : undefined
              }
            />
          ))}
        </div>

        {/* PARTNERSHIP CTA */}
        <motion.div
          className="ra-testimonials-cta"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="ra-testimonials-cta-decoration" />

          <div className="ra-testimonials-cta-image">
            <img
              src="https://images.unsplash.com/photo-1608198093002-ad4e005484a0?auto=format&fit=crop&w=600&q=85"
              alt="Fresh bakery ingredients"
              loading="lazy"
            />
          </div>

          <div className="ra-testimonials-cta-content">
            <span>LET'S GROW TOGETHER</span>

            <h3>
              Become Our Next
              <strong>Business Partner.</strong>
            </h3>

            <p>
              Discover trusted brands, quality ingredients and
              dependable supply support for your business.
            </p>
          </div>

          <Link
            to="/contact"
            className="ra-testimonials-cta-button"
          >
            Partner With Us Today
            <ArrowUpRight size={19} />
          </Link>
        </motion.div>

      </div>
    </section>
  );
}

export default Testimonials;
