
// import { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import {
//   Plus,
//   Search,
//   Package,
//   Pencil,
//   Trash2,
//   Star,
//   RefreshCw,
//   Filter,
//   ChevronLeft,
//   ChevronRight,
//   Eye,
// } from "lucide-react";
// import api from "../../../services/api";
// import "./ProductList.css";

// export default function ProductList() {
//   const [products, setProducts] = useState([]);
//   const [categories, setCategories] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [search, setSearch] = useState("");
//   const [category, setCategory] = useState("");
//   const [availability, setAvailability] = useState("");
//   const [page, setPage] = useState(1);
//   const [pagination, setPagination] = useState({
//     page: 1,
//     totalPages: 1,
//     total: 0,
//   });
//   const [error, setError] = useState("");

//   const fetchProducts = async () => {
//     try {
//       setLoading(true);
//       setError("");

//       const params = {
//         page,
//         limit: 10,
//       };

//       if (search.trim()) params.search = search.trim();
//       if (category) params.category = category;
//       if (availability) params.availability = availability;

//       const response = await api.get("/products", { params });
//       const result = response.data;

//       setProducts(result.data || []);
//       setPagination(
//         result.pagination || {
//           page: 1,
//           totalPages: 1,
//           total: (result.data || []).length,
//         }
//       );
//     } catch (err) {
//       console.error("Product fetch error:", err);
//       setError(
//         err.response?.data?.message || "Unable to load products."
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   const fetchCategories = async () => {
//     try {
//       const response = await api.get("/categories");
//       setCategories(response.data.data || []);
//     } catch (err) {
//       console.error("Category fetch error:", err);
//     }
//   };

//   useEffect(() => {
//     fetchCategories();
//   }, []);

//   useEffect(() => {
//     fetchProducts();
//   }, [page, search, category, availability]);

//   const handleDelete = async (id, name) => {
//     const confirmed = window.confirm(
//       `Are you sure you want to deactivate "${name}"?`
//     );

//     if (!confirmed) return;

//     try {
//       await api.delete(`/products/${id}`);
//       fetchProducts();
//     } catch (err) {
//       alert(
//         err.response?.data?.message || "Unable to deactivate product."
//       );
//     }
//   };

//   const getProductImage = (product) => {
//     const primaryImage = product.images?.find((image) => image.isPrimary);
//     return (
//       primaryImage?.imageUrl ||
//       product.images?.[0]?.imageUrl ||
//       product.image ||
//       ""
//     );
//   };

//   return (
//     <div className="product-list-page">
//       {/* PAGE HEADER */}
//       <div className="product-page-header">
//         <div>
//           <span className="product-kicker">INVENTORY MANAGEMENT</span>
//           <h1>Products</h1>
//           <p>Manage your frozen foods and bakery raw material catalogue.</p>
//         </div>

//         <Link to="/admin/products/new" className="add-product-btn">
//           <Plus size={17} />
//           Add New Product
//         </Link>
//       </div>

//       {/* SUMMARY */}
//       <div className="product-summary-card">
//         <div className="product-summary-icon">
//           <Package size={22} />
//         </div>
//         <div>
//           <span>Total Products</span>
//           <strong>{pagination.total}</strong>
//         </div>
//       </div>

//       {/* FILTERS */}
//       <div className="product-toolbar">
//         <div className="product-search">
//           <Search size={17} />
//           <input
//             type="text"
//             placeholder="Search products..."
//             value={search}
//             onChange={(e) => {
//               setSearch(e.target.value);
//               setPage(1);
//             }}
//           />
//         </div>

//         <div className="product-filter">
//           <Filter size={15} />
//           <select
//             value={category}
//             onChange={(e) => {
//               setCategory(e.target.value);
//               setPage(1);
//             }}
//           >
//             <option value="">All Categories</option>
//             {categories.map((item) => (
//               <option key={item.id} value={item.slug}>
//                 {item.name}
//               </option>
//             ))}
//           </select>
//         </div>

//         <div className="product-filter">
//           <select
//             value={availability}
//             onChange={(e) => {
//               setAvailability(e.target.value);
//               setPage(1);
//             }}
//           >
//             <option value="">All Availability</option>
//             <option value="AVAILABLE">Available</option>
//             <option value="OUT_OF_STOCK">Out of Stock</option>
//           </select>
//         </div>

//         <button
//           className="product-refresh-btn"
//           onClick={fetchProducts}
//           title="Refresh products"
//         >
//           <RefreshCw size={17} />
//         </button>
//       </div>

//       {/* PRODUCT TABLE */}
//       <div className="product-table-card">
//         <div className="product-table-heading">
//           <div>
//             <h2>All Products</h2>
//             <p>View and manage your product catalogue.</p>
//           </div>
//           <span className="product-count">
//             {pagination.total} Products
//           </span>
//         </div>

//         {error && (
//           <div className="product-error">
//             {error}
//             <button onClick={fetchProducts}>Retry</button>
//           </div>
//         )}

//         {loading ? (
//           <div className="product-loading">
//             <RefreshCw className="loading-spin" size={22} />
//             <span>Loading products...</span>
//           </div>
//         ) : !products.length ? (
//           <div className="product-empty">
//             <Package size={35} />
//             <h3>No products found</h3>
//             <p>Try changing your search or add your first product.</p>
//             <Link to="/admin/products/new" className="add-product-btn">
//               <Plus size={16} />
//               Add Product
//             </Link>
//           </div>
//         ) : (
//           <>
//             <div className="product-table-scroll">
//               <table className="product-table">
//                 <thead>
//                   <tr>
//                     <th>PRODUCT</th>
//                     <th>CATEGORY</th>
//                     <th>BRAND</th>
//                     <th>AVAILABILITY</th>
//                     <th>FEATURED</th>
//                     <th>STATUS</th>
//                     <th>ACTIONS</th>
//                   </tr>
//                 </thead>

//                 <tbody>
//                   {products.map((product) => (
//                     <tr key={product.id}>
//                       <td>
//                         <div className="product-info-cell">
//                           <div className="product-thumbnail">
//                             {getProductImage(product) ? (
//                               <img
//                                 src={getProductImage(product)}
//                                 alt={product.name}
//                               />
//                             ) : (
//                               <Package size={20} />
//                             )}
//                           </div>
//                           <div>
//                             <strong>{product.name}</strong>
//                             <small>{product.slug}</small>
//                           </div>
//                         </div>
//                       </td>

//                       <td>{product.category?.name || "—"}</td>
//                       <td>{product.brand?.name || "—"}</td>

//                       <td>
//                         <span
//                           className={`availability-badge ${
//                             product.availability === "AVAILABLE"
//                               ? "available"
//                               : "unavailable"
//                           }`}
//                         >
//                           {product.availability === "AVAILABLE"
//                             ? "Available"
//                             : "Out of Stock"}
//                         </span>
//                       </td>

//                       <td>
//                         {product.isFeatured ? (
//                           <span className="featured-indicator">
//                             <Star size={13} fill="currentColor" />
//                             Featured
//                           </span>
//                         ) : (
//                           <span className="not-featured">—</span>
//                         )}
//                       </td>

//                       <td>
//                         <span
//                           className={`product-status ${
//                             product.isActive ? "active" : "inactive"
//                           }`}
//                         >
//                           {product.isActive ? "Active" : "Inactive"}
//                         </span>
//                       </td>

//                       <td>
//                         <div className="product-actions">
//                           <Link
//                             to={`/products/${product.slug}`}
//                             target="_blank"
//                             className="product-action-btn view"
//                             title="View product"
//                           >
//                             <Eye size={15} />
//                           </Link>

//                           <Link
//                             to={`/admin/products/edit/${product.id}`}
//                             className="product-action-btn edit"
//                             title="Edit product"
//                           >
//                             <Pencil size={15} />
//                           </Link>

//                           <button
//                             className="product-action-btn delete"
//                             title="Deactivate product"
//                             onClick={() =>
//                               handleDelete(product.id, product.name)
//                             }
//                           >
//                             <Trash2 size={15} />
//                           </button>
//                         </div>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>

//             {/* PAGINATION */}
//             <div className="product-pagination">
//               <span>
//                 Page {pagination.page || page} of{" "}
//                 {pagination.totalPages || 1}
//               </span>

//               <div>
//                 <button
//                   disabled={page <= 1}
//                   onClick={() => setPage((current) => current - 1)}
//                 >
//                   <ChevronLeft size={16} />
//                   Previous
//                 </button>

//                 <button
//                   disabled={page >= (pagination.totalPages || 1)}
//                   onClick={() => setPage((current) => current + 1)}
//                 >
//                   Next
//                   <ChevronRight size={16} />
//                 </button>
//               </div>
//             </div>
//           </>
//         )}
//       </div>
//     </div>
//   );
// }


import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  Plus,
  Search,
  Package,
  Pencil,
  Trash2,
  Star,
  RefreshCw,
  Filter,
  ChevronLeft,
  ChevronRight,
  Eye,
} from "lucide-react";
import api from "../../../services/api";
import "./ProductList.css";

