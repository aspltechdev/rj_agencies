
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  MapPin,
  Truck,
  Warehouse,
  Package,
  Store,
  Navigation,
  Clock3,
  Handshake,
} from "lucide-react";
import { Link } from "react-router-dom";

import "./DistributionReach.css";
import reach from "../../assets/reach.png";

// Replace these sample areas with your actual delivery locations.
const serviceAreas = [
  { name: "Puducherry", type: "Primary distribution hub", x: 51, y: 51 },
  { name: "Auroville", type: "Business supply area", x: 68, y: 25 },
  { name: "Lawspet", type: "Local delivery area", x: 43, y: 31 },
  { name: "White Town", type: "Local delivery area", x: 29, y: 48 },
  { name: "Villianur", type: "Nearby supply area", x: 23, y: 74 },
  { name: "Ariyankuppam", type: "Nearby supply area", x: 75, y: 72 },
];

const services = [
  {
    icon: Truck,
    title: "Distribution Support",
    description:
      "Coordinated product supply for bakeries, cafés, retailers and food businesses.",
  },
  {
    icon: Package,
    title: "Product Availability",
    description:
      "Access to bakery essentials, food ingredients and trusted brand products.",
  },
  {
    icon: Store,
    title: "Business Partnerships",
    description:
      "Building relationships with businesses across our service areas.",
  },
  {
    icon: Handshake,
    title: "Dedicated Assistance",
    description:
      "A responsive team to help with product enquiries and supply requirements.",
  },
];

