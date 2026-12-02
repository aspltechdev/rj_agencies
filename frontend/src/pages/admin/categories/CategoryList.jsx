
// // import { useCallback, useEffect, useState } from "react";
// // import { Link } from "react-router-dom";
// // import {
// //   Plus,
// //   Search,
// //   Pencil,
// //   Trash2,
// //   Package,
// //   RefreshCw,
// //   FolderOpen,
// //   ChevronLeft,
// //   ChevronRight,
// //   Image as ImageIcon,
// // } from "lucide-react";

// // import api from "../../../services/api";
// // import "./CategoryList.css";

// // const API_ORIGIN = (
// //   import.meta.env.VITE_API_URL || "http://localhost:5177/api"
// // ).replace(/\/api\/?$/, "");

// // const getImageUrl = (image) => {
// //   if (!image) return "";
// //   if (image.startsWith("http")) return image;
// //   return `${API_ORIGIN}${image.startsWith("/") ? "" : "/"}${image}`;
// // };

// // export default function CategoryList() {
// //   const [categories, setCategories] = useState([]);
// //   const [search, setSearch] = useState("");
// //   const [status, setStatus] = useState("all");
// //   const [page, setPage] = useState(1);
// //   const [pagination, setPagination] = useState({
// //     total: 0,
// //     totalPages: 1,
// //   });

// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState("");

// //   const fetchCategories = useCallback(async () => {
// //     try {
// //       setLoading(true);
// //       setError("");

// //       const response = await api.get("/categories", {
// //         params: {
// //           search,
// //           status,
// //           page,
// //           limit: 10,
// //         },
// //       });

// //       const result = response.data;

// //       setCategories(result.data || []);
// //       setPagination(
// //         result.pagination || { total: 0, totalPages: 1 }
// //       );
// //     } catch (err) {
// //       console.error("Category fetch error:", err);
// //       setError(
// //         err.response?.data?.message || "Unable to load categories."
// //       );
// //     } finally {
// //       setLoading(false);
// //     }
// //   }, [search, status, page]);

// //   useEffect(() => {
// //     fetchCategories();
// //   }, [fetchCategories]);

// //   const handleSearch = (value) => {
// //     setSearch(value);
// //     setPage(1);
// //   };

// //   const handleStatusChange = (value) => {
// //     setStatus(value);
// //     setPage(1);
// //   };

// //   const handleDelete = async (category) => {
// //     const confirmed = window.confirm(
// //       `Are you sure you want to deactivate "${category.name}"?`
// //     );

// //     if (!confirmed) return;

// //     try {
// //       await api.delete(`/categories/${category.id}`);
// //       await fetchCategories();
// //     } catch (err) {
// //       window.alert(
// //         err.response?.data?.message ||
// //           "Unable to deactivate this category."
// //       );
// //     }
// //   };

// //   return (
// //     <div className="category-page">
// //       <div className="category-page-header">
// //         <div>
// //           <span className="category-eyebrow">
// //             CATALOGUE MANAGEMENT
// //           </span>

// //           <h1>Categories</h1>

// //           <p>
// //             Organise your frozen food and bakery product catalogue.
// //           </p>
// //         </div>

// //         <Link
// //           to="/admin/categories/new"
// //           className="category-add-btn"
// //         >
// //           <Plus size={18} />
// //           Add Category
// //         </Link>
// //       </div>

// //       <div className="category-stats">
// //         <div className="category-stat-card">
// //           <div className="category-stat-icon">
// //             <FolderOpen size={21} />
// //           </div>

// //           <div>
// //             <span>Total Categories</span>
// //             <strong>{pagination.total || 0}</strong>
// //           </div>
// //         </div>

// //         <div className="category-stat-card">
// //           <div className="category-stat-icon">
// //             <Package size={21} />
// //           </div>

// //           <div>
// //             <span>Products in Listed Categories</span>
// //             <strong>
// //               {categories.reduce(
// //                 (total, category) =>
// //                   total + (category._count?.products || 0),
// //                 0
// //               )}
// //             </strong>
// //           </div>
// //         </div>
// //       </div>

// //       <div className="category-toolbar">
// //         <div className="category-search">
// //           <Search size={18} />

