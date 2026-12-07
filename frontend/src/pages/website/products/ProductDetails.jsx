
import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Package,
  Truck,
  ShieldCheck,
  Headset,
  ChevronRight,
  MessageCircle,
  Boxes
} from "lucide-react";

import {
  USE_MOCK_PRODUCTS,
  mockBrands,
  mockCategories,
  mockProducts,
} from "../../../data/mockProducts";

import "./ProductDetails.css";

const API_BASE = (
  import.meta.env.VITE_API_URL || "http://localhost:5177/api"
).replace(/\/api\/?$/, "");

const getImageUrl = (image) => {
  if (!image) return "";

  const path =
    typeof image === "string"
      ? image
      : image.url || image.path || image.image || image.imageUrl;

  if (!path) return "";

  if (path.startsWith("http") || path.startsWith("data:")) {
    return path;
  }

  return `${API_BASE}${path.startsWith("/") ? "" : "/"}${path}`;
};

const getProductImage = (product) => {
  if (product?.images?.length) {
    const primary =
      product.images.find((image) => image.isPrimary) ||
      product.images[0];

    return getImageUrl(primary);
  }

  return getImageUrl(
    product?.image || product?.thumbnail || product?.imageUrl
  );
};

const getAvailability = (product) => {
  if (typeof product?.availability === "boolean") {
    return product.availability;
  }

  if (typeof product?.isAvailable === "boolean") {
    return product.isAvailable;
  }

  const status = String(product?.status || "").toLowerCase();

  return !["out_of_stock", "out-of-stock", "unavailable"].includes(status);
};