function DistributionReach() {
  const reduceMotion = useReducedMotion();

  const fadeUp = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduceMotion ? 0 : 0.65,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <section className="ra-reach-section">
      <div className="ra-reach-glow ra-reach-glow-one" />
      <div className="ra-reach-glow ra-reach-glow-two" />

      <div className="ra-reach-container">

        {/* SECTION HEADING */}
        <motion.div
          className="ra-reach-heading"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
        >
          <div className="ra-reach-eyebrow">
            <span />
            OUR DISTRIBUTION NETWORK
            <span />
          </div>

          <h2>
            Connecting Businesses
            <span>Across Pondicherry.</span>
          </h2>

          <p>
            Supporting bakeries, cafés, retailers and food businesses
            through dependable product supply and distribution
            coordination across our service areas.
          </p>
        </motion.div>

        {/* MAIN CONTENT */}
        <div className="ra-reach-layout">

          {/* LEFT: NETWORK MAP */}
          <motion.div
            className="ra-reach-map-card"
            initial={
              reduceMotion ? false : { opacity: 0, x: -35 }
            }
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75 }}
          >
            <div className="ra-reach-map-header">
              <div>
                <span className="ra-reach-map-kicker">
                  LOCAL DISTRIBUTION
                </span>
                <h3>Pondicherry & Nearby Areas</h3>
              </div>

              <div className="ra-reach-map-status">
                <span />
                Service Areas
              </div>
            </div>

            {/* SCHEMATIC NETWORK MAP */}
            <div className="ra-reach-map">
              <div className="ra-reach-map-grid" />

              <svg
                className="ra-reach-route-svg"
                viewBox="0 0 600 390"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient
                    id="raRouteGradient"
                    x1="0"
                    y1="0"
                    x2="1"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#69b8f5" />
                    <stop offset="100%" stopColor="#0875d1" />
                  </linearGradient>
                </defs>

                {serviceAreas.slice(1).map((area) => (
                  <line
                    key={area.name}
                    x1="306"
                    y1="199"
                    x2={area.x * 6}
                    y2={area.y * 3.9}
                    stroke="url(#raRouteGradient)"
                    strokeWidth="2"
                    strokeDasharray="6 7"
                    opacity="0.75"
                  />
                ))}

                <circle
                  cx="306"
                  cy="199"
                  r="75"
                  fill="none"
                  stroke="#1685d9"
                  strokeWidth="1"
                  strokeDasharray="3 8"
                  opacity="0.22"
                />
              </svg>

              {/* CENTRAL HUB */}
              <div
                className="ra-reach-hub"
                style={{ left: "51%", top: "51%" }}
              >
                <div className="ra-reach-hub-pulse" />
                <div className="ra-reach-hub-icon">
                  <Warehouse size={25} />
                </div>
                <span>Distribution Hub</span>
              </div>

              {/* LOCATION MARKERS */}
              {serviceAreas.map((area, index) => {
                if (index === 0) return null;

                return (
                  <div
                    className="ra-reach-location"
                    key={area.name}
                    style={{
                      left: `${area.x}%`,
                      top: `${area.y}%`,
                      "--pin-delay": `${index * 0.25}s`,
                    }}
                  >
                    <span className="ra-reach-pin">
                      <MapPin size={18} fill="currentColor" />
                    </span>
                    <span className="ra-reach-location-name">
                      {area.name}
                    </span>
                  </div>
                );
              })}

              <div className="ra-reach-map-caption">
                <Navigation size={14} />
                Pondicherry distribution network
              </div>
            </div>

            {/* LOCATION LIST */}
            <div className="ra-reach-area-list">
              {serviceAreas.map((area, index) => (
                <div className="ra-reach-area-item" key={area.name}>
                  <span className="ra-reach-area-dot" />
                  <div>
                    <strong>{area.name}</strong>
                    <span>{area.type}</span>
                  </div>
                </div>
              ))}
            </div>

            <p className="ra-reach-map-note">
              Illustrative service-area map. Actual delivery coverage
              and routes should be confirmed with our team.
            </p>
          </motion.div>

          {/* RIGHT: IMAGE AND BUSINESS INFORMATION */}
          <motion.div
            className="ra-reach-side"
            initial={
              reduceMotion ? false : { opacity: 0, x: 35 }
            }
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75 }}
          >
            <div className="ra-reach-image">
              <img
                src={reach}
                alt="Bakery ingredients and food products ready for distribution"
                loading="lazy"
              />

              <div className="ra-reach-image-overlay" />

              <div className="ra-reach-image-label">
                <span>RAJALAKSHMI AGENCY</span>
                <strong>Supplying Businesses. Building Partnerships.</strong>
              </div>
            </div>

            <div className="ra-reach-intro">
              <span className="ra-reach-intro-label">
                BUILT AROUND YOUR BUSINESS
              </span>

              <h3>
                Your Local Partner for
                <span>Food & Bakery Supply.</span>
              </h3>

              <p>
                From essential bakery ingredients to food and
                confectionery products, we help businesses source
                products from trusted brands with dedicated support.
              </p>
            </div>

            {/* SERVICE BENEFITS */}
            <div className="ra-reach-services">
              {services.map((service, index) => {
                const Icon = service.icon;

                return (
                  <motion.div
                    className="ra-reach-service"
                    key={service.title}
                    initial={
                      reduceMotion ? false : { opacity: 0, y: 15 }
                    }
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.45,
                      delay: reduceMotion ? 0 : index * 0.08,
                    }}
                  >
                    <div className="ra-reach-service-icon">
                      <Icon size={22} />
                    </div>

                    <div>
                      <strong>{service.title}</strong>
                      <span>{service.description}</span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* BOTTOM CTA */}
        <motion.div
          className="ra-reach-cta"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="ra-reach-cta-icon">
            <Clock3 size={28} />
          </div>

          <div className="ra-reach-cta-copy">
            <span>LOOKING FOR A SUPPLY PARTNER?</span>
            <h3>Let's Discuss Your Business Requirements.</h3>
            <p>
              Contact our team to check product availability and
              delivery coverage for your location.
            </p>
          </div>

          <Link to="/contact" className="ra-reach-cta-button">
            Enquire Now
            <ArrowRight size={19} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

export default DistributionReach;
