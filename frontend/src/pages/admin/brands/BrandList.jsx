
// import { useCallback, useEffect, useRef, useState } from "react";
// import { Link } from "react-router-dom";
// import {
//   Plus,
//   Search,
//   Tag,
//   Pencil,
//   Trash2,
//   RefreshCw,
//   ChevronLeft,
//   ChevronRight,
//   Eye,
//   Filter,
//   Building2,
// } from "lucide-react";
// import api from "../../../services/api";
// import "./BrandList.css";

// const API_ORIGIN = (
//   import.meta.env.VITE_API_URL || "http://localhost:5177/api"
// ).replace(/\/api\/?$/, "");

// const getImageUrl = (image) => {
//   if (!image) return "";

//   if (image.startsWith("http://") || image.startsWith("https://")) {
//     return image;
//   }

//   return `${API_ORIGIN}/${image.replace(/^\/+/, "")}`;
// };

// export default function BrandList() {
//   const [brands, setBrands] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [refreshing, setRefreshing] = useState(false);

//   const [search, setSearch] = useState("");
//   const [debouncedSearch, setDebouncedSearch] = useState("");
//   const [status, setStatus] = useState("");

//   const [page, setPage] = useState(1);
//   const [pagination, setPagination] = useState({
//     page: 1,
//     totalPages: 1,
//     total: 0,
//   });

//   const [error, setError] = useState("");
//   const searchTimer = useRef(null);

//   // Debounced search
//   useEffect(() => {
//     searchTimer.current = setTimeout(() => {
//       setDebouncedSearch(search.trim());
//     }, 350);

//     return () => clearTimeout(searchTimer.current);
//   }, [search]);

//   // Fetch brands
//   const fetchBrands = useCallback(async (showRefresh = false) => {
//     try {
//       if (showRefresh) {
//         setRefreshing(true);
//       } else {
//         setLoading(true);
//       }

//       setError("");

//       const params = {
//         page,
//         limit: 10,
//       };

//       if (debouncedSearch) {
//         params.search = debouncedSearch;
//       }

//       if (status) {
//         params.status = status;
//       }

//       const response = await api.get("/brands", { params });
//       const result = response.data;

//       setBrands(Array.isArray(result.data) ? result.data : []);

//       setPagination(
//         result.pagination || {
//           page,
//           totalPages: 1,
//           total: (result.data || []).length,
//         }
//       );
//     } catch (err) {
//       console.error("Brand fetch error:", err);

//       setError(
//         err.response?.data?.message ||
//           "Unable to load brands. Please try again."
//       );
//     } finally {
//       setLoading(false);
//       setRefreshing(false);
//     }
//   }, [page, debouncedSearch, status]);

//   useEffect(() => {
//     fetchBrands();
//   }, [fetchBrands]);

//   // Delete / deactivate brand
//   const handleDelete = async (id, name) => {
//     const confirmed = window.confirm(
//       `Are you sure you want to deactivate "${name}"?`
//     );

//     if (!confirmed) return;

//     try {
//       await api.delete(`/brands/${id}`);
//       await fetchBrands(true);
//     } catch (err) {
//       console.error("Brand deactivation error:", err);

//       window.alert(
//         err.response?.data?.message ||
//           "Unable to deactivate brand."
//       );
//     }
//   };

//   // Restore brand
//   const handleRestore = async (id, name) => {
//     const confirmed = window.confirm(
//       `Do you want to activate "${name}" again?`
//     );

//     if (!confirmed) return;

//     try {
//       await api.put(`/brands/${id}`, {
//         isActive: true,
//       });

//       await fetchBrands(true);
//     } catch (err) {
//       console.error("Brand restore error:", err);

//       window.alert(
//         err.response?.data?.message ||
//           "Unable to activate brand."
//       );
//     }
//   };

//   // Get brand logo
//   const getBrandLogo = (brand) => {
//     return getImageUrl(
//       brand.logo ||
//       brand.image ||
//       brand.logoUrl ||
//       ""
//     );
//   };