// //           <input
// //             type="text"
// //             placeholder="Search categories..."
// //             value={search}
// //             onChange={(e) => handleSearch(e.target.value)}
// //           />
// //         </div>

// //         <select
// //           value={status}
// //           onChange={(e) => handleStatusChange(e.target.value)}
// //           className="category-status-filter"
// //         >
// //           <option value="all">All Categories</option>
// //           <option value="active">Active</option>
// //           <option value="inactive">Inactive</option>
// //         </select>

// //         <button
// //           type="button"
// //           className="category-refresh-btn"
// //           onClick={fetchCategories}
// //           title="Refresh categories"
// //         >
// //           <RefreshCw size={17} />
// //         </button>
// //       </div>

// //       <div className="category-table-card">
// //         <div className="category-table-heading">
// //           <div>
// //             <h2>All Categories</h2>
// //             <span>{pagination.total || 0} categories found</span>
// //           </div>
// //         </div>

// //         {loading ? (
// //           <div className="category-loading">
// //             <RefreshCw size={22} className="category-spin" />
// //             <p>Loading categories...</p>
// //           </div>
// //         ) : error ? (
// //           <div className="category-error">
// //             <p>{error}</p>
// //             <button onClick={fetchCategories}>Try Again</button>
// //           </div>
// //         ) : categories.length === 0 ? (
// //           <div className="category-empty">
// //             <FolderOpen size={38} />
// //             <h3>No categories found</h3>
// //             <p>Create your first category to organise your products.</p>
// //             <Link to="/admin/categories/new">
// //               <Plus size={16} />
// //               Create Category
// //             </Link>
// //           </div>
// //         ) : (
// //           <>
// //             <div className="category-table-scroll">
// //               <table className="category-table">
// //                 <thead>
// //                   <tr>
// //                     <th>Category</th>
// //                     <th>Slug</th>
// //                     <th>Products</th>
// //                     <th>Status</th>
// //                     <th>Created</th>
// //                     <th>Actions</th>
// //                   </tr>
// //                 </thead>

// //                 <tbody>
// //                   {categories.map((category) => (
// //                     <tr key={category.id}>
// //                       <td>
// //                         <div className="category-info">
// //                           <div className="category-thumbnail">
// //                             {category.image ? (
// //                               <img
// //                                 src={getImageUrl(category.image)}
// //                                 alt={category.name}
// //                               />
// //                             ) : (
// //                               <ImageIcon size={22} />
// //                             )}
// //                           </div>

// //                           <div>
// //                             <strong>{category.name}</strong>
// //                             <span>
// //                               {category.description || "No description"}
// //                             </span>
// //                           </div>
// //                         </div>
// //                       </td>

// //                       <td>
// //                         <span className="category-slug">
// //                           {category.slug}
// //                         </span>
// //                       </td>

// //                       <td>
// //                         <span className="category-product-count">
// //                           <Package size={15} />
// //                           {category._count?.products || 0}
// //                         </span>
// //                       </td>

// //                       <td>
// //                         <span
// //                           className={`category-status ${
// //                             category.isActive ? "active" : "inactive"
// //                           }`}
// //                         >
// //                           {category.isActive ? "Active" : "Inactive"}
// //                         </span>
// //                       </td>

// //                       <td>
// //                         {new Date(category.createdAt).toLocaleDateString(
// //                           "en-IN",
// //                           {
// //                             day: "2-digit",
// //                             month: "short",
// //                             year: "numeric",
// //                           }
// //                         )}
// //                       </td>

// //                       <td>
// //                         <div className="category-actions">
// //                           <Link
// //                             to={`/admin/categories/edit/${category.id}`}
// //                             className="category-action-btn edit"
// //                             title="Edit category"
// //                           >
// //                             <Pencil size={16} />
// //                           </Link>

// //                           {category.isActive && (
// //                             <button
// //                               type="button"
// //                               className="category-action-btn delete"
// //                               title="Deactivate category"
// //                               onClick={() => handleDelete(category)}
// //                             >
// //                               <Trash2 size={16} />
// //                             </button>
// //                           )}
// //                         </div>
// //                       </td>
// //                     </tr>
// //                   ))}
// //                 </tbody>
// //               </table>
// //             </div>