const API_ORIGIN = (
  import.meta.env.VITE_API_URL || "http://localhost:5177/api"
).replace(/\/api\/?$/, "");

const getImageUrl = (image) => {
  if (!image) return "";

  if (image.startsWith("http://") || image.startsWith("https://")) {
    return image;
  }

  return `${API_ORIGIN}/${image.replace(/^\/+/, "")}`;
};

const getAvailabilityLabel = (availability) => {
  if (
    availability === true ||
    availability === "AVAILABLE"
  ) {
    return "Available";
  }

  return "Out of Stock";
};

const isProductAvailable = (availability) => {
  return availability === true || availability === "AVAILABLE";
};

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const [category, setCategory] = useState("");
  const [availability, setAvailability] = useState("");

  const [page, setPage] = useState(1);

  const [pagination, setPagination] = useState({
    page: 1,
    totalPages: 1,
    total: 0,
  });

  const [error, setError] = useState("");

  const searchTimer = useRef(null);

  // Debounce search
  useEffect(() => {
    searchTimer.current = setTimeout(() => {
      setDebouncedSearch(search.trim());
    }, 350);

    return () => clearTimeout(searchTimer.current);
  }, [search]);

  // Fetch products
  const fetchProducts = useCallback(async (showRefresh = false) => {
    try {
      if (showRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      setError("");

      const params = {
        page,
        limit: 10,
      };

      if (debouncedSearch) {
        params.search = debouncedSearch;
      }

      if (category) {
        params.category = category;
      }

      // Backend stores availability as a boolean.
      // Send the corresponding boolean value.
      if (availability) {
        params.availability = availability === "AVAILABLE";
      }

      const response = await api.get("/products", { params });

      const result = response.data;

      setProducts(Array.isArray(result.data) ? result.data : []);

      setPagination(
        result.pagination || {
          page,
          totalPages: 1,
          total: (result.data || []).length,
        }
      );
    } catch (err) {
      console.error("Product fetch error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to load products. Please try again."
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [page, debouncedSearch, category, availability]);

  // Fetch categories
  const fetchCategories = useCallback(async () => {
    try {
      const response = await api.get("/categories", {
        params: {
          page: 1,
          limit: 100,
        },
      });

      setCategories(response.data.data || []);
    } catch (err) {
      console.error("Category fetch error:", err);
    }
  }, []);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  // Deactivate product
  const handleDelete = async (id, name) => {
    const confirmed = window.confirm(
      `Are you sure you want to deactivate "${name}"?`
    );

    if (!confirmed) return;

    try {
      await api.delete(`/products/${id}`);

      await fetchProducts(true);
    } catch (err) {
      console.error("Product deactivation error:", err);

      window.alert(
        err.response?.data?.message ||
          "Unable to deactivate product."
      );
    }
  };

  // Get primary product image
  const getProductImage = (product) => {
    const primaryImage = product.images?.find(
      (image) => image.isPrimary
    );

    const imagePath =
      primaryImage?.imageUrl ||
      product.images?.[0]?.imageUrl ||
      product.image ||
      "";

    return getImageUrl(imagePath);
  };

  // Refresh
  const handleRefresh = () => {
    fetchProducts(true);
    fetchCategories();
  };

  // Search change
  const handleSearchChange = (value) => {
    setSearch(value);
    setPage(1);
  };

  // Category change
  const handleCategoryChange = (value) => {
    setCategory(value);
    setPage(1);
  };

  // Availability change
  const handleAvailabilityChange = (value) => {
    setAvailability(value);
    setPage(1);
  };

  return (
    <div className="product-list-page">
      {/* PAGE HEADER */}
      <div className="product-page-header">
        <div>
          <span className="product-kicker">
            INVENTORY MANAGEMENT
          </span>

          <h1>Products</h1>

          <p>
            Manage your frozen foods and bakery raw material catalogue.
          </p>
        </div>

        <Link
          to="/admin/products/new"
          className="add-product-btn"
        >
          <Plus size={17} />
          Add New Product
        </Link>
      </div>

      {/* SUMMARY */}
      <div className="product-summary-card">
        <div className="product-summary-icon">
          <Package size={22} />
        </div>

        <div>
          <span>Total Products</span>
          <strong>{pagination.total}</strong>
        </div>
      </div>

      {/* FILTERS */}
      <div className="product-toolbar">
        <div className="product-search">
          <Search size={17} />

          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) =>
              handleSearchChange(e.target.value)
            }
          />
        </div>

        <div className="product-filter">
          <Filter size={15} />

          <select
            value={category}
            onChange={(e) =>
              handleCategoryChange(e.target.value)
            }
          >
            <option value="">All Categories</option>

            {categories.map((item) => (
              <option key={item.id} value={item.slug}>
                {item.name}
              </option>
            ))}
          </select>
        </div>

        <div className="product-filter">
          <select
            value={availability}
            onChange={(e) =>
              handleAvailabilityChange(e.target.value)
            }
          >
            <option value="">All Availability</option>
            <option value="AVAILABLE">Available</option>
            <option value="OUT_OF_STOCK">Out of Stock</option>
          </select>
        </div>

        <button
          className="product-refresh-btn"
          onClick={handleRefresh}
          title="Refresh products"
          disabled={refreshing}
        >
          <RefreshCw
            size={17}
            className={refreshing ? "loading-spin" : ""}
          />
        </button>
      </div>

      {/* PRODUCT TABLE */}
      <div className="product-table-card">
        <div className="product-table-heading">
          <div>
            <h2>All Products</h2>
            <p>View and manage your product catalogue.</p>
          </div>

          <span className="product-count">
            {pagination.total} Products
          </span>
        </div>

        {/* ERROR */}
        {error && (
          <div className="product-error">
            {error}

            <button onClick={() => fetchProducts()}>
              Retry
            </button>
          </div>
        )}

        {/* LOADING */}
        {loading ? (
          <div className="product-loading">
            <RefreshCw
              className="loading-spin"
              size={22}
            />

            <span>Loading products...</span>
          </div>
        ) : !products.length ? (
          /* EMPTY STATE */
          <div className="product-empty">
            <Package size={35} />

            <h3>No products found</h3>

            <p>
              Try changing your search or add your first product.
            </p>

            <Link
              to="/admin/products/new"
              className="add-product-btn"
            >
              <Plus size={16} />
              Add Product
            </Link>
          </div>
        ) : (
          <>
            <div className="product-table-scroll">
              <table className="product-table">
                <thead>
                  <tr>
                    <th>PRODUCT</th>
                    <th>CATEGORY</th>
                    <th>BRAND</th>
                    <th>AVAILABILITY</th>
                    <th>FEATURED</th>
                    <th>STATUS</th>
                    <th>ACTIONS</th>
                  </tr>
                </thead>

                <tbody>
                  {products.map((product) => {
                    const productImage = getProductImage(product);
                    const available = isProductAvailable(
                      product.availability
                    );

                    return (
                      <tr key={product.id}>
                        {/* PRODUCT */}
                        <td>
                          <div className="product-info-cell">
                            <div className="product-thumbnail">
                              {productImage ? (
                                <img
                                  src={productImage}
                                  alt={product.name}
                                  loading="lazy"
                                  onError={(e) => {
                                    e.currentTarget.style.display =
                                      "none";
                                  }}
                                />
                              ) : (
                                <Package size={20} />
                              )}
                            </div>

                            <div>
                              <strong>{product.name}</strong>
                              <small>{product.slug}</small>
                            </div>
                          </div>
                        </td>

                        {/* CATEGORY */}
                        <td>
                          {product.category?.name || "—"}
                        </td>

                        {/* BRAND */}
                        <td>
                          {product.brand?.name || "—"}
                        </td>

                        {/* AVAILABILITY */}
                        <td>
                          <span
                            className={`availability-badge ${
                              available
                                ? "available"
                                : "unavailable"
                            }`}
                          >
                            {getAvailabilityLabel(
                              product.availability
                            )}
                          </span>
                        </td>

                        {/* FEATURED */}
                        <td>
                          {product.isFeatured ? (
                            <span className="featured-indicator">
                              <Star
                                size={13}
                                fill="currentColor"
                              />
                              Featured
                            </span>
                          ) : (
                            <span className="not-featured">
                              —
                            </span>
                          )}
                        </td>

                        {/* STATUS */}
                        <td>
                          <span
                            className={`product-status ${
                              product.isActive
                                ? "active"
                                : "inactive"
                            }`}
                          >
                            {product.isActive
                              ? "Active"
                              : "Inactive"}
                          </span>
                        </td>

                        {/* ACTIONS */}
                        <td>
                          <div className="product-actions">
                            <Link
                              to={`/products/${product.slug}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="product-action-btn view"
                              title="View product"
                            >
                              <Eye size={15} />
                            </Link>

                            <Link
                              to={`/admin/products/edit/${product.id}`}
                              className="product-action-btn edit"
                              title="Edit product"
                            >
                              <Pencil size={15} />
                            </Link>

                            <button
                              className="product-action-btn delete"
                              title="Deactivate product"
                              onClick={() =>
                                handleDelete(
                                  product.id,
                                  product.name
                                )
                              }
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* PAGINATION */}
            <div className="product-pagination">
              <span>
                Page {pagination.page || page} of{" "}
                {pagination.totalPages || 1}
              </span>

              <div>
                <button
                  disabled={page <= 1}
                  onClick={() =>
                    setPage((current) => current - 1)
                  }
                >
                  <ChevronLeft size={16} />
                  Previous
                </button>

                <button
                  disabled={
                    page >= (pagination.totalPages || 1)
                  }
                  onClick={() =>
                    setPage((current) => current + 1)
                  }
                >
                  Next
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
