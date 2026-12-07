
// import React, { useEffect, useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import {
//   ArrowLeft,
//   ArrowRight,
//   BadgeCheck,
//   Box,
//   Store,
//   Handshake,
// } from "lucide-react";
// import { Link } from "react-router-dom";
// import api from "../../services/api";
// import "./BrandsShowcase.css";

// const fallbackBrands = [
//   { id: "1", name: "Puratos", tagline: "Food Innovation" },
//   { id: "2", name: "Callebaut", tagline: "Belgian Chocolate" },
//   { id: "3", name: "Anchor", tagline: "Quality Since 1888" },
//   { id: "4", name: "Fleischmann", tagline: "Baking Essentials" },
//   { id: "5", name: "Lesaffre", tagline: "Baking With Passion" },
//   { id: "6", name: "Rich's", tagline: "Simply Great Desserts" },
//   { id: "7", name: "Millac", tagline: "Professional Dairy" },
//   { id: "8", name: "Dawn", tagline: "Baking Solutions" },
// ];

// const stats = [
//   {
//     value: "25+",
//     label: "Trusted Brands",
//     icon: BadgeCheck,
//   },
//   {
//     value: "500+",
//     label: "Products",
//     icon: Box,
//   },
//   {
//     value: "1,000+",
//     label: "Business Customers",
//     icon: Store,
//   },
//   {
//     value: "Long-Term",
//     label: "Brand Partnerships",
//     icon: Handshake,
//   },
// ];

// const getLogoUrl = (logo) => {
//   if (!logo) return null;
//   if (logo.startsWith("http")) return logo;

//   const baseURL =
//     import.meta.env.VITE_API_URL?.replace(/\/api\/?$/, "") || "";

//   return `${baseURL}${logo}`;
// };

// function TrustedBrands() {
//   const [brands, setBrands] = useState(fallbackBrands);
//   const [currentPage, setCurrentPage] = useState(0);
//   const [loading, setLoading] = useState(true);

//   const visibleCount = 6;
//   const totalPages = Math.max(
//     1,
//     Math.ceil(brands.length / visibleCount)
//   );

//   useEffect(() => {
//     let isMounted = true;

//     const fetchBrands = async () => {
//       try {
//         const response = await api.get("/brands", {
//           params: {
//             status: "active",
//             limit: 30,
//           },
//         });

//         const result = response?.data?.data;

//         if (isMounted && Array.isArray(result) && result.length > 0) {
//           setBrands(result);
//         }
//       } catch (error) {
//         console.error("Unable to load trusted brands:", error);
//       } finally {
//         if (isMounted) setLoading(false);
//       }
//     };

//     fetchBrands();

//     return () => {
//       isMounted = false;
//     };
//   }, []);

//   useEffect(() => {
//     setCurrentPage((page) => Math.min(page, totalPages - 1));
//   }, [totalPages]);

//   const nextPage = () => {
//     setCurrentPage((page) => (page + 1) % totalPages);
//   };

//   const previousPage = () => {
//     setCurrentPage((page) => (page - 1 + totalPages) % totalPages);
//   };

//   const visibleBrands = brands.slice(
//     currentPage * visibleCount,
//     currentPage * visibleCount + visibleCount
//   );

//   return (
//     <section className="trusted-section">
//       <div className="trusted-container">

//         {/* Heading and visual */}
//         <div className="trusted-hero">
//           <motion.div
//             className="trusted-hero-content"
//             initial={{ opacity: 0, x: -30 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.65 }}
//           >
//             <span className="trusted-eyebrow">
//               <span />
//               OUR BRAND PARTNERS
//             </span>

//             <h2>
//               Trusted Brands <span>We Work With.</span>
//             </h2>

//             <p>
//               Partnering with leading and globally recognised brands
//               to bring you high-quality and reliable food and bakery
//               solutions.
//             </p>
//           </motion.div>

//           <motion.div
//             className="trusted-hero-image"
//             initial={{ opacity: 0, scale: 0.96 }}
//             whileInView={{ opacity: 1, scale: 1 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.8 }}
//           >
//             <img
//               src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=1100&q=85"
//               alt="Bakery ingredients and baking essentials"
//               loading="lazy"
//             />
//           </motion.div>
//         </div>