// //             <div className="category-pagination">
// //               <span>
// //                 Page {page} of {Math.max(1, pagination.totalPages || 1)}
// //               </span>

// //               <div>
// //                 <button
// //                   disabled={page <= 1}
// //                   onClick={() => setPage((prev) => prev - 1)}
// //                 >
// //                   <ChevronLeft size={17} />
// //                   Previous
// //                 </button>

// //                 <button
// //                   disabled={page >= (pagination.totalPages || 1)}
// //                   onClick={() => setPage((prev) => prev + 1)}
// //                 >
// //                   Next
// //                   <ChevronRight size={17} />
// //                 </button>
// //               </div>
// //             </div>
// //           </>
// //         )}
// //       </div>
// //     </div>
// //   );
// // }


// import { useCallback, useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import {
//   Plus,
//   Search,
//   Pencil,
//   Trash2,
//   Package,
//   RefreshCw,
//   FolderOpen,
//   ChevronLeft,
//   ChevronRight,
//   Image as ImageIcon,
//   RotateCcw,
//   X,
//   CheckCircle2,
//   AlertCircle,
// } from "lucide-react";

// import api from "../../../services/api";
// import "./CategoryList.css";

// const API_ORIGIN = (
//   import.meta.env.VITE_API_URL || "http://localhost:5177/api"
// ).replace(/\/api\/?$/, "");

// const getImageUrl = (image) => {
//   if (!image) return "";
//   if (image.startsWith("http")) return image;
//   return `${API_ORIGIN}${image.startsWith("/") ? "" : "/"}${image}`;
// };

// export default function CategoryList() {
//   const [categories, setCategories] = useState([]);
//   const [search, setSearch] = useState("");
//   const [status, setStatus] = useState("all");
//   const [page, setPage] = useState(1);

//   const [pagination, setPagination] = useState({
//     total: 0,
//     totalPages: 1,
//   });

//   const [loading, setLoading] = useState(true);
//   const [actionId, setActionId] = useState(null);
//   const [error, setError] = useState("");
//   const [toast, setToast] = useState(null);
//   const [confirmCategory, setConfirmCategory] = useState(null);

//   const showToast = (type, message) => {
//     setToast({ type, message });

//     window.setTimeout(() => {
//       setToast(null);
//     }, 3500);
//   };

//   const fetchCategories = useCallback(async () => {
//     try {
//       setLoading(true);
//       setError("");

//       const response = await api.get("/categories", {
//         params: { search, status, page, limit: 10 },
//       });

//       setCategories(response.data.data || []);
//       setPagination(
//         response.data.pagination || { total: 0, totalPages: 1 }
//       );
//     } catch (err) {
//       setError(
//         err.response?.data?.message || "Unable to load categories."
//       );
//     } finally {
//       setLoading(false);
//     }
//   }, [search, status, page]);

//   useEffect(() => {
//     fetchCategories();
//   }, [fetchCategories]);

//   const handleDeactivate = async () => {
//     if (!confirmCategory) return;

//     try {
//       setActionId(confirmCategory.id);

//       await api.delete(`/categories/${confirmCategory.id}`);

//       setConfirmCategory(null);
//       showToast("success", "Category deactivated successfully.");
//       await fetchCategories();
//     } catch (err) {
//       showToast(
//         "error",
//         err.response?.data?.message || "Unable to deactivate category."
//       );
//     } finally {
//       setActionId(null);
//     }
//   };

//   const handleRestore = async (category) => {
//     try {
//       setActionId(category.id);

//       await api.put(`/categories/${category.id}`, {
//         name: category.name,
//         slug: category.slug,
//         description: category.description || "",
//         isActive: true,
//       });

//       showToast("success", "Category activated successfully.");
//       await fetchCategories();
//     } catch (err) {
//       showToast(
//         "error",
//         err.response?.data?.message || "Unable to activate category."
//       );
//     } finally {
//       setActionId(null);
//     }
//   };