//   const handleRefresh = () => {
//     fetchBrands(true);
//   };

//   return (
//     <div className="brand-list-page">
//       {/* HEADER */}
//       <div className="brand-page-header">
//         <div>
//           <span className="brand-kicker">
//             CATALOGUE MANAGEMENT
//           </span>

//           <h1>Brands</h1>

//           <p>
//             Manage the brands associated with your product catalogue.
//           </p>
//         </div>

//         <Link
//           to="/admin/brands/new"
//           className="add-brand-btn"
//         >
//           <Plus size={17} />
//           Add New Brand
//         </Link>
//       </div>

//       {/* SUMMARY */}
//       <div className="brand-summary-card">
//         <div className="brand-summary-icon">
//           <Tag size={22} />
//         </div>

//         <div>
//           <span>Total Brands</span>
//           <strong>{pagination.total}</strong>
//         </div>
//       </div>

//       {/* TOOLBAR */}
//       <div className="brand-toolbar">
//         <div className="brand-search">
//           <Search size={17} />

//           <input
//             type="text"
//             placeholder="Search brands..."
//             value={search}
//             onChange={(e) => {
//               setSearch(e.target.value);
//               setPage(1);
//             }}
//           />
//         </div>

//         <div className="brand-filter">
//           <Filter size={15} />

//           <select
//             value={status}
//             onChange={(e) => {
//               setStatus(e.target.value);
//               setPage(1);
//             }}
//           >
//             <option value="">All Status</option>
//             <option value="active">Active</option>
//             <option value="inactive">Inactive</option>
//           </select>
//         </div>

//         <button
//           className="brand-refresh-btn"
//           onClick={handleRefresh}
//           disabled={refreshing}
//           title="Refresh brands"
//         >
//           <RefreshCw
//             size={17}
//             className={refreshing ? "loading-spin" : ""}
//           />
//         </button>
//       </div>

//       {/* TABLE CARD */}
//       <div className="brand-table-card">
//         <div className="brand-table-heading">
//           <div>
//             <h2>All Brands</h2>
//             <p>View and manage your brand catalogue.</p>
//           </div>

//           <span className="brand-count">
//             {pagination.total} Brands
//           </span>
//         </div>

//         {/* ERROR */}
//         {error && (
//           <div className="brand-error">
//             {error}
//             <button onClick={() => fetchBrands()}>
//               Retry
//             </button>
//           </div>
//         )}

//         {/* LOADING */}
//         {loading ? (
//           <div className="brand-loading">
//             <RefreshCw
//               size={22}
//               className="loading-spin"
//             />
//             <span>Loading brands...</span>
//           </div>
//         ) : brands.length === 0 ? (
//           /* EMPTY STATE */
//           <div className="brand-empty">
//             <Building2 size={36} />

//             <h3>No brands found</h3>

//             <p>
//               Add your first brand to organise your product catalogue.
//             </p>

//             <Link
//               to="/admin/brands/new"
//               className="add-brand-btn"
//             >
//               <Plus size={16} />
//               Add Brand
//             </Link>
//           </div>
//         ) : (
//           <>
//             <div className="brand-table-scroll">
//               <table className="brand-table">
//                 <thead>
//                   <tr>
//                     <th>BRAND</th>
//                     <th>DESCRIPTION</th>
//                     <th>PRODUCTS</th>
//                     <th>STATUS</th>
//                     <th>ACTIONS</th>
//                   </tr>
//                 </thead>

//                 <tbody>
//                   {brands.map((brand) => {
//                     const logo = getBrandLogo(brand);

//                     return (
//                       <tr key={brand.id}>
//                         {/* BRAND */}
//                         <td>
//                           <div className="brand-info-cell">
//                             <div className="brand-thumbnail">
//                               {logo ? (
//                                 <img
//                                   src={logo}
//                                   alt={brand.name}
//                                   loading="lazy"
//                                   onError={(e) => {
//                                     e.currentTarget.style.display =
//                                       "none";
//                                   }}
//                                 />
//                               ) : (
//                                 <Tag size={20} />
//                               )}
//                             </div>