//         {/* Brand carousel */}
//         <div className="trusted-carousel-area">
//           <button
//             type="button"
//             className="trusted-arrow trusted-arrow-left"
//             onClick={previousPage}
//             aria-label="Previous brands"
//             disabled={loading || totalPages <= 1}
//           >
//             <ArrowLeft size={21} />
//           </button>

//           <div className="trusted-brand-window">
//             <AnimatePresence mode="wait">
//               <motion.div
//                 key={currentPage}
//                 className="trusted-brand-grid"
//                 initial={{ opacity: 0, x: 25 }}
//                 animate={{ opacity: 1, x: 0 }}
//                 exit={{ opacity: 0, x: -25 }}
//                 transition={{ duration: 0.3 }}
//               >
//                 {visibleBrands.map((brand) => (
//                   <Link
//                     to={`/brands/${brand.slug || brand.id}`}
//                     className="trusted-brand-card"
//                     key={brand.id}
//                   >
//                     <div className="trusted-brand-logo">
//                       {brand.logo ? (
//                         <img
//                           src={getLogoUrl(brand.logo)}
//                           alt={`${brand.name} logo`}
//                           loading="lazy"
//                         />
//                       ) : (
//                         <div className="trusted-brand-wordmark">
//                           <span>{brand.name}</span>
//                           <small>
//                             {brand.tagline || "Trusted Brand Partner"}
//                           </small>
//                         </div>
//                       )}
//                     </div>
//                   </Link>
//                 ))}
//               </motion.div>
//             </AnimatePresence>
//           </div>

//           <button
//             type="button"
//             className="trusted-arrow trusted-arrow-right"
//             onClick={nextPage}
//             aria-label="Next brands"
//             disabled={loading || totalPages <= 1}
//           >
//             <ArrowRight size={21} />
//           </button>
//         </div>

//         {/* Pagination */}
//         <div className="trusted-pagination">
//           {Array.from({ length: totalPages }).map((_, index) => (
//             <button
//               type="button"
//               key={index}
//               className={`trusted-dot ${
//                 currentPage === index ? "active" : ""
//               }`}
//               onClick={() => setCurrentPage(index)}
//               aria-label={`Show brand page ${index + 1}`}
//               aria-current={currentPage === index ? "page" : undefined}
//             />
//           ))}
//         </div>

//         {/* Statistics */}
//         <motion.div
//           className="trusted-stats"
//           initial={{ opacity: 0, y: 25 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.6 }}
//         >
//           {stats.map((stat) => {
//             const Icon = stat.icon;

//             return (
//               <div className="trusted-stat" key={stat.label}>
//                 <Icon size={43} strokeWidth={1.6} />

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

// export default TrustedBrands;


import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  Boxes,
  Truck,
  Handshake,
} from "lucide-react";
import { Link } from "react-router-dom";
import api from "../../services/api";
import "./BrandsShowcase.css";

// Website domains used to retrieve fallback brand icons.
// Uploaded brand logos from your admin panel take priority.
const fallbackBrands = [
  {
    id: "1",
    name: "Puratos",
    tagline: "Food Innovation",
    domain: "puratos.com",
  },
  {
    id: "2",
    name: "Callebaut",
    tagline: "Belgian Chocolate",
    domain: "callebaut.com",
  },
  {
    id: "3",
    name: "Anchor",
    tagline: "Quality Dairy",
    domain: "anchorfoodprofessionals.com",
  },
  {
    id: "4",
    name: "Fleischmann",
    tagline: "Baking Essentials",
    domain: "fleischmannsyeast.com",
  },
  {
    id: "5",
    name: "Lesaffre",
    tagline: "Baking With Passion",
    domain: "lesaffre.com",
  },
  {
    id: "6",
    name: "Rich's",
    tagline: "Simply Great Desserts",
    domain: "richs.com",
  },
  {
    id: "7",
    name: "Millac",
    tagline: "Professional Dairy",
    domain: "millac.com",
  },
  {
    id: "8",
    name: "Dawn",
    tagline: "Baking Solutions",
    domain: "dawnfoods.com",
  },
];

