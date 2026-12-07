
// // import { useEffect, useState } from "react";
// // import { Link } from "react-router-dom";
// // import { motion, useReducedMotion } from "framer-motion";
// // import {
// //   ArrowUpRight,
// //   ArrowRight,
// //   Layers3,
// // } from "lucide-react";
// // import api from "../../services/api";
// // import "./ProductCategories.css";

// // const API_BASE = (import.meta.env.VITE_API_URL || "")
// //   .replace(/\/api\/?$/, "");

// // const getImageUrl = (image) => {
// //   if (!image) return "";

// //   if (image.startsWith("http")) return image;

// //   return `${API_BASE}${image.startsWith("/") ? "" : "/"}${image}`;
// // };

// // const ProductCategories = () => {
// //   const [categories, setCategories] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const reduceMotion = useReducedMotion();

// //   useEffect(() => {
// //     let mounted = true;

// //     const fetchCategories = async () => {
// //       try {
// //         const response = await api.get("/categories", {
// //           params: {
// //             status: "active",
// //             limit: 8,
// //           },
// //         });

// //         const result = response.data.data || [];

// //         if (mounted) {
// //           setCategories(
// //             result.filter((category) => category.isActive !== false)
// //           );
// //         }
// //       } catch (error) {
// //         console.error("Category loading error:", error);
// //       } finally {
// //         if (mounted) setLoading(false);
// //       }
// //     };

// //     fetchCategories();

// //     return () => {
// //       mounted = false;
// //     };
// //   }, []);

// //   const reveal = {
// //     hidden: {
// //       opacity: 0,
// //       y: reduceMotion ? 0 : 30,
// //     },
// //     visible: {
// //       opacity: 1,
// //       y: 0,
// //       transition: {
// //         duration: reduceMotion ? 0 : 0.7,
// //         ease: [0.22, 1, 0.36, 1],
// //       },
// //     },
// //   };

// //   return (
// //     <section className="ra-categories-section">
// //       <div className="ra-categories-container">

// //         {/* SECTION HEADER */}
// //         <motion.div
// //           className="ra-categories-header"
// //           initial="hidden"
// //           whileInView="visible"
// //           viewport={{ once: true, amount: 0.3 }}
// //           variants={reveal}
// //         >
// //           <div className="ra-categories-eyebrow">
// //             <span />
// //             EXPLORE OUR COLLECTION
// //           </div>

// //           <div className="ra-categories-heading-row">
// //             <div>
// //               <h2>
// //                 Discover Our
// //                 <br />
// //                 <span>Product Categories.</span>
// //               </h2>

// //               <p>
// //                 Explore our range of bakery ingredients, frozen foods
// //                 and quality products for your business.
// //               </p>
// //             </div>

// //             <Link
// //               to="/products"
// //               className="ra-categories-view-all"
// //             >
// //               View All Products
// //               <ArrowUpRight size={18} />
// //             </Link>
// //           </div>
// //         </motion.div>

// //         {/* LOADING */}
// //         {loading && (
// //           <div className="ra-categories-loading">
// //             <span />
// //             <span />
// //             <span />
// //             <span />
// //           </div>
// //         )}

// //         {/* EMPTY STATE */}
// //         {!loading && categories.length === 0 && (
// //           <div className="ra-categories-empty">
// //             <Layers3 size={35} />
// //             <h3>Categories Coming Soon</h3>
// //             <p>
// //               Our product collection is being updated.
// //               Please check back soon.
// //             </p>
// //           </div>
// //         )}

