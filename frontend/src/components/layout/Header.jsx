
// import { useEffect, useState } from "react";
// import { Link, NavLink, useLocation } from "react-router-dom";
// import {
//   Menu,
//   X,
//   ArrowUpRight,
// } from "lucide-react";
// import { motion, AnimatePresence } from "framer-motion";
// import "./Header.css";
// import logo from "../../assets/logo.png";

// const navigation = [
//   { label: "Home", path: "/" },
//   { label: "About Us", path: "/about" },
//   { label: "Products", path: "/products" },
//   { label: "Brands", path: "/brands" },
//   { label: "Gallery", path: "/gallery" },
//   { label: "Contact", path: "/contact" },
// ];

// const Header = () => {
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [scrolled, setScrolled] = useState(false);

//   const location = useLocation();

//   // Header scroll effect
//   useEffect(() => {
//     const handleScroll = () => {
//       setScrolled(window.scrollY > 30);
//     };

//     handleScroll();

//     window.addEventListener("scroll", handleScroll, {
//       passive: true,
//     });

//     return () => {
//       window.removeEventListener("scroll", handleScroll);
//     };
//   }, []);

//   // Close mobile menu on route change
//   useEffect(() => {
//     setMenuOpen(false);
//   }, [location.pathname, location.search]);

//   // Lock background scroll when mobile menu is open
//   useEffect(() => {
//     document.body.style.overflow = menuOpen ? "hidden" : "";

//     return () => {
//       document.body.style.overflow = "";
//     };
//   }, [menuOpen]);

//   // Escape key closes menu
//   useEffect(() => {
//     const handleEscape = (event) => {
//       if (event.key === "Escape") {
//         setMenuOpen(false);
//       }
//     };

//     window.addEventListener("keydown", handleEscape);

//     return () => {
//       window.removeEventListener("keydown", handleEscape);
//     };
//   }, []);

//   const closeMenu = () => setMenuOpen(false);

//   return (
//     <header className={`ra-header ${scrolled ? "is-scrolled" : ""}`}>
//       <div className="ra-header-inner">

//         {/* COMPANY LOGO */}
//         <Link
//           to="/"
//           className="ra-brand"
//           onClick={closeMenu}
//           aria-label="Rajalakshmi Agency Home"
//         >
//           <img
//             src={logo}
//             alt="Rajalakshmi Agency"
//             className="ra-brand-logo"
//           />
//         </Link>

//         {/* DESKTOP NAVIGATION */}
//         <nav
//           className="ra-desktop-nav"
//           aria-label="Main navigation"
//         >
//           {navigation.map((item) => (
//             <NavLink
//               key={item.path}
//               to={item.path}
//               end={item.path === "/"}
//               className={({ isActive }) =>
//                 `ra-nav-link ${isActive ? "active" : ""}`
//               }
//             >
//               {item.label}
//             </NavLink>
//           ))}
//         </nav>

//         {/* HEADER ACTIONS */}
//         <div className="ra-header-actions">
//           <Link to="/contact" className="ra-header-cta">
//             <span>Enquire Now</span>
//             <ArrowUpRight size={17} />
//           </Link>

//           <button
//             type="button"
//             className={`ra-menu-toggle ${menuOpen ? "is-open" : ""}`}
//             aria-label={menuOpen ? "Close menu" : "Open menu"}
//             aria-expanded={menuOpen}
//             aria-controls="ra-mobile-menu"
//             onClick={() => setMenuOpen((previous) => !previous)}
//           >
//             {menuOpen ? <X size={23} /> : <Menu size={23} />}
//           </button>
//         </div>
//       </div>

//       {/* MOBILE NAVIGATION */}
//       <AnimatePresence initial={false}>
//         {menuOpen && (
//           <motion.div
//             id="ra-mobile-menu"
//             className="ra-mobile-menu"
//             initial={{
//               opacity: 0,
//               height: 0,
//               y: -10,
//             }}
//             animate={{
//               opacity: 1,
//               height: "auto",
//               y: 0,
//             }}
//             exit={{
//               opacity: 0,
//               height: 0,
//               y: -10,
//             }}
//             transition={{
//               duration: 0.3,
//               ease: [0.22, 1, 0.36, 1],
//             }}
//           >
//             <nav
//               className="ra-mobile-nav"
//               aria-label="Mobile navigation"
//             >
//               {navigation.map((item, index) => (
//                 <motion.div
//                   key={item.path}
//                   initial={{ opacity: 0, x: -15 }}
//                   animate={{ opacity: 1, x: 0 }}
//                   transition={{
//                     delay: index * 0.045,
//                     duration: 0.3,
//                   }}
//                 >
//                   <NavLink
//                     to={item.path}
//                     end={item.path === "/"}
//                     className={({ isActive }) =>
//                       `ra-mobile-link ${isActive ? "active" : ""}`
//                     }
//                     onClick={closeMenu}
//                   >
//                     <span>{item.label}</span>
//                     <ArrowUpRight size={17} />
//                   </NavLink>
//                 </motion.div>
//               ))}
//             </nav>

//             <Link
//               to="/contact"
//               className="ra-mobile-cta"
//               onClick={closeMenu}
//             >
//               Enquire Now
//               <ArrowUpRight size={18} />
//             </Link>

//             <div className="ra-mobile-footer">
//               <span>RAJALAKSHMI AGENCY</span>
//               <span>Quality • Trust • Excellence</span>
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </header>
//   );
// };

// export default Header;


import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  Menu,
  X,
  ArrowUpRight,
  Search,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

import "./Header.css";
import logo from "../../assets/logo.png";

const navigation = [
  { label: "Home", path: "/" },
  { label: "About Us", path: "/about" },
  { label: "Our Brands", path: "/brands" },
  { label: "Products", path: "/products" },
  { label: "Gallery", path: "/gallery" },
  { label: "Contact", path: "/contact" },
];

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`ra-header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="ra-header-inner">

        {/* BRAND LOGO */}
        <Link
          to="/"
          className="ra-brand"
          onClick={closeMenu}
          aria-label="Rajalakshmi Agency Home"
        >
          <img
            src={logo}
            alt="Rajalakshmi Agency"
            className="ra-brand-logo"
          />
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="ra-desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `ra-nav-link ${isActive ? "active" : ""}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* HEADER ACTIONS */}
        <div className="ra-header-actions">
          <Link to="/contact" className="ra-header-cta">
            <span>Enquire Now</span>
            <ArrowUpRight size={17} />
          </Link>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            className="ra-menu-toggle"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="ra-mobile-menu"
            onClick={() => setMenuOpen((previous) => !previous)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence initial={false}>
        {menuOpen && (
          <>
            <motion.div
              className="ra-mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMenu}
            />

            <motion.div
              id="ra-mobile-menu"
              className="ra-mobile-menu"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{
                duration: 0.25,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <nav className="ra-mobile-nav" aria-label="Mobile navigation">
                {navigation.map((item, index) => (
                  <motion.div
                    key={item.path}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.04 }}
                  >
                    <NavLink
                      to={item.path}
                      end={item.path === "/"}
                      className={({ isActive }) =>
                        `ra-mobile-link ${isActive ? "active" : ""}`
                      }
                      onClick={closeMenu}
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight size={18} />
                    </NavLink>
                  </motion.div>
                ))}
              </nav>

              <Link
                to="/contact"
                className="ra-mobile-cta"
                onClick={closeMenu}
              >
                Enquire Now
                <ArrowUpRight size={18} />
              </Link>

              <div className="ra-mobile-footer">
                <img src={logo} alt="Rajalakshmi Agency" />
                <span>Quality • Trust • Excellence</span>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