//                             <div>
//                               <strong>{brand.name}</strong>
//                               <small>{brand.slug}</small>
//                             </div>
//                           </div>
//                         </td>

//                         {/* DESCRIPTION */}
//                         <td>
//                           <span className="brand-description">
//                             {brand.description || "—"}
//                           </span>
//                         </td>

//                         {/* PRODUCT COUNT */}
//                         <td>
//                           <span className="brand-product-count">
//                             {brand._count?.products ??
//                               brand.productCount ??
//                               0}
//                           </span>
//                         </td>

//                         {/* STATUS */}
//                         <td>
//                           <span
//                             className={`brand-status ${
//                               brand.isActive
//                                 ? "active"
//                                 : "inactive"
//                             }`}
//                           >
//                             {brand.isActive
//                               ? "Active"
//                               : "Inactive"}
//                           </span>
//                         </td>

//                         {/* ACTIONS */}
//                         <td>
//                           <div className="brand-actions">
//                             <Link
//                               to={`/brands/${brand.slug}`}
//                               target="_blank"
//                               rel="noopener noreferrer"
//                               className="brand-action-btn view"
//                               title="View brand"
//                             >
//                               <Eye size={15} />
//                             </Link>

//                             <Link
//                               to={`/admin/brands/edit/${brand.id}`}
//                               className="brand-action-btn edit"
//                               title="Edit brand"
//                             >
//                               <Pencil size={15} />
//                             </Link>

//                             {brand.isActive ? (
//                               <button
//                                 className="brand-action-btn delete"
//                                 title="Deactivate brand"
//                                 onClick={() =>
//                                   handleDelete(
//                                     brand.id,
//                                     brand.name
//                                   )
//                                 }
//                               >
//                                 <Trash2 size={15} />
//                               </button>
//                             ) : (
//                               <button
//                                 className="brand-action-btn restore"
//                                 title="Activate brand"
//                                 onClick={() =>
//                                   handleRestore(
//                                     brand.id,
//                                     brand.name
//                                   )
//                                 }
//                               >
//                                 <RefreshCw size={15} />
//                               </button>
//                             )}
//                           </div>
//                         </td>
//                       </tr>
//                     );
//                   })}
//                 </tbody>
//               </table>
//             </div>

//             {/* PAGINATION */}
//             <div className="brand-pagination">
//               <span>
//                 Page {pagination.page || page} of{" "}
//                 {pagination.totalPages || 1}
//               </span>

//               <div>
//                 <button
//                   disabled={page <= 1}
//                   onClick={() =>
//                     setPage((current) => current - 1)
//                   }
//                 >
//                   <ChevronLeft size={16} />
//                   Previous
//                 </button>

//                 <button
//                   disabled={
//                     page >= (pagination.totalPages || 1)
//                   }
//                   onClick={() =>
//                     setPage((current) => current + 1)
//                   }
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


// import { useCallback, useEffect, useRef, useState } from "react";
// import { Link } from "react-router-dom";
// import {
//   Plus,
//   Search,
//   Tag,
//   Pencil,
//   Trash2,
//   RefreshCw,
//   ChevronLeft,
//   ChevronRight,
//   Eye,
//   Filter,
//   Building2,
// } from "lucide-react";
// import api from "../../../services/api";
// import "./BrandList.css";

// const API_ORIGIN = (
//   import.meta.env.VITE_API_URL || "http://localhost:5177/api"
// ).replace(/\/api\/?$/, "");

// const getImageUrl = (image) => {
//   if (!image) return "";

//   if (image.startsWith("http://") || image.startsWith("https://")) {
//     return image;
//   }

//   return `${API_ORIGIN}/${image.replace(/^\/+/, "")}`;
// };

// export default function BrandList() {
//   const [brands, setBrands] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [refreshing, setRefreshing] = useState(false);