// //         {/* CATEGORY GRID */}
// //         {!loading && categories.length > 0 && (
// //           <div className="ra-categories-grid">
// //             {categories.slice(0, 8).map((category, index) => (
// //               <motion.div
// //                 key={category.id}
// //                 className="ra-category-card"
// //                 initial={{
// //                   opacity: 0,
// //                   y: reduceMotion ? 0 : 35,
// //                 }}
// //                 whileInView={{ opacity: 1, y: 0 }}
// //                 viewport={{ once: true, amount: 0.15 }}
// //                 transition={{
// //                   duration: reduceMotion ? 0 : 0.65,
// //                   delay: reduceMotion ? 0 : (index % 4) * 0.1,
// //                 }}
// //               >
// //                 <Link
// //                   to={`/products?category=${encodeURIComponent(category.slug)}`}
// //                   className="ra-category-card-link"
// //                 >
// //                   <div className="ra-category-image">
// //                     {category.image ? (
// //                       <img
// //                         src={getImageUrl(category.image)}
// //                         alt={category.name}
// //                         loading="lazy"
// //                       />
// //                     ) : (
// //                       <div className="ra-category-image-placeholder">
// //                         <Layers3 size={38} />
// //                       </div>
// //                     )}

// //                     <div className="ra-category-overlay" />

// //                     <span className="ra-category-number">
// //                       {String(index + 1).padStart(2, "0")}
// //                     </span>

// //                     <div className="ra-category-content">
// //                       <h3>{category.name}</h3>

// //                       {category.description && (
// //                         <p>{category.description}</p>
// //                       )}

// //                       <span className="ra-category-explore">
// //                         Explore Category
// //                         <span>
// //                           <ArrowUpRight size={17} />
// //                         </span>
// //                       </span>
// //                     </div>
// //                   </div>
// //                 </Link>
// //               </motion.div>
// //             ))}
// //           </div>
// //         )}

// //         {/* BOTTOM CTA */}
// //         <motion.div
// //           className="ra-categories-bottom"
// //           initial="hidden"
// //           whileInView="visible"
// //           viewport={{ once: true }}
// //           variants={reveal}
// //         >
// //           <div>
// //             <span>LOOKING FOR SOMETHING SPECIFIC?</span>
// //             <h3>Let's find the right products for your business.</h3>
// //           </div>

// //           <Link to="/contact">
// //             Enquire With Us
// //             <ArrowRight size={18} />
// //           </Link>
// //         </motion.div>

// //       </div>
// //     </section>
// //   );
// // };

// // export default ProductCategories;


// import React, { useEffect, useMemo, useState } from "react";
// import { motion } from "framer-motion";
// import {
//   ArrowRight,
//   ArrowUpRight,
//   Croissant,
//   CakeSlice,
//   Wheat,
//   Snowflake,
//   Milk,
//   Package,
//   LayoutGrid,
// } from "lucide-react";
// import { Link } from "react-router-dom";
// import api from "../../services/api";
// import "./ProductCategories.css";

// const categoryFallbacks = [
//   {
//     name: "Bakery Ingredients",
//     slug: "bakery-ingredients",
//     description: "Flours, mixes, yeast, improvers and essential baking ingredients.",
//     image:
//       "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=900&q=85",
//     icon: Croissant,
//   },
//   {
//     name: "Confectionery Ingredients",
//     slug: "confectionery-ingredients",
//     description: "Chocolates, compounds, fillings and ingredients for sweet creations.",
//     image:
//       "https://images.unsplash.com/photo-1511381939415-e44015466834?w=900&q=85",
//     icon: CakeSlice,
//   },
//   {
//     name: "Food Ingredients",
//     slug: "food-ingredients",
//     description: "Spices, sauces, seasonings and quality food essentials.",
//     image:
//       "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=900&q=85",
//     icon: Wheat,
//   },
//   {
//     name: "Frozen Foods",
//     slug: "frozen-foods",
//     description: "A wide selection of frozen fruits, vegetables and ready-to-cook products.",
//     image:
//       "https://images.unsplash.com/photo- frozen-placeholder",
//     icon: Snowflake,
//   },
//   {
//     name: "Dairy Products",
//     slug: "dairy-products",
//     description: "Butter, cream, cheese and essential dairy ingredients.",
//     image:
//       "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=900&q=85",
//     icon: Milk,
//   },
//   {
//     name: "Packaging Solutions",
//     slug: "packaging-solutions",
//     description: "Practical packaging essentials for bakeries and food businesses.",
//     image:
//       "https://images.unsplash.com/photo-1607166452427-7e4477079cb9?w=900&q=85",
//     icon: Package,
//   },
// ];