//   return (
//     <div className="category-page">
//       {toast && (
//         <div className={`category-toast ${toast.type}`}>
//           {toast.type === "success" ? (
//             <CheckCircle2 size={19} />
//           ) : (
//             <AlertCircle size={19} />
//           )}
//           <span>{toast.message}</span>
//           <button onClick={() => setToast(null)} aria-label="Close">
//             <X size={16} />
//           </button>
//         </div>
//       )}

//       <div className="category-page-header">
//         <div>
//           <span className="category-eyebrow">CATALOGUE MANAGEMENT</span>
//           <h1>Categories</h1>
//           <p>Organise your frozen food and bakery product catalogue.</p>
//         </div>

//         <Link to="/admin/categories/new" className="category-add-btn">
//           <Plus size={18} />
//           Add Category
//         </Link>
//       </div>

//       <div className="category-stats">
//         <div className="category-stat-card">
//           <div className="category-stat-icon">
//             <FolderOpen size={21} />
//           </div>
//           <div>
//             <span>Total Categories</span>
//             <strong>{pagination.total || 0}</strong>
//           </div>
//         </div>

//         <div className="category-stat-card">
//           <div className="category-stat-icon">
//             <Package size={21} />
//           </div>
//           <div>
//             <span>Products in Listed Categories</span>
//             <strong>
//               {categories.reduce(
//                 (total, category) =>
//                   total + (category._count?.products || 0),
//                 0
//               )}
//             </strong>
//           </div>
//         </div>
//       </div>

//       <div className="category-toolbar">
//         <div className="category-search">
//           <Search size={18} />
//           <input
//             type="text"
//             placeholder="Search categories..."
//             value={search}
//             onChange={(e) => {
//               setSearch(e.target.value);
//               setPage(1);
//             }}
//           />
//         </div>

//         <select
//           value={status}
//           onChange={(e) => {
//             setStatus(e.target.value);
//             setPage(1);
//           }}
//           className="category-status-filter"
//         >
//           <option value="all">All Categories</option>
//           <option value="active">Active</option>
//           <option value="inactive">Inactive</option>
//         </select>

//         <button
//           type="button"
//           className="category-refresh-btn"
//           onClick={fetchCategories}
//           title="Refresh"
//           disabled={loading}
//         >
//           <RefreshCw size={17} />
//         </button>
//       </div>

//       <div className="category-table-card">
//         <div className="category-table-heading">
//           <div>
//             <h2>All Categories</h2>
//             <span>{pagination.total || 0} categories found</span>
//           </div>
//         </div>

//         {loading ? (
//           <div className="category-loading">
//             <RefreshCw size={22} className="category-spin" />
//             <p>Loading categories...</p>
//           </div>
//         ) : error ? (
//           <div className="category-error">
//             <p>{error}</p>
//             <button onClick={fetchCategories}>Try Again</button>
//           </div>
//         ) : categories.length === 0 ? (
//           <div className="category-empty">
//             <FolderOpen size={38} />
//             <h3>No categories found</h3>
//             <p>Create your first category to organise your products.</p>
//             <Link to="/admin/categories/new">
//               <Plus size={16} />
//               Create Category
//             </Link>
//           </div>
//         ) : (
//           <>
//             <div className="category-table-scroll">
//               <table className="category-table">
//                 <thead>
//                   <tr>
//                     <th>Category</th>
//                     <th>Slug</th>
//                     <th>Products</th>
//                     <th>Status</th>
//                     <th>Created</th>
//                     <th>Actions</th>
//                   </tr>
//                 </thead>

//                 <tbody>
//                   {categories.map((category) => (
//                     <tr key={category.id}>
//                       <td>
//                         <div className="category-info">
//                           <div className="category-thumbnail">
//                             {category.image ? (
//                               <img
//                                 src={getImageUrl(category.image)}
//                                 alt={category.name}
//                               />
//                             ) : (
//                               <ImageIcon size={22} />
//                             )}
//                           </div>

//                           <div>
//                             <strong>{category.name}</strong>
//                             <span>
//                               {category.description || "No description"}
//                             </span>
//                           </div>
//                         </div>
//                       </td>

//                       <td>
//                         <span className="category-slug">
//                           {category.slug}
//                         </span>
//                       </td>