//   const [search, setSearch] = useState("");
//   const [debouncedSearch, setDebouncedSearch] = useState("");

//   // Active brands displayed by default
//   const [status, setStatus] = useState("active");

//   const [page, setPage] = useState(1);

//   const [pagination, setPagination] = useState({
//     page: 1,
//     totalPages: 1,
//     total: 0,
//   });

//   const [error, setError] = useState("");

//   const searchTimer = useRef(null);

//   // ==========================================
//   // DEBOUNCED SEARCH
//   // ==========================================

//   useEffect(() => {
//     searchTimer.current = setTimeout(() => {
//       setDebouncedSearch(search.trim());
//     }, 350);

//     return () => clearTimeout(searchTimer.current);
//   }, [search]);

//   // ==========================================
//   // FETCH BRANDS
//   // ==========================================

//   const fetchBrands = useCallback(async (showRefresh = false) => {
//     try {
//       if (showRefresh) {
//         setRefreshing(true);
//       } else {
//         setLoading(true);
//       }

//       setError("");

//       const params = {
//         page,
//         limit: 10,
//         status,
//       };

//       if (debouncedSearch) {
//         params.search = debouncedSearch;
//       }

//       const response = await api.get("/brands", { params });

//       const result = response.data;

//       setBrands(Array.isArray(result.data) ? result.data : []);

//       setPagination(
//         result.pagination || {
//           page,
//           totalPages: 1,
//           total: (result.data || []).length,
//         }
//       );
//     } catch (err) {
//       console.error("Brand fetch error:", err);

//       setError(
//         err.response?.data?.message ||
//           "Unable to load brands. Please try again."
//       );
//     } finally {
//       setLoading(false);
//       setRefreshing(false);
//     }
//   }, [page, debouncedSearch, status]);

//   useEffect(() => {
//     fetchBrands();
//   }, [fetchBrands]);

//   // ==========================================
//   // DEACTIVATE BRAND
//   // ==========================================

//   const handleDelete = async (id, name) => {
//     const confirmed = window.confirm(
//       `Are you sure you want to deactivate "${name}"?`
//     );

//     if (!confirmed) return;

//     try {
//       await api.delete(`/brands/${id}`);

//       // Reload active brands
//       await fetchBrands(true);
//     } catch (err) {
//       console.error("Brand deactivation error:", err);

//       window.alert(
//         err.response?.data?.message ||
//           "Unable to deactivate brand."
//       );
//     }
//   };

//   // ==========================================
//   // RESTORE BRAND
//   // ==========================================

//   const handleRestore = async (id, name) => {
//     const confirmed = window.confirm(
//       `Do you want to activate "${name}" again?`
//     );

//     if (!confirmed) return;

//     try {
//       await api.put(`/brands/${id}`, {
//         isActive: true,
//       });

//       await fetchBrands(true);
//     } catch (err) {
//       console.error("Brand restore error:", err);

//       window.alert(
//         err.response?.data?.message ||
//           "Unable to restore brand."
//       );
//     }
//   };

//   // ==========================================
//   // BRAND LOGO
//   // ==========================================

//   const getBrandLogo = (brand) => {
//     return getImageUrl(
//       brand.logo ||
//         brand.image ||
//         brand.logoUrl ||
//         ""
//     );
//   };

//   // ==========================================
//   // REFRESH
//   // ==========================================

//   const handleRefresh = () => {
//     fetchBrands(true);
//   };

//   // ==========================================
//   // RENDER
//   // ==========================================

//   return (
//     <div className="brand-list-page">

//       {/* PAGE HEADER */}
//       <div className="brand-page-header">
//         <div>
//           <span className="brand-kicker">
//             CATALOGUE MANAGEMENT
//           </span>

//           <h1>Brands</h1>

//           <p>
//             Manage the brands associated with your product catalogue.
//           </p>
//         </div>

//         <Link
//           to="/admin/brands/new"
//           className="add-brand-btn"
//         >
//           <Plus size={17} />
//           Add New Brand
//         </Link>
//       </div>