// const containerVariants = {
//   hidden: {},
//   visible: {
//     transition: { staggerChildren: 0.1 },
//   },
// };

// const cardVariants = {
//   hidden: { opacity: 0, y: 28 },
//   visible: {
//     opacity: 1,
//     y: 0,
//     transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
//   },
// };

// function ProductCatalogue() {
//   const [categories, setCategories] = useState(categoryFallbacks);
//   const [activeCategory, setActiveCategory] = useState("all");
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     let isMounted = true;

//     const fetchCategories = async () => {
//       try {
//         const response = await api.get("/categories", {
//           params: { status: "active", limit: 20 },
//         });

//         const result = response?.data?.data;

//         if (isMounted && Array.isArray(result) && result.length > 0) {
//           const mappedCategories = result.map((category, index) => {
//             const fallback =
//               categoryFallbacks.find(
//                 (item) =>
//                   item.slug === category.slug ||
//                   item.name.toLowerCase() === category.name?.toLowerCase()
//               ) || categoryFallbacks[index % categoryFallbacks.length];

//             return {
//               ...fallback,
//               ...category,
//               image: category.image
//                 ? category.image.startsWith("http")
//                   ? category.image
//                   : `${import.meta.env.VITE_API_URL?.replace(/\/api\/?$/, "") || ""}${category.image}`
//                 : fallback.image,
//             };
//           });

//           setCategories(mappedCategories);
//         }
//       } catch (error) {
//         console.error("Unable to load categories:", error);
//       } finally {
//         if (isMounted) setLoading(false);
//       }
//     };

//     fetchCategories();

//     return () => {
//       isMounted = false;
//     };
//   }, []);

//   const filteredCategories = useMemo(() => {
//     if (activeCategory === "all") return categories;

//     return categories.filter(
//       (category) => category.slug === activeCategory
//     );
//   }, [categories, activeCategory]);

//   const tabs = [
//     { label: "All Products", value: "all", icon: LayoutGrid },
//     ...categoryFallbacks.map((category) => ({
//       label: category.name,
//       value: category.slug,
//       icon: category.icon,
//     })),
//   ];

//   return (
//     <section className="catalogue-section">
//       <div className="catalogue-container">

//         {/* Section Heading */}
//         <motion.div
//           className="catalogue-heading"
//           initial={{ opacity: 0, y: 25 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true, amount: 0.3 }}
//           transition={{ duration: 0.65 }}
//         >
//           <span className="catalogue-eyebrow">
//             <span className="catalogue-eyebrow-line" />
//             OUR PRODUCT COLLECTION
//             <span className="catalogue-eyebrow-line" />
//           </span>

//           <h2>
//             Explore Our <span>Product Range</span>
//           </h2>

//           <p>
//             Discover quality ingredients and trusted food solutions
//             carefully selected for bakeries, businesses and food creators.
//           </p>
//         </motion.div>

//         {/* Category Navigation */}
//         <div className="catalogue-tabs">
//           {tabs.map((tab) => {
//             const Icon = tab.icon;

//             return (
//               <button
//                 key={tab.value}
//                 className={`catalogue-tab ${
//                   activeCategory === tab.value ? "active" : ""
//                 }`}
//                 onClick={() => setActiveCategory(tab.value)}
//               >
//                 <Icon size={16} strokeWidth={1.8} />
//                 <span>{tab.label}</span>
//               </button>
//             );
//           })}
//         </div>

//         {/* Category Cards */}
//         {loading ? (
//           <div className="catalogue-loading">
//             Loading product categories...
//           </div>
//         ) : (
//           <motion.div
//             className="catalogue-grid"
//             variants={containerVariants}
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true, amount: 0.15 }}
//           >
//             {filteredCategories.map((category, index) => {
//               const Icon = category.icon || Package;