//                       <td>
//                         <span className="category-product-count">
//                           <Package size={15} />
//                           {category._count?.products || 0}
//                         </span>
//                       </td>

//                       <td>
//                         <span
//                           className={`category-status ${
//                             category.isActive ? "active" : "inactive"
//                           }`}
//                         >
//                           {category.isActive ? "Active" : "Inactive"}
//                         </span>
//                       </td>

//                       <td>
//                         {category.createdAt
//                           ? new Date(category.createdAt).toLocaleDateString(
//                               "en-IN",
//                               {
//                                 day: "2-digit",
//                                 month: "short",
//                                 year: "numeric",
//                               }
//                             )
//                           : "—"}
//                       </td>

//                       <td>
//                         <div className="category-actions">
//                           <Link
//                             to={`/admin/categories/edit/${category.id}`}
//                             className="category-action-btn edit"
//                             title="Edit category"
//                           >
//                             <Pencil size={16} />
//                           </Link>

//                           {category.isActive ? (
//                             <button
//                               type="button"
//                               className="category-action-btn delete"
//                               title="Deactivate category"
//                               disabled={actionId === category.id}
//                               onClick={() => setConfirmCategory(category)}
//                             >
//                               {actionId === category.id ? (
//                                 <RefreshCw size={16} className="category-spin" />
//                               ) : (
//                                 <Trash2 size={16} />
//                               )}
//                             </button>
//                           ) : (
//                             <button
//                               type="button"
//                               className="category-action-btn restore"
//                               title="Activate category"
//                               disabled={actionId === category.id}
//                               onClick={() => handleRestore(category)}
//                             >
//                               {actionId === category.id ? (
//                                 <RefreshCw size={16} className="category-spin" />
//                               ) : (
//                                 <RotateCcw size={16} />
//                               )}
//                             </button>
//                           )}
//                         </div>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>

//             <div className="category-pagination">
//               <span>
//                 Page {page} of {Math.max(1, pagination.totalPages || 1)}
//               </span>

//               <div>
//                 <button
//                   disabled={page <= 1}
//                   onClick={() => setPage((prev) => prev - 1)}
//                 >
//                   <ChevronLeft size={17} />
//                   Previous
//                 </button>

//                 <button
//                   disabled={page >= (pagination.totalPages || 1)}
//                   onClick={() => setPage((prev) => prev + 1)}
//                 >
//                   Next
//                   <ChevronRight size={17} />
//                 </button>
//               </div>
//             </div>
//           </>
//         )}
//       </div>

//       {confirmCategory && (
//         <div
//           className="category-confirm-backdrop"
//           onMouseDown={(e) => {
//             if (e.target === e.currentTarget) setConfirmCategory(null);
//           }}
//         >
//           <div className="category-confirm-card">
//             <div className="category-confirm-icon">
//               <Trash2 size={22} />
//             </div>

//             <h3>Deactivate category?</h3>
//             <p>
//               <strong>{confirmCategory.name}</strong> will be hidden from
//               the public catalogue. This action does not permanently
//               delete the category.
//             </p>

//             <div className="category-confirm-actions">
//               <button
//                 type="button"
//                 className="category-confirm-cancel"
//                 onClick={() => setConfirmCategory(null)}
//                 disabled={Boolean(actionId)}
//               >
//                 Cancel
//               </button>

//               <button
//                 type="button"
//                 className="category-confirm-delete"
//                 onClick={handleDeactivate}
//                 disabled={Boolean(actionId)}
//               >
//                 {actionId ? "Processing..." : "Yes, Deactivate"}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }


import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  Package,
  RefreshCw,
  FolderOpen,
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  RotateCcw,
  X,
  CheckCircle2,
  AlertCircle,
  EyeOff,
  AlertTriangle,
} from "lucide-react";

import api from "../../../services/api";
import "./CategoryList.css";

const API_ORIGIN = (
  import.meta.env.VITE_API_URL || "http://localhost:5177/api"
).replace(/\/api\/?$/, "");

const getImageUrl = (image) => {
  if (!image) return "";
  if (image.startsWith("http")) return image;

  return `${API_ORIGIN}${image.startsWith("/") ? "" : "/"}${image}`;
};