//       {/* SUMMARY */}
//       <div className="brand-summary-card">
//         <div className="brand-summary-icon">
//           <Tag size={22} />
//         </div>

//         <div>
//           <span>
//             {status === "active"
//               ? "Active Brands"
//               : status === "inactive"
//                 ? "Inactive Brands"
//                 : "Total Brands"}
//           </span>

//           <strong>{pagination.total}</strong>
//         </div>
//       </div>

//       {/* TOOLBAR */}
//       <div className="brand-toolbar">

//         {/* SEARCH */}
//         <div className="brand-search">
//           <Search size={17} />

//           <input
//             type="text"
//             placeholder="Search brands..."
//             value={search}
//             onChange={(e) => {
//               setSearch(e.target.value);
//               setPage(1);
//             }}
//           />
//         </div>

//         {/* STATUS FILTER */}
//         <div className="brand-filter">
//           <Filter size={15} />

//           <select
//             value={status}
//             onChange={(e) => {
//               setStatus(e.target.value);
//               setPage(1);
//             }}
//           >
//             <option value="active">Active Brands</option>
//             <option value="inactive">Inactive Brands</option>
//             <option value="">All Brands</option>
//           </select>
//         </div>

//         {/* REFRESH */}
//         <button
//           className="brand-refresh-btn"
//           onClick={handleRefresh}
//           disabled={refreshing}
//           title="Refresh brands"
//         >
//           <RefreshCw
//             size={17}
//             className={refreshing ? "loading-spin" : ""}
//           />
//         </button>
//       </div>

//       {/* TABLE CARD */}
//       <div className="brand-table-card">

//         <div className="brand-table-heading">
//           <div>
//             <h2>
//               {status === "active"
//                 ? "Active Brands"
//                 : status === "inactive"
//                   ? "Inactive Brands"
//                   : "All Brands"}
//             </h2>

//             <p>
//               View and manage your brand catalogue.
//             </p>
//           </div>

//           <span className="brand-count">
//             {pagination.total} Brands
//           </span>
//         </div>

//         {/* ERROR */}
//         {error && (
//           <div className="brand-error">
//             {error}

//             <button onClick={() => fetchBrands()}>
//               Retry
//             </button>
//           </div>
//         )}

//         {/* LOADING */}
//         {loading ? (
//           <div className="brand-loading">
//             <RefreshCw
//               size={22}
//               className="loading-spin"
//             />

//             <span>Loading brands...</span>
//           </div>
//         ) : brands.length === 0 ? (

//           /* EMPTY STATE */
//           <div className="brand-empty">
//             <Building2 size={36} />

//             <h3>
//               {status === "inactive"
//                 ? "No inactive brands"
//                 : "No brands found"}
//             </h3>

//             <p>
//               {status === "inactive"
//                 ? "There are currently no deactivated brands."
//                 : "Try changing your search or add your first brand."}
//             </p>

//             {status !== "inactive" && (
//               <Link
//                 to="/admin/brands/new"
//                 className="add-brand-btn"
//               >
//                 <Plus size={16} />
//                 Add Brand
//               </Link>
//             )}
//           </div>
//         ) : (
//           <>
//             {/* BRAND TABLE */}
//             <div className="brand-table-scroll">
//               <table className="brand-table">

//                 <thead>
//                   <tr>
//                     <th>BRAND</th>
//                     <th>DESCRIPTION</th>
//                     <th>PRODUCTS</th>
//                     <th>STATUS</th>
//                     <th>ACTIONS</th>
//                   </tr>
//                 </thead>

//                 <tbody>
//                   {brands.map((brand) => {
//                     const logo = getBrandLogo(brand);

//                     return (
//                       <tr key={brand.id}>

//                         {/* BRAND */}
//                         <td>
//                           <div className="brand-info-cell">