//               return (
//                 <motion.div
//                   key={category.id || category.slug || index}
//                   variants={cardVariants}
//                   className="catalogue-card"
//                 >
//                   <Link
//                     to={`/products?category=${encodeURIComponent(
//                       category.slug || ""
//                     )}`}
//                     className="catalogue-card-link"
//                   >
//                     <div className="catalogue-image-wrap">
//                       <img
//                         src={category.image}
//                         alt={category.name}
//                         loading="lazy"
//                       />

//                       <div className="catalogue-image-overlay" />

//                       <span className="catalogue-card-icon">
//                         <Icon size={19} />
//                       </span>

//                       <span className="catalogue-card-arrow">
//                         <ArrowUpRight size={20} />
//                       </span>
//                     </div>

//                     <div className="catalogue-card-content">
//                       <div>
//                         <h3>{category.name}</h3>
//                         <p>
//                           {category.description ||
//                             "Explore our quality product collection."}
//                         </p>
//                       </div>

//                       <span className="catalogue-card-explore">
//                         Explore Collection <ArrowRight size={15} />
//                       </span>
//                     </div>

//                     <div className="catalogue-card-accent" />
//                   </Link>
//                 </motion.div>
//               );
//             })}
//           </motion.div>
//         )}

//         {/* View All */}
//         <motion.div
//           className="catalogue-footer"
//           initial={{ opacity: 0, y: 15 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.5 }}
//         >
//           <span />
//           <Link to="/products" className="catalogue-view-all">
//             View All Products <ArrowRight size={18} />
//           </Link>
//           <span />
//         </motion.div>

//       </div>
//     </section>
//   );
// }

// export default ProductCatalogue;


import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Croissant,
  CakeSlice,
  Wheat,
  Milk,
  Snowflake,
  Package,
} from "lucide-react";
import { Link } from "react-router-dom";

import api from "../../services/api";
import "./ProductCategories.css";

const API_BASE = (
  import.meta.env.VITE_API_URL || "http://localhost:5177/api"
).replace(/\/api\/?$/, "");

const categoryFallbacks = [
  {
    name: "Bakery Ingredients",
    slug: "bakery-ingredients",
    description: "Essential ingredients for professional baking.",
    image:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=900&q=85",
    icon: Croissant,
  },
  {
    name: "Chocolates & Cocoa",
    slug: "chocolates-cocoa",
    description: "Chocolate, cocoa and confectionery essentials.",
    image:
      "https://images.unsplash.com/photo-1511381939415-e44015466834?w=900&q=85",
    icon: CakeSlice,
  },
  {
    name: "Creams & Toppings",
    slug: "creams-toppings",
    description: "Creams and toppings for delicious creations.",
    image:
      "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=900&q=85",
    icon: CakeSlice,
  },
  {
    name: "Dairy Products",
    slug: "dairy-products",
    description: "Butter, milk, cheese and dairy ingredients.",
    image:
      "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=900&q=85",
    icon: Milk,
  },
  {
    name: "Dessert Solutions",
    slug: "dessert-solutions",
    description: "Products and ingredients for dessert makers.",
    image:
      "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=900&q=85",
    icon: Snowflake,
  },
  {
    name: "Food Ingredients",
    slug: "food-ingredients",
    description: "Quality ingredients for everyday food businesses.",
    image:
      "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=900&q=85",
    icon: Wheat,
  },
];