export default function CategoryList() {
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [page, setPage] = useState(1);

  const [pagination, setPagination] = useState({
    total: 0,
    totalPages: 1,
  });

  const [loading, setLoading] = useState(true);
  const [actionId, setActionId] = useState(null);
  const [error, setError] = useState("");

  const [toast, setToast] = useState(null);
  const [confirmAction, setConfirmAction] = useState(null);

  // --------------------------------------------------
  // TOAST NOTIFICATION
  // --------------------------------------------------

  const showToast = (type, message) => {
    setToast({ type, message });

    window.setTimeout(() => {
      setToast((current) =>
        current?.message === message ? null : current
      );
    }, 3500);
  };

  // --------------------------------------------------
  // FETCH CATEGORIES
  // --------------------------------------------------

  const fetchCategories = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/categories", {
        params: {
          search,
          status,
          page,
          limit: 10,
        },
      });

      setCategories(response.data.data || []);

      setPagination(
        response.data.pagination || {
          total: 0,
          totalPages: 1,
        }
      );
    } catch (err) {
      console.error("Category fetch error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to load categories."
      );
    } finally {
      setLoading(false);
    }
  }, [search, status, page]);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  // --------------------------------------------------
  // CATEGORY ACTION HANDLER
  // --------------------------------------------------

  const handleCategoryAction = async () => {
    if (!confirmAction || actionId) return;

    const { category, type } = confirmAction;

    try {
      setActionId(category.id);

      if (type === "permanent") {
        await api.delete(
          `/categories/${category.id}/permanent`
        );
      } else {
        await api.delete(`/categories/${category.id}`);
      }

      setConfirmAction(null);

      showToast(
        "success",
        type === "permanent"
          ? "Category permanently deleted."
          : "Category deactivated successfully."
      );

      // Avoid staying on an empty page after deleting its last item.
      if (categories.length === 1 && page > 1) {
        setPage((previous) => previous - 1);
      } else {
        await fetchCategories();
      }
    } catch (err) {
      showToast(
        "error",
        err.response?.data?.message ||
          "Unable to complete this action."
      );
    } finally {
      setActionId(null);
    }
  };

  // --------------------------------------------------
  // RESTORE CATEGORY
  // --------------------------------------------------

  const handleRestore = async (category) => {
    if (actionId) return;

    try {
      setActionId(category.id);

      await api.put(`/categories/${category.id}`, {
        name: category.name,
        slug: category.slug,
        description: category.description || "",
        isActive: true,
      });

      showToast("success", "Category activated successfully.");

      await fetchCategories();
    } catch (err) {
      showToast(
        "error",
        err.response?.data?.message ||
          "Unable to activate category."
      );
    } finally {
      setActionId(null);
    }
  };

  // --------------------------------------------------
  // OPEN CONFIRMATION
  // --------------------------------------------------

  const openConfirmation = (category, type) => {
    setConfirmAction({ category, type });
  };

  // --------------------------------------------------
  // RENDER
  // --------------------------------------------------

  return (
    <div className="category-page">

      {/* TOAST NOTIFICATION */}

      {toast && (
        <div className={`category-toast ${toast.type}`}>
          {toast.type === "success" ? (
            <CheckCircle2 size={19} />
          ) : (
            <AlertCircle size={19} />
          )}

          <span>{toast.message}</span>

          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Close notification"
          >
            <X size={16} />
          </button>
        </div>
      )}

      {/* PAGE HEADER */}

      <div className="category-page-header">
        <div>
          <span className="category-eyebrow">
            CATALOGUE MANAGEMENT
          </span>

          <h1>Categories</h1>

          <p>
            Manage and organise your frozen food and bakery
            product categories.
          </p>
        </div>

        <Link
          to="/admin/categories/new"
          className="category-add-btn"
        >
          <Plus size={18} />
          Add Category
        </Link>
      </div>

      {/* STATISTICS */}

      <div className="category-stats">
        <div className="category-stat-card">
          <div className="category-stat-icon">
            <FolderOpen size={21} />
          </div>

          <div>
            <span>Total Categories</span>
            <strong>{pagination.total || 0}</strong>
          </div>
        </div>

        <div className="category-stat-card">
          <div className="category-stat-icon">
            <Package size={21} />
          </div>

          <div>
            <span>Products in Listed Categories</span>

            <strong>
              {categories.reduce(
                (total, category) =>
                  total + (category._count?.products || 0),
                0
              )}
            </strong>
          </div>
        </div>
      </div>

      {/* SEARCH AND FILTER */}

      <div className="category-toolbar">
        <div className="category-search">
          <Search size={18} />

          <input
            type="text"
            placeholder="Search categories..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />
        </div>

        <select
          value={status}
          onChange={(e) => {
            setStatus(e.target.value);
            setPage(1);
          }}
          className="category-status-filter"
        >
          <option value="all">All Categories</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>

        <button
          type="button"
          className="category-refresh-btn"
          onClick={fetchCategories}
          disabled={loading}
          title="Refresh categories"
        >
          <RefreshCw
            size={17}
            className={loading ? "category-spin" : ""}
          />
        </button>
      </div>

      {/* CATEGORY TABLE */}

      <div className="category-table-card">
        <div className="category-table-heading">
          <div>
            <h2>All Categories</h2>
            <span>
              {pagination.total || 0} categories found
            </span>
          </div>
        </div>

        {loading ? (
          <div className="category-loading">
            <RefreshCw
              size={23}
              className="category-spin"
            />
            <p>Loading categories...</p>
          </div>
        ) : error ? (
          <div className="category-error">
            <AlertCircle size={25} />
            <p>{error}</p>

            <button
              type="button"
              onClick={fetchCategories}
            >
              Try Again
            </button>
          </div>
        ) : categories.length === 0 ? (
          <div className="category-empty">
            <FolderOpen size={40} />

            <h3>No categories found</h3>

            <p>
              Create your first category to organise your products.
            </p>

            <Link to="/admin/categories/new">
              <Plus size={16} />
              Create Category
            </Link>
          </div>
        ) : (
          <>
            <div className="category-table-scroll">
              <table className="category-table">
                <thead>
                  <tr>
                    <th>Category</th>
                    <th>Slug</th>
                    <th>Products</th>
                    <th>Status</th>
                    <th>Created</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {categories.map((category) => {
                    const productCount =
                      category._count?.products || 0;

                    const isProcessing =
                      actionId === category.id;

                    return (
                      <tr key={category.id}>
                        {/* CATEGORY */}

                        <td>
                          <div className="category-info">
                            <div className="category-thumbnail">
                              {category.image ? (
                                <img
                                  src={getImageUrl(category.image)}
                                  alt={category.name}
                                />
                              ) : (
                                <ImageIcon size={22} />
                              )}
                            </div>

                            <div>
                              <strong>{category.name}</strong>

                              <span>
                                {category.description ||
                                  "No description"}
                              </span>
                            </div>
                          </div>
                        </td>

                        {/* SLUG */}

                        <td>
                          <span className="category-slug">
                            {category.slug}
                          </span>
                        </td>

                        {/* PRODUCT COUNT */}

                        <td>
                          <span className="category-product-count">
                            <Package size={15} />
                            {productCount}
                          </span>
                        </td>

                        {/* STATUS */}

                        <td>
                          <span
                            className={`category-status ${
                              category.isActive
                                ? "active"
                                : "inactive"
                            }`}
                          >
                            {category.isActive
                              ? "Active"
                              : "Inactive"}
                          </span>
                        </td>

                        {/* CREATED */}

                        <td>
                          {category.createdAt
                            ? new Date(
                                category.createdAt
                              ).toLocaleDateString("en-IN", {
                                day: "2-digit",
                                month: "short",
                                year: "numeric",
                              })
                            : "—"}
                        </td>

                        {/* ACTIONS */}

                        <td>
                          <div className="category-actions">

                            {/* EDIT */}

                            <Link
                              to={`/admin/categories/edit/${category.id}`}
                              className="category-action-btn edit"
                              title="Edit category"
                            >
                              <Pencil size={16} />
                            </Link>

                            {/* DEACTIVATE / RESTORE */}

                            {category.isActive ? (
                              <button
                                type="button"
                                className="category-action-btn deactivate"
                                title="Deactivate category"
                                disabled={isProcessing}
                                onClick={() =>
                                  openConfirmation(
                                    category,
                                    "deactivate"
                                  )
                                }
                              >
                                <EyeOff size={16} />
                              </button>
                            ) : (
                              <button
                                type="button"
                                className="category-action-btn restore"
                                title="Restore category"
                                disabled={isProcessing}
                                onClick={() =>
                                  handleRestore(category)
                                }
                              >
                                {isProcessing ? (
                                  <RefreshCw
                                    size={16}
                                    className="category-spin"
                                  />
                                ) : (
                                  <RotateCcw size={16} />
                                )}
                              </button>
                            )}

                            {/* PERMANENT DELETE */}

                            <button
                              type="button"
                              className="category-action-btn delete"
                              title="Permanently delete category"
                              disabled={isProcessing}
                              onClick={() =>
                                openConfirmation(
                                  category,
                                  "permanent"
                                )
                              }
                            >
                              <Trash2 size={16} />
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

            <div className="category-pagination">
              <span>
                Page {page} of{" "}
                {Math.max(1, pagination.totalPages || 1)}
              </span>

              <div>
                <button
                  type="button"
                  disabled={page <= 1}
                  onClick={() =>
                    setPage((previous) => previous - 1)
                  }
                >
                  <ChevronLeft size={17} />
                  Previous
                </button>

                <button
                  type="button"
                  disabled={
                    page >= (pagination.totalPages || 1)
                  }
                  onClick={() =>
                    setPage((previous) => previous + 1)
                  }
                >
                  Next
                  <ChevronRight size={17} />
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      {/* CONFIRMATION MODAL */}

      {confirmAction && (
        <div
          className="category-confirm-backdrop"
          onMouseDown={(e) => {
            if (
              e.target === e.currentTarget &&
              !actionId
            ) {
              setConfirmAction(null);
            }
          }}
        >
          <div className="category-confirm-card">

            <div
              className={`category-confirm-icon ${
                confirmAction.type === "permanent"
                  ? "permanent"
                  : ""
              }`}
            >
              {confirmAction.type === "permanent" ? (
                <Trash2 size={23} />
              ) : (
                <EyeOff size={23} />
              )}
            </div>

            <h3>
              {confirmAction.type === "permanent"
                ? "Delete Category Permanently?"
                : "Deactivate Category?"}
            </h3>

            <p>
              <strong>
                {confirmAction.category.name}
              </strong>

              {confirmAction.type === "permanent"
                ? " will be permanently removed from your database. This action cannot be undone."
                : " will be hidden from the public catalogue. You can restore it anytime."}
            </p>

            {/* BLOCK PERMANENT DELETE IF PRODUCTS EXIST */}

            {confirmAction.type === "permanent" &&
              (confirmAction.category._count?.products || 0) >
                0 && (
                <div className="category-delete-warning">
                  <AlertTriangle size={17} />

                  <span>
                    This category has{" "}
                    <strong>
                      {confirmAction.category._count.products}
                    </strong>{" "}
                    associated products. Reassign or remove those
                    products before permanently deleting this category.
                  </span>
                </div>
              )}

            {/* ACTION BUTTONS */}

            <div className="category-confirm-actions">
              <button
                type="button"
                className="category-confirm-cancel"
                disabled={Boolean(actionId)}
                onClick={() => setConfirmAction(null)}
              >
                Cancel
              </button>

              <button
                type="button"
                className={
                  confirmAction.type === "permanent"
                    ? "category-confirm-delete"
                    : "category-confirm-deactivate"
                }
                disabled={
                  Boolean(actionId) ||
                  (confirmAction.type === "permanent" &&
                    (confirmAction.category._count?.products ||
                      0) > 0)
                }
                onClick={handleCategoryAction}
              >
                {actionId ? (
                  <>
                    <RefreshCw
                      size={15}
                      className="category-spin"
                    />
                    Processing...
                  </>
                ) : confirmAction.type === "permanent" ? (
                  "Delete Permanently"
                ) : (
                  "Yes, Deactivate"
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