//                             <div className="brand-thumbnail">
//                               {logo ? (
//                                 <img
//                                   src={logo}
//                                   alt={brand.name}
//                                   loading="lazy"
//                                   onError={(e) => {
//                                     e.currentTarget.style.display =
//                                       "none";
//                                   }}
//                                 />
//                               ) : (
//                                 <Tag size={20} />
//                               )}
//                             </div>

//                             <div>
//                               <strong>{brand.name}</strong>
//                               <small>{brand.slug}</small>
//                             </div>

//                           </div>
//                         </td>

//                         {/* DESCRIPTION */}
//                         <td>
//                           <span className="brand-description">
//                             {brand.description || "—"}
//                           </span>
//                         </td>

//                         {/* PRODUCT COUNT */}
//                         <td>
//                           <span className="brand-product-count">
//                             {brand._count?.products ??
//                               brand.productCount ??
//                               0}
//                           </span>
//                         </td>

//                         {/* STATUS */}
//                         <td>
//                           <span
//                             className={`brand-status ${
//                               brand.isActive
//                                 ? "active"
//                                 : "inactive"
//                             }`}
//                           >
//                             {brand.isActive
//                               ? "Active"
//                               : "Inactive"}
//                           </span>
//                         </td>

//                         {/* ACTIONS */}
//                         <td>
//                           <div className="brand-actions">

//                             <Link
//                               to={`/brands/${brand.slug}`}
//                               target="_blank"
//                               rel="noopener noreferrer"
//                               className="brand-action-btn view"
//                               title="View brand"
//                             >
//                               <Eye size={15} />
//                             </Link>

//                             <Link
//                               to={`/admin/brands/edit/${brand.id}`}
//                               className="brand-action-btn edit"
//                               title="Edit brand"
//                             >
//                               <Pencil size={15} />
//                             </Link>

//                             {brand.isActive ? (
//                               <button
//                                 className="brand-action-btn delete"
//                                 title="Deactivate brand"
//                                 onClick={() =>
//                                   handleDelete(
//                                     brand.id,
//                                     brand.name
//                                   )
//                                 }
//                               >
//                                 <Trash2 size={15} />
//                               </button>
//                             ) : (
//                               <button
//                                 className="brand-action-btn restore"
//                                 title="Restore brand"
//                                 onClick={() =>
//                                   handleRestore(
//                                     brand.id,
//                                     brand.name
//                                   )
//                                 }
//                               >
//                                 <RefreshCw size={15} />
//                               </button>
//                             )}

//                           </div>
//                         </td>

//                       </tr>
//                     );
//                   })}
//                 </tbody>

//               </table>
//             </div>

//             {/* PAGINATION */}
//             <div className="brand-pagination">

//               <span>
//                 Page {pagination.page || page} of{" "}
//                 {pagination.totalPages || 1}
//               </span>

//               <div>
//                 <button
//                   disabled={page <= 1}
//                   onClick={() =>
//                     setPage((current) => current - 1)
//                   }
//                 >
//                   <ChevronLeft size={16} />
//                   Previous
//                 </button>

//                 <button
//                   disabled={
//                     page >= (pagination.totalPages || 1)
//                   }
//                   onClick={() =>
//                     setPage((current) => current + 1)
//                   }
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
  Tag,
  Pencil,
  Trash2,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
  Eye,
  Filter,
  Building2,
} from "lucide-react";

import api from "../../../services/api";
import "./BrandList.css";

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