const benefits = [
  {
    icon: BadgeCheck,
    title: "Trusted Brands",
    subtitle: "Quality brand partnerships",
  },
  {
    icon: Boxes,
    title: "Diverse Portfolio",
    subtitle: "Products across categories",
  },
  {
    icon: Truck,
    title: "Reliable Distribution",
    subtitle: "Business-focused supply",
  },
  {
    icon: Handshake,
    title: "Strong Partnerships",
    subtitle: "Relationships built on trust",
  },
];

const getLogoUrl = (logo) => {
  if (!logo) return null;

  if (/^https?:\/\//i.test(logo)) return logo;

  const baseURL =
    import.meta.env.VITE_API_URL?.replace(/\/api\/?$/, "") || "";

  return `${baseURL}${logo.startsWith("/") ? "" : "/"}${logo}`;
};

const getFallbackLogoUrl = (brand) => {
  if (!brand.domain) return null;

  return `https://www.google.com/s2/favicons?domain=${brand.domain}&sz=256`;
};

const getBrandRoute = (brand) =>
  `/brands/${brand.slug || brand.id}`;

function BrandsShowcase() {
  const [brands, setBrands] = useState(fallbackBrands);
  const [loading, setLoading] = useState(true);
  const [failedLogos, setFailedLogos] = useState({});

  useEffect(() => {
    let isMounted = true;

    const fetchBrands = async () => {
      try {
        const response = await api.get("/brands", {
          params: {
            status: "active",
            limit: 8,
          },
        });

        const result = response?.data?.data;

        const brandList = Array.isArray(result)
          ? result
          : result?.brands || response?.data?.brands || [];

        if (isMounted && brandList.length > 0) {
          setBrands(brandList);
        }
      } catch (error) {
        console.error("Unable to load brands:", error);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchBrands();

    return () => {
      isMounted = false;
    };
  }, []);

  const handleLogoError = (brandId) => {
    setFailedLogos((previous) => ({
      ...previous,
      [brandId]: true,
    }));
  };

  return (
    <section className="ra-brands-section">
      <div className="ra-brands-container">

        {/* SECTION HEADING */}
        <motion.div
          className="ra-brands-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
        >
          <span className="ra-brands-eyebrow">
            <span />
            OUR BRANDS
            <span />
          </span>

          <h2>
            Bringing Trusted Brands{" "}
            <span>Together.</span>
          </h2>

          <p>
            A curated portfolio of leading and well-loved brands,
            distributed with trust and care.
          </p>
        </motion.div>

        {/* BRAND GRID */}
        <motion.div
          className="ra-brands-grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.07,
              },
            },
          }}
        >
          {brands.slice(0, 8).map((brand) => {
            const uploadedLogo = getLogoUrl(brand.logo);
            const fallbackLogo = getFallbackLogoUrl(brand);
            const logo = uploadedLogo || fallbackLogo;
            const showWordmark =
              !logo || failedLogos[brand.id];

            return (
              <motion.div
                key={brand.id}
                className="ra-brand-grid-item"
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.45 },
                  },
                }}
              >
                <Link
                  to={getBrandRoute(brand)}
                  className="ra-brand-logo-card"
                  aria-label={`Explore ${brand.name}`}
                >
                  <div className="ra-brand-logo-area">
                    {!showWordmark ? (
                      <img
                        src={logo}
                        alt={`${brand.name} logo`}
                        loading="lazy"
                        onError={() => handleLogoError(brand.id)}
                      />
                    ) : (
                      <div className="ra-brand-wordmark">
                        {brand.name}
                      </div>
                    )}
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>

        {/* LOADING MESSAGE */}
        {loading && (
          <p className="ra-brands-loading">
            Loading brand portfolio...
          </p>
        )}

        {/* VIEW ALL */}
        <motion.div
          className="ra-brands-footer"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Link to="/brands" className="ra-brands-view-all">
            View All Brands
            <ArrowRight size={19} />
          </Link>
        </motion.div>
      </div>

      {/* CORPORATE BENEFITS STRIP */}
      <div className="ra-brands-benefits">
        <div className="ra-brands-benefits-inner">
          {benefits.map((item) => {
            const Icon = item.icon;

            return (
              <div
                className="ra-brands-benefit"
                key={item.title}
              >
                <div className="ra-brands-benefit-icon">
                  <Icon size={27} strokeWidth={1.7} />
                </div>

                <div>
                  <strong>{item.title}</strong>
                  <span>{item.subtitle}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default BrandsShowcase;