const getImageUrl = (image) => {
  if (!image) return "";

  if (/^https?:\/\//i.test(image)) return image;

  return `${API_BASE}${image.startsWith("/") ? "" : "/"}${image}`;
};

const ProductCategories = () => {
  const [categories, setCategories] = useState(categoryFallbacks);
  const [loading, setLoading] = useState(true);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    let mounted = true;

    const fetchCategories = async () => {
      try {
        const response = await api.get("/categories", {
          params: {
            status: "active",
            limit: 20,
          },
        });

        const result = response?.data?.data;

        const categoryList = Array.isArray(result)
          ? result
          : result?.categories || [];

        if (mounted && categoryList.length > 0) {
          const mappedCategories = categoryList
            .filter((category) => category.isActive !== false)
            .map((category) => {
              const fallback = categoryFallbacks.find(
                (item) =>
                  item.slug === category.slug ||
                  item.name.toLowerCase() ===
                    category.name?.toLowerCase()
              );

              return {
                ...fallback,
                ...category,
                image: category.image
                  ? getImageUrl(category.image)
                  : fallback?.image || "",
                icon: fallback?.icon || Package,
              };
            });

          setCategories(mappedCategories);
        }
      } catch (error) {
        console.error("Unable to load product categories:", error);
      } finally {
        if (mounted) setLoading(false);
      }
    };

    fetchCategories();

    return () => {
      mounted = false;
    };
  }, []);

  const reveal = {
    hidden: {
      opacity: 0,
      y: reduceMotion ? 0 : 25,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduceMotion ? 0 : 0.7,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: reduceMotion ? 0 : 30,
    },
    visible: (index) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: reduceMotion ? 0 : 0.6,
        delay: reduceMotion ? 0 : index * 0.08,
      },
    }),
  };

  return (
    <section className="ra-products-section">
      <div className="ra-products-decoration ra-products-decoration-top" />
      <div className="ra-products-decoration ra-products-decoration-bottom" />

      <div className="ra-products-container">

        {/* SECTION HEADING */}
        <motion.div
          className="ra-products-heading"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <div className="ra-products-eyebrow">
            <span />
            OUR PRODUCTS
            <span />
          </div>

          <h2>
            A Wide Range of{" "}
            <span>Food & Bakery Products.</span>
          </h2>

          <p>
            From bakery essentials to dairy, dessert solutions and more,
            we offer a comprehensive range of quality products for your
            business needs.
          </p>
        </motion.div>

        {/* CATEGORY GRID */}
        {loading ? (
          <div className="ra-products-loading">
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>
        ) : categories.length > 0 ? (
          <motion.div
            className="ra-products-grid"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
          >
            {categories.slice(0, 6).map((category, index) => {
              const Icon = category.icon || Package;

              return (
                <motion.div
                  className="ra-product-category"
                  key={category.id || category.slug || index}
                  custom={index}
                  variants={cardVariants}
                >
                  <Link
                    to={`/products?category=${encodeURIComponent(
                      category.slug || ""
                    )}`}
                    className="ra-product-category-link"
                  >
                    <div className="ra-product-category-image">
                      {category.image ? (
                        <img
                          src={category.image}
                          alt={category.name}
                          loading="lazy"
                        />
                      ) : (
                        <div className="ra-product-category-placeholder">
                          <Icon size={42} />
                        </div>
                      )}

                      <div className="ra-product-image-overlay" />

                      <span className="ra-product-image-arrow">
                        <ArrowUpRight size={20} />
                      </span>
                    </div>

                    <div className="ra-product-category-content">
                      <div className="ra-product-category-icon">
                        <Icon size={23} strokeWidth={1.8} />
                      </div>

                      <h3>{category.name}</h3>

                      <p>
                        {category.description ||
                          "Explore our quality product collection."}
                      </p>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        ) : (
          <div className="ra-products-empty">
            <Package size={34} />
            <h3>Product Categories Coming Soon</h3>
            <p>Our product collection is being updated.</p>
          </div>
        )}

        {/* BOTTOM CTA */}
        <motion.div
          className="ra-products-footer"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <Link to="/products" className="ra-products-view-all">
            Explore All Products
            <ArrowRight size={20} />
          </Link>
        </motion.div>
      </div>

      {/* DECORATIVE BOTTOM WAVE */}
      <div className="ra-products-bottom-wave">
        <svg
          viewBox="0 0 1440 140"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0,65 C220,10 390,135 650,75 C920,15 1120,20 1440,0 L1440,140 L0,140 Z"
            fill="rgba(105,184,245,0.13)"
          />
          <path
            d="M0,95 C260,30 430,145 720,90 C1000,40 1190,45 1440,25 L1440,140 L0,140 Z"
            fill="rgba(50,153,237,0.10)"
          />
        </svg>
      </div>
    </section>
  );
};

export default ProductCategories;