export default function BrandList() {
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [status, setStatus] = useState("active");
  const [page, setPage] = useState(1);

  const [pagination, setPagination] = useState({
    page: 1,
    totalPages: 1,
    total: 0,
  });

  const [error, setError] = useState("");
  const searchTimer = useRef(null);

  // ==========================================
  // DEBOUNCED SEARCH
  // ==========================================

  useEffect(() => {
    searchTimer.current = setTimeout(() => {
      setDebouncedSearch(search.trim());
    }, 350);

    return () => clearTimeout(searchTimer.current);
  }, [search]);

  // ==========================================
  // FETCH BRANDS
  // ==========================================

  const fetchBrands = useCallback(async (showRefresh = false) => {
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
        status,
      };

      if (debouncedSearch) {
        params.search = debouncedSearch;
      }

      const response = await api.get("/brands", { params });
      const result = response.data;

      setBrands(Array.isArray(result.data) ? result.data : []);

      setPagination(
        result.pagination || {
          page,
          totalPages: 1,
          total: (result.data || []).length,
        }
      );
    } catch (err) {
      console.error("Brand fetch error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to load brands. Please try again."
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [page, debouncedSearch, status]);

  useEffect(() => {
    fetchBrands();
  }, [fetchBrands]);

  // ==========================================
  // PERMANENTLY DELETE BRAND
  // ==========================================

  const handleDelete = async (id, name, productCount = 0) => {
    const warning =
      productCount > 0
        ? `This will permanently delete "${name}" and its ${productCount} linked product(s), including their database records.`
        : `This will permanently delete "${name}" from your database.`;

    const confirmed = window.confirm(
      `${warning}\n\nThis action cannot be undone.\n\nAre you sure you want to continue?`
    );

    if (!confirmed) return;

    try {
      setDeletingId(id);
      setError("");

      await api.delete(`/brands/${id}`);

      // Immediately remove the deleted brand from the UI
      setBrands((previous) =>
        previous.filter((brand) => brand.id !== id)
      );

      window.alert(`"${name}" has been permanently deleted.`);

      // Refresh the current list and pagination
      await fetchBrands(true);
    } catch (err) {
      console.error("Permanent brand deletion error:", err);

      window.alert(
        err.response?.data?.message ||
          "Unable to permanently delete brand."
      );

      await fetchBrands(true);
    } finally {
      setDeletingId(null);
    }
  };

  // ==========================================
  // BRAND LOGO
  // ==========================================

  const getBrandLogo = (brand) => {
    return getImageUrl(
      brand.logo ||
        brand.image ||
        brand.logoUrl ||
        ""
    );
  };

  // ==========================================
  // REFRESH
  // ==========================================

  const handleRefresh = () => {
    fetchBrands(true);
  };

  // ==========================================
  // RENDER
  // ==========================================

  return (
    <div className="brand-list-page">

      {/* PAGE HEADER */}
      <div className="brand-page-header">
        <div>
          <span className="brand-kicker">
            CATALOGUE MANAGEMENT
          </span>

          <h1>Brands</h1>

          <p>
            Manage the brands associated with your product catalogue.
          </p>
        </div>

        <Link
          to="/admin/brands/new"
          className="add-brand-btn"
        >
          <Plus size={17} />
          Add New Brand
        </Link>
      </div>

      {/* SUMMARY */}
      <div className="brand-summary-card">
        <div className="brand-summary-icon">
          <Tag size={22} />
        </div>

        <div>
          <span>
            {status === "active"
              ? "Active Brands"
              : status === "inactive"
                ? "Inactive Brands"
                : "Total Brands"}
          </span>

          <strong>{pagination.total}</strong>
        </div>
      </div>

      {/* TOOLBAR */}
      <div className="brand-toolbar">

        {/* SEARCH */}
        <div className="brand-search">
          <Search size={17} />

          <input
            type="text"
            placeholder="Search brands..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />
        </div>

        {/* STATUS FILTER */}
        <div className="brand-filter">
          <Filter size={15} />

          <select
            value={status}
            onChange={(e) => {
              setStatus(e.target.value);
              setPage(1);
            }}
          >
            <option value="active">Active Brands</option>
            <option value="inactive">Inactive Brands</option>
            <option value="">All Brands</option>
          </select>
        </div>

        {/* REFRESH */}
        <button
          className="brand-refresh-btn"
          onClick={handleRefresh}
          disabled={refreshing}
          title="Refresh brands"
        >
          <RefreshCw
            size={17}
            className={refreshing ? "loading-spin" : ""}
          />
        </button>
      </div>

      {/* TABLE CARD */}
      <div className="brand-table-card">

        <div className="brand-table-heading">
          <div>
            <h2>
              {status === "active"
                ? "Active Brands"
                : status === "inactive"
                  ? "Inactive Brands"
                  : "All Brands"}
            </h2>

            <p>
              View and manage your brand catalogue.
            </p>
          </div>

          <span className="brand-count">
            {pagination.total} Brands
          </span>
        </div>

        {/* ERROR */}
        {error && (
          <div className="brand-error">
            {error}

            <button onClick={() => fetchBrands()}>
              Retry
            </button>
          </div>
        )}

        {/* LOADING */}
        {loading ? (
          <div className="brand-loading">
            <RefreshCw
              size={22}
              className="loading-spin"
            />

            <span>Loading brands...</span>
          </div>
        ) : brands.length === 0 ? (

          /* EMPTY STATE */
          <div className="brand-empty">
            <Building2 size={36} />

            <h3>No brands found</h3>

            <p>
              Try changing your search or add your first brand.
            </p>

            {status !== "inactive" && (
              <Link
                to="/admin/brands/new"
                className="add-brand-btn"
              >
                <Plus size={16} />
                Add Brand
              </Link>
            )}
          </div>
        ) : (
          <>
            {/* BRAND TABLE */}
            <div className="brand-table-scroll">
              <table className="brand-table">

                <thead>
                  <tr>
                    <th>BRAND</th>
                    <th>DESCRIPTION</th>
                    <th>PRODUCTS</th>
                    <th>STATUS</th>
                    <th>ACTIONS</th>
                  </tr>
                </thead>

                <tbody>
                  {brands.map((brand) => {
                    const logo = getBrandLogo(brand);
                    const isDeleting = deletingId === brand.id;

                    return (
                      <tr key={brand.id}>

                        {/* BRAND */}
                        <td>
                          <div className="brand-info-cell">

                            <div className="brand-thumbnail">
                              {logo ? (
                                <img
                                  src={logo}
                                  alt={brand.name}
                                  loading="lazy"
                                  onError={(e) => {
                                    e.currentTarget.style.display = "none";
                                  }}
                                />
                              ) : (
                                <Tag size={20} />
                              )}
                            </div>

                            <div>
                              <strong>{brand.name}</strong>
                              <small>{brand.slug}</small>
                            </div>

                          </div>
                        </td>

                        {/* DESCRIPTION */}
                        <td>
                          <span className="brand-description">
                            {brand.description || "—"}
                          </span>
                        </td>

                        {/* PRODUCT COUNT */}
                        <td>
                          <span className="brand-product-count">
                            {brand._count?.products ??
                              brand.productCount ??
                              0}
                          </span>
                        </td>

                        {/* STATUS */}
                        <td>
                          <span
                            className={`brand-status ${
                              brand.isActive ? "active" : "inactive"
                            }`}
                          >
                            {brand.isActive ? "Active" : "Inactive"}
                          </span>
                        </td>

                        {/* ACTIONS */}
                        <td>
                          <div className="brand-actions">

                            <Link
                              to={`/brands/${brand.slug}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="brand-action-btn view"
                              title="View brand"
                            >
                              <Eye size={15} />
                            </Link>

                            <Link
                              to={`/admin/brands/edit/${brand.id}`}
                              className="brand-action-btn edit"
                              title="Edit brand"
                            >
                              <Pencil size={15} />
                            </Link>

                            <button
                              className="brand-action-btn delete"
                              title="Permanently delete brand"
                              disabled={isDeleting}
                              onClick={() =>
                                handleDelete(
                                  brand.id,
                                  brand.name,
                                  brand._count?.products ??
                                    brand.productCount ??
                                    0
                                )
                              }
                            >
                              {isDeleting ? (
                                <RefreshCw
                                  size={15}
                                  className="loading-spin"
                                />
                              ) : (
                                <Trash2 size={15} />
                              )}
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
            <div className="brand-pagination">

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