function ProductDetails() {
  const { slug } = useParams();

  // Mock data is used until the API is connected.
  // When USE_MOCK_PRODUCTS becomes false, replace this array
  // with your fetched product catalogue.
  const products = USE_MOCK_PRODUCTS ? mockProducts : mockProducts;
  const brands = USE_MOCK_PRODUCTS ? mockBrands : mockBrands;
  const categories = USE_MOCK_PRODUCTS
    ? mockCategories
    : mockCategories;

  const product = useMemo(
    () =>
      products.find(
        (item) =>
          item.slug === slug ||
          item.id === slug
      ),
    [products, slug]
  );

  const brand = useMemo(() => {
    if (!product) return null;

    return (
      brands.find(
        (item) =>
          item.id === product.brandId ||
          item.slug === product.brandId
      ) ||
      product.brand ||
      null
    );
  }, [product, brands]);

  const category = useMemo(() => {
    if (!product) return null;

    return (
      categories.find(
        (item) =>
          item.id === product.categoryId ||
          item.slug === product.categoryId
      ) ||
      product.category ||
      null
    );
  }, [product, categories]);

  const relatedProducts = useMemo(() => {
    if (!product) return [];

    return products
      .filter(
        (item) =>
          item.id !== product.id &&
          (item.brandId === product.brandId ||
            item.categoryId === product.categoryId)
      )
      .slice(0, 4);
  }, [products]);

  if (!product) {
    return (
      <main className="rpdetail-page">
        <div className="rpdetail-not-found">
          <Package size={50} />
          <h1>Product Not Found</h1>
          <p>
            This product may have been removed or is currently unavailable.
          </p>
          <Link to="/products" className="rpdetail-primary-button">
            <ArrowLeft size={18} />
            Back to Products
          </Link>
        </div>
      </main>
    );
  }

  const image = getProductImage(product);
  const available = getAvailability(product);

  const enquiryMessage = encodeURIComponent(
    `Hello Rajalakshmi Agency, I would like to enquire about ${product.name}${brand?.name ? ` from ${brand.name}` : ""}. Please share the product details and availability.`
  );

  return (
    <main className="rpdetail-page">

      {/* BREADCRUMB */}
      <div className="rpdetail-breadcrumb-wrap">
        <div className="rpdetail-container">
          <nav className="rpdetail-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={14} />
            <Link to="/products">Products</Link>
            <ChevronRight size={14} />
            {brand && (
              <>
                <span>{brand.name}</span>
                <ChevronRight size={14} />
              </>
            )}
            <strong>{product.name}</strong>
          </nav>
        </div>
      </div>

      {/* PRODUCT OVERVIEW */}
      <section className="rpdetail-overview">
        <div className="rpdetail-container">
          <Link to="/products" className="rpdetail-back-link">
            <ArrowLeft size={16} />
            Back to Product Catalogue
          </Link>

          <div className="rpdetail-main-grid">

            {/* PRODUCT IMAGE */}
            <motion.div
              className="rpdetail-gallery"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65 }}
            >
              <div className="rpdetail-image-stage">
                <div className="rpdetail-image-glow" />

                {image ? (
                  <img
                    src={image}
                    alt={product.name}
                    className="rpdetail-main-image"
                  />
                ) : (
                  <div className="rpdetail-image-placeholder">
                    <Package size={65} />
                    <span>Product Image</span>
                  </div>
                )}

                <span
                  className={`rpdetail-availability ${
                    available ? "available" : "unavailable"
                  }`}
                >
                  <span />
                  {available ? "Available" : "Out of Stock"}
                </span>
              </div>

              <div className="rpdetail-image-note">
                <ShieldCheck size={17} />
                <span>Product information for business enquiries</span>
              </div>
            </motion.div>

            {/* PRODUCT INFORMATION */}
            <motion.div
              className="rpdetail-information"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65, delay: 0.1 }}
            >
              <div className="rpdetail-product-meta">
                {brand?.name && (
                  <span className="rpdetail-brand-label">
                    {brand.name}
                  </span>
                )}

                {category?.name && (
                  <span className="rpdetail-category-label">
                    {category.name}
                  </span>
                )}
              </div>

              <h1>{product.name}</h1>

              <p className="rpdetail-description">
                {product.description ||
                  "Discover professional quality ingredients and product solutions for your bakery and food business."}
              </p>

              <div className="rpdetail-divider" />

              <div className="rpdetail-information-list">
                <div>
                  <span>Brand</span>
                  <strong>{brand?.name || "Brand Partner"}</strong>
                </div>

                <div>
                  <span>Category</span>
                  <strong>{category?.name || "Food Ingredients"}</strong>
                </div>

                <div>
                  <span>Availability</span>
                  <strong
                    className={
                      available
                        ? "rpdetail-available-text"
                        : "rpdetail-unavailable-text"
                    }
                  >
                    {available ? "Available for enquiry" : "Currently unavailable"}
                  </strong>
                </div>

                {product.packSize && (
                  <div>
                    <span>Pack Size</span>
                    <strong>{product.packSize}</strong>
                  </div>
                )}
              </div>

              <div className="rpdetail-enquiry-panel">
                <div className="rpdetail-enquiry-icon">
                  <MessageCircle size={22} />
                </div>

                <div>
                  <strong>Interested in this product?</strong>
                  <span>
                    Contact our team for product details and wholesale enquiries.
                  </span>
                </div>
              </div>

              <div className="rpdetail-actions">
                <Link
                  to="/contact"
                  state={{
                    product: product.name,
                    brand: brand?.name || "",
                  }}
                  className="rpdetail-primary-button"
                >
                  Enquire About This Product
                  <ArrowUpRight size={19} />
                </Link>

                <a
                  href={`https://wa.me/?text=${enquiryMessage}`}
                  target="_blank"
                  rel="noreferrer"
                  className="rpdetail-whatsapp-button"
                >
                  <MessageCircle size={18} />
                  WhatsApp Enquiry
                </a>
              </div>

              <div className="rpdetail-trust-points">
                <div>
                  <CheckCircle2 size={17} />
                  <span>Trusted Brand Partners</span>
                </div>

                <div>
                  <CheckCircle2 size={17} />
                  <span>Business-Focused Support</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* PRODUCT BENEFITS */}
      <section className="rpdetail-benefits">
        <div className="rpdetail-container">
          <div className="rpdetail-section-heading">
            <span>RAJALAKSHMI AGENCY</span>
            <h2>Supporting Your Business Needs</h2>
            <p>
              A dependable product sourcing partner for bakery,
              confectionery and food businesses.
            </p>
          </div>

          <div className="rpdetail-benefit-grid">
            <article>
              <div><ShieldCheck size={25} /></div>
              <h3>Trusted Products</h3>
              <p>Explore products from recognised brand partners.</p>
            </article>

            <article>
              <div><Boxes size={25} /></div>
              <h3>Product Range</h3>
              <p>Discover ingredients across multiple product categories.</p>
            </article>

            <article>
              <div><Truck size={25} /></div>
              <h3>Supply Support</h3>
              <p>Connect with our team for your business requirements.</p>
            </article>

            <article>
              <div><Headset size={25} /></div>
              <h3>Personal Assistance</h3>
              <p>Get assistance with product enquiries and selection.</p>
            </article>
          </div>
        </div>
      </section>

      {/* RELATED PRODUCTS */}
      {relatedProducts.length > 0 && (
        <section className="rpdetail-related">
          <div className="rpdetail-container">
            <div className="rpdetail-related-heading">
              <div>
                <span>DISCOVER MORE</span>
                <h2>Related Products</h2>
                <p>
                  Explore more products from our brand and category collections.
                </p>
              </div>

              <Link to="/products">
                View All Products
                <ArrowRight size={17} />
              </Link>
            </div>

            <div className="rpdetail-related-grid">
              {relatedProducts.map((item, index) => {
                const itemBrand = brands.find(
                  (entry) =>
                    entry.id === item.brandId ||
                    entry.slug === item.brandId
                );

                const itemCategory = categories.find(
                  (entry) =>
                    entry.id === item.categoryId ||
                    entry.slug === item.categoryId
                );

                return (
                  <motion.article
                    className="rpdetail-related-card"
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.4,
                      delay: index * 0.07,
                    }}
                  >
                    <Link
                      to={`/products/${item.slug || item.id}`}
                      className="rpdetail-related-image"
                    >
                      {getProductImage(item) ? (
                        <img
                          src={getProductImage(item)}
                          alt={item.name}
                          loading="lazy"
                        />
                      ) : (
                        <Package size={35} />
                      )}

                      <span>
                        <ArrowUpRight size={17} />
                      </span>
                    </Link>

                    <div className="rpdetail-related-content">
                      <span>{itemBrand?.name || "Brand Partner"}</span>

                      <Link to={`/products/${item.slug || item.id}`}>
                        {item.name}
                      </Link>

                      <small>
                        {itemCategory?.name || "Food Ingredients"}
                      </small>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* BOTTOM CTA */}
      <section className="rpdetail-bottom-cta">
        <div className="rpdetail-container">
          <div>
            <span>NEED PRODUCT ASSISTANCE?</span>
            <h2>Let's Find the Right Products for Your Business.</h2>
            <p>
              Our team is ready to help with product and wholesale enquiries.
            </p>
          </div>

          <Link to="/contact">
            Contact Our Team
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}

export default ProductDetails;
