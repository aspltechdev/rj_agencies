
// import { useEffect, useState } from "react";
// import { Link, useNavigate, useParams } from "react-router-dom";
// import {
//   ArrowLeft,
//   Package,
//   ImagePlus,
//   Save,
//   Star,
//   RefreshCw,
//   Upload,
//   X,
//   Trash2,
// } from "lucide-react";

// import api from "../../../services/api";
// import "./ProductForm.css";

// const API_ORIGIN = (
//   import.meta.env.VITE_API_URL || "http://localhost:5177/api"
// ).replace(/\/api\/?$/, "");

// const initialForm = {
//   name: "",
//   slug: "",
//   description: "",
//   packaging: "",
//   categoryId: "",
//   brandId: "",
//   availability: "AVAILABLE",
//   isFeatured: false,
//   isActive: true,
// };

// const slugify = (value = "") =>
//   value
//     .toLowerCase()
//     .trim()
//     .replace(/[^a-z0-9]+/g, "-")
//     .replace(/^-+|-+$/g, "");

// const getImageUrl = (imageUrl) => {
//   if (!imageUrl) return "";

//   if (
//     imageUrl.startsWith("http://") ||
//     imageUrl.startsWith("https://")
//   ) {
//     return imageUrl;
//   }

//   return `${API_ORIGIN}/${imageUrl.replace(/^\/+/, "")}`;
// };

// const getImagePath = (image) =>
//   image?.imageUrl ||
//   image?.url ||
//   image?.path ||
//   "";

// export default function ProductForm() {
//   const navigate = useNavigate();
//   const { id } = useParams();
//   const isEdit = Boolean(id);

//   const [form, setForm] = useState(initialForm);
//   const [categories, setCategories] = useState([]);
//   const [brands, setBrands] = useState([]);

//   const [existingImages, setExistingImages] = useState([]);
//   const [selectedImages, setSelectedImages] = useState([]);

//   const [loading, setLoading] = useState(false);
//   const [initialLoading, setInitialLoading] = useState(isEdit);
//   const [uploadingImages, setUploadingImages] = useState(false);

//   const [autoSlug, setAutoSlug] = useState(true);
//   const [dragActive, setDragActive] = useState(false);

//   const [error, setError] = useState("");
//   const [imageError, setImageError] = useState("");
//   const [success, setSuccess] = useState("");

//   const totalImages = existingImages.length + selectedImages.length;

//   // =====================================================
//   // LOAD DROPDOWN DATA
//   // =====================================================

//   useEffect(() => {
//     const loadDropdownData = async () => {
//       try {
//         const [categoryResponse, brandResponse] = await Promise.all([
//           api.get("/categories", {
//             params: { page: 1, limit: 100, status: "all" },
//           }),
//           api.get("/brands"),
//         ]);

//         const categoryData = categoryResponse.data?.data || [];
//         const brandData = brandResponse.data?.data || [];

//         setCategories(categoryData);
//         setBrands(brandData);
//       } catch (err) {
//         console.error("Dropdown data error:", err);
//         setError(
//           err.response?.data?.message ||
//           "Unable to load categories or brands. Please refresh."
//         );
//       }
//     };

//     loadDropdownData();
//   }, []);

//   // =====================================================
//   // LOAD EXISTING PRODUCT
//   // =====================================================

//   useEffect(() => {
//     if (!isEdit || !id) {
//       setInitialLoading(false);
//       return;
//     }

//     let cancelled = false;

//     const loadProduct = async () => {
//       try {
//         setInitialLoading(true);
//         setError("");

//         // Dedicated admin endpoint: fetch by database ID.
//         const response = await api.get(`/products/id/${id}`);

//         const product = response.data?.data;

//         if (!product) {
//           throw new Error("Product details were not returned by the server.");
//         }

//         if (cancelled) return;

//         setForm({
//           name: product.name || "",
//           slug: product.slug || "",
//           description: product.description || "",
//           packaging: product.packaging || "",
//           categoryId: product.categoryId || product.category?.id || "",
//           brandId: product.brandId || product.brand?.id || "",

//           // Database stores this field as a boolean.
//           availability:
//             product.availability === false
//               ? "OUT_OF_STOCK"
//               : "AVAILABLE",

//           isFeatured: Boolean(product.isFeatured),
//           isActive: product.isActive !== false,
//         });

//         setExistingImages(
//           Array.isArray(product.images) ? product.images : []
//         );

//         setSelectedImages([]);
//         setAutoSlug(false);
//       } catch (err) {
//         console.error("Product load error:", err);

//         if (!cancelled) {
//           setError(
//             err.response?.data?.message ||
//             err.message ||
//             "Unable to load product."
//           );
//         }
//       } finally {
//         if (!cancelled) {
//           setInitialLoading(false);
//         }
//       }
//     };

//     loadProduct();

//     return () => {
//       cancelled = true;
//     };
//   }, [id, isEdit]);

//   // =====================================================
//   // CLEAN UP TEMPORARY IMAGE PREVIEWS
//   // =====================================================

//   useEffect(() => {
//     return () => {
//       selectedImages.forEach((image) => {
//         URL.revokeObjectURL(image.preview);
//       });
//     };
//   }, [selectedImages]);

//   // =====================================================
//   // FORM INPUT HANDLERS
//   // =====================================================

//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;

//     setForm((previous) => {
//       const updated = {
//         ...previous,
//         [name]: type === "checkbox" ? checked : value,
//       };

//       if (name === "name" && autoSlug) {
//         updated.slug = slugify(value);
//       }

//       return updated;
//     });
//   };

//   const handleSlugChange = (e) => {
//     setAutoSlug(false);

//     setForm((previous) => ({
//       ...previous,
//       slug: slugify(e.target.value),
//     }));
//   };

//   // =====================================================
//   // IMAGE SELECTION
//   // =====================================================

//   const handleImageSelect = (files) => {
//     setImageError("");

//     const selected = Array.from(files || []);

//     if (!selected.length) return;

//     const allowedTypes = [
//       "image/jpeg",
//       "image/png",
//       "image/webp",
//     ];

//     const validFiles = selected.filter(
//       (file) =>
//         allowedTypes.includes(file.type) &&
//         file.size <= 5 * 1024 * 1024
//     );

//     if (validFiles.length !== selected.length) {
//       setImageError(
//         "Only JPG, PNG and WEBP images under 5 MB are allowed."
//       );
//     }

//     const availableSlots = 8 - totalImages;

//     if (availableSlots <= 0) {
//       setImageError("Maximum 8 images allowed per product.");
//       return;
//     }

//     if (validFiles.length > availableSlots) {
//       setImageError(
//         `You can upload only ${availableSlots} more image(s).`
//       );
//     }

//     const filesToAdd = validFiles.slice(0, availableSlots);

//     const newImages = filesToAdd.map((file) => ({
//       file,
//       preview: URL.createObjectURL(file),
//     }));

//     setSelectedImages((previous) => [
//       ...previous,
//       ...newImages,
//     ]);
//   };

//   const removeSelectedImage = (index) => {
//     setSelectedImages((previous) => {
//       const image = previous[index];

//       if (image?.preview) {
//         URL.revokeObjectURL(image.preview);
//       }

//       return previous.filter((_, i) => i !== index);
//     });
//   };

//   // =====================================================
//   // UPLOAD IMAGES
//   // =====================================================

//   const uploadImages = async (productId) => {
//     if (!selectedImages.length) return;

//     const formData = new FormData();

//     selectedImages.forEach(({ file }) => {
//       formData.append("images", file);
//     });

//     setUploadingImages(true);

//     try {
//       const response = await api.post(
//         `/products/${productId}/images`,
//         formData
//       );

//       const uploaded = response.data?.data || [];

//       setExistingImages((previous) => [
//         ...previous,
//         ...uploaded,
//       ]);

//       selectedImages.forEach((image) => {
//         URL.revokeObjectURL(image.preview);
//       });

//       setSelectedImages([]);
//     } finally {
//       setUploadingImages(false);
//     }
//   };

//   // =====================================================
//   // SET PRIMARY IMAGE
//   // =====================================================

//   const makePrimaryImage = async (imageId) => {
//     try {
//       await api.patch(
//         `/products/${id}/images/${imageId}/primary`
//       );

//       setExistingImages((previous) =>
//         previous.map((image) => ({
//           ...image,
//           isPrimary: image.id === imageId,
//         }))
//       );
//     } catch (err) {
//       setImageError(
//         err.response?.data?.message ||
//         "Unable to update primary image."
//       );
//     }
//   };

//   // =====================================================
//   // DELETE EXISTING IMAGE
//   // =====================================================

//   const removeExistingImage = async (imageId) => {
//     const confirmed = window.confirm(
//       "Are you sure you want to delete this image?"
//     );

//     if (!confirmed) return;

//     try {
//       await api.delete(
//         `/products/${id}/images/${imageId}`
//       );

//       setExistingImages((previous) =>
//         previous.filter((image) => image.id !== imageId)
//       );
//     } catch (err) {
//       setImageError(
//         err.response?.data?.message ||
//         "Unable to delete image."
//       );
//     }
//   };

//   // =====================================================
//   // SAVE PRODUCT
//   // =====================================================

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (loading) return;

//     setError("");
//     setImageError("");
//     setSuccess("");

//     if (!form.name.trim()) {
//       setError("Please enter a product name.");
//       return;
//     }

//     if (!form.slug.trim()) {
//       setError("Please enter a product URL slug.");
//       return;
//     }

//     if (!form.categoryId) {
//       setError("Please select a product category.");
//       return;
//     }

//     const payload = {
//       name: form.name.trim(),
//       slug: form.slug.trim(),
//       description: form.description.trim(),
//       packaging: form.packaging.trim(),
//       categoryId: form.categoryId,
//       brandId: form.brandId || null,

//       // Backend expects a boolean, not a string.
//       availability: form.availability === "AVAILABLE",

//       isFeatured: form.isFeatured,
//       isActive: form.isActive,
//     };

//     try {
//       setLoading(true);

//       let productId = id;

//       if (isEdit) {
//         await api.put(`/products/${id}`, payload);
//       } else {
//         const response = await api.post("/products", payload);

//         productId =
//           response.data?.data?.id ||
//           response.data?.product?.id ||
//           response.data?.id;
//       }

//       if (!productId) {
//         throw new Error(
//           "Product was saved, but the server did not return its ID."
//         );
//       }

//       if (selectedImages.length > 0) {
//         await uploadImages(productId);
//       }

//       setSuccess(
//         isEdit
//           ? "Product updated successfully."
//           : "Product created successfully."
//       );

//       setTimeout(() => {
//         navigate("/admin/products");
//       }, 900);
//     } catch (err) {
//       console.error("Product save error:", err);

//       setError(
//         err.response?.data?.message ||
//         err.message ||
//         "Unable to save product. Please check your details."
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   // =====================================================
//   // LOADING STATE
//   // =====================================================

//   if (initialLoading) {
//     return (
//       <div className="product-form-loading">
//         <RefreshCw size={23} className="loading-spin" />
//         <span>Loading product details...</span>
//       </div>
//     );
//   }

//   // =====================================================
//   // MAIN UI
//   // =====================================================

//   return (
//     <div className="product-form-page">

//       <div className="product-form-header">
//         <div>
//           <Link to="/admin/products" className="back-to-products">
//             <ArrowLeft size={15} />
//             Back to Products
//           </Link>

//           <span className="product-form-kicker">
//             INVENTORY MANAGEMENT
//           </span>

//           <h1>{isEdit ? "Edit Product" : "Add New Product"}</h1>

//           <p>
//             {isEdit
//               ? "Update the product information in your catalogue."
//               : "Add a new frozen food or bakery raw material to your catalogue."}
//           </p>
//         </div>
//       </div>

//       {error && <div className="form-alert error">{error}</div>}
//       {success && <div className="form-alert success">{success}</div>}

//       <form onSubmit={handleSubmit} className="product-form-layout">

//         <div className="product-form-main">

//           {/* BASIC INFORMATION */}

//           <section className="form-section">
//             <div className="form-section-heading">
//               <div className="form-section-icon">
//                 <Package size={18} />
//               </div>

//               <div>
//                 <h2>Basic Information</h2>
//                 <p>Enter the essential product details.</p>
//               </div>
//             </div>

//             <div className="form-fields">
//               <div className="form-field">
//                 <label htmlFor="product-name">
//                   Product Name <span>*</span>
//                 </label>

//                 <input
//                   id="product-name"
//                   name="name"
//                   value={form.name}
//                   onChange={handleChange}
//                   placeholder="Example: Premium Mozzarella Cheese"
//                   required
//                 />
//               </div>

//               <div className="form-field">
//                 <label htmlFor="product-slug">
//                   Product URL Slug <span>*</span>
//                 </label>

//                 <input
//                   id="product-slug"
//                   name="slug"
//                   value={form.slug}
//                   onChange={handleSlugChange}
//                   placeholder="premium-mozzarella-cheese"
//                   required
//                 />

//                 <small>
//                   Used in the product page URL. Lowercase letters and hyphens.
//                 </small>
//               </div>

//               <div className="form-field">
//                 <label htmlFor="product-description">
//                   Description
//                 </label>

//                 <textarea
//                   id="product-description"
//                   name="description"
//                   value={form.description}
//                   onChange={handleChange}
//                   placeholder="Describe the product, quality, usage and key features..."
//                   rows={5}
//                 />
//               </div>

//               <div className="form-field">
//                 <label htmlFor="product-packaging">
//                   Packaging Details
//                 </label>

//                 <input
//                   id="product-packaging"
//                   name="packaging"
//                   value={form.packaging}
//                   onChange={handleChange}
//                   placeholder="Example: 1 kg pack / 5 kg bulk pack"
//                 />
//               </div>
//             </div>
//           </section>

//           {/* CATEGORY AND BRAND */}

//           <section className="form-section">
//             <div className="form-section-heading">
//               <div className="form-section-icon">
//                 <Package size={18} />
//               </div>

//               <div>
//                 <h2>Category & Brand</h2>
//                 <p>Organise the product in your catalogue.</p>
//               </div>
//             </div>

//             <div className="form-fields two-columns">
//               <div className="form-field">
//                 <label htmlFor="product-category">
//                   Category <span>*</span>
//                 </label>

//                 <select
//                   id="product-category"
//                   name="categoryId"
//                   value={form.categoryId}
//                   onChange={handleChange}
//                   required
//                 >
//                   <option value="">Select category</option>

//                   {categories.map((item) => (
//                     <option key={item.id} value={item.id}>
//                       {item.name}
//                     </option>
//                   ))}
//                 </select>

//                 {!categories.length && (
//                   <small>
//                     Add a category before creating a product.
//                   </small>
//                 )}
//               </div>

//               <div className="form-field">
//                 <label htmlFor="product-brand">Brand</label>

//                 <select
//                   id="product-brand"
//                   name="brandId"
//                   value={form.brandId}
//                   onChange={handleChange}
//                 >
//                   <option value="">Select brand (optional)</option>

//                   {brands.map((item) => (
//                     <option key={item.id} value={item.id}>
//                       {item.name}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//             </div>
//           </section>

//           {/* PRODUCT IMAGES */}

//           <section className="form-section">
//             <div className="form-section-heading">
//               <div className="form-section-icon">
//                 <ImagePlus size={18} />
//               </div>

//               <div>
//                 <h2>Product Images</h2>
//                 <p>Upload product photos from your computer.</p>
//               </div>
//             </div>

//             <label
//               className={`image-dropzone ${
//                 dragActive ? "drag-active" : ""
//               }`}
//               onDragOver={(e) => {
//                 e.preventDefault();
//                 setDragActive(true);
//               }}
//               onDragLeave={() => setDragActive(false)}
//               onDrop={(e) => {
//                 e.preventDefault();
//                 setDragActive(false);
//                 handleImageSelect(e.dataTransfer.files);
//               }}
//             >
//               <input
//                 type="file"
//                 accept="image/jpeg,image/png,image/webp"
//                 multiple
//                 onChange={(e) => {
//                   handleImageSelect(e.target.files);
//                   e.target.value = "";
//                 }}
//               />

//               <div className="upload-icon">
//                 <Upload size={25} />
//               </div>

//               <strong>Click to upload or drag and drop</strong>

//               <span>
//                 JPG, PNG or WEBP · Maximum 5 MB per image
//               </span>

//               <small>Upload up to 8 product images</small>
//             </label>

//             {imageError && (
//               <div className="form-alert error image-error">
//                 {imageError}
//               </div>
//             )}

//             {(existingImages.length > 0 ||
//               selectedImages.length > 0) && (
//               <div className="uploaded-images-grid">

//                 {existingImages.map((image) => (
//                   <div
//                     className="uploaded-image-card"
//                     key={image.id}
//                   >
//                     <img
//                       src={getImageUrl(getImagePath(image))}
//                       alt={image.altText || form.name}
//                       onError={(e) => {
//                         e.currentTarget.style.opacity = "0.25";
//                       }}
//                     />

//                     {image.isPrimary && (
//                       <span className="primary-image-label">
//                         <Star size={11} fill="currentColor" />
//                         Primary
//                       </span>
//                     )}

//                     <div className="uploaded-image-actions">
//                       {!image.isPrimary && (
//                         <button
//                           type="button"
//                           onClick={() => makePrimaryImage(image.id)}
//                           title="Set as primary"
//                         >
//                           <Star size={14} />
//                         </button>
//                       )}

//                       <button
//                         type="button"
//                         onClick={() => removeExistingImage(image.id)}
//                         title="Delete image"
//                       >
//                         <Trash2 size={14} />
//                       </button>
//                     </div>
//                   </div>
//                 ))}

//                 {selectedImages.map((image, index) => (
//                   <div
//                     className="uploaded-image-card"
//                     key={image.preview}
//                   >
//                     <img
//                       src={image.preview}
//                       alt="Selected product"
//                     />

//                     <span className="pending-image-label">
//                       New image
//                     </span>

//                     <button
//                       type="button"
//                       className="remove-pending-image"
//                       onClick={() => removeSelectedImage(index)}
//                       title="Remove selected image"
//                     >
//                       <X size={14} />
//                     </button>
//                   </div>
//                 ))}
//               </div>
//             )}

//             <small className="upload-count">
//               {totalImages} / 8 images selected
//             </small>
//           </section>
//         </div>

//         {/* RIGHT COLUMN */}

//         <aside className="product-form-sidebar">

//           <section className="form-section">
//             <div className="form-section-heading">
//               <div>
//                 <h2>Product Settings</h2>
//                 <p>Control product visibility and availability.</p>
//               </div>
//             </div>

//             <div className="form-field">
//               <label htmlFor="product-availability">
//                 Availability
//               </label>

//               <select
//                 id="product-availability"
//                 name="availability"
//                 value={form.availability}
//                 onChange={handleChange}
//               >
//                 <option value="AVAILABLE">Available</option>
//                 <option value="OUT_OF_STOCK">Out of Stock</option>
//               </select>
//             </div>

//             <div className="form-toggle-row">
//               <div>
//                 <strong>Featured Product</strong>
//                 <small>Highlight on homepage</small>
//               </div>

//               <label className="toggle-control">
//                 <input
//                   type="checkbox"
//                   name="isFeatured"
//                   checked={form.isFeatured}
//                   onChange={handleChange}
//                 />
//                 <span />
//               </label>
//             </div>

//             <div className="form-toggle-row">
//               <div>
//                 <strong>Active Status</strong>
//                 <small>Visible in public catalogue</small>
//               </div>

//               <label className="toggle-control">
//                 <input
//                   type="checkbox"
//                   name="isActive"
//                   checked={form.isActive}
//                   onChange={handleChange}
//                 />
//                 <span />
//               </label>
//             </div>
//           </section>

//           {/* PRODUCT PREVIEW */}

//           <section className="form-section product-preview-card">
//             <span className="preview-label">PRODUCT PREVIEW</span>

//             <div className="preview-image">
//               {existingImages.length > 0 ||
//               selectedImages.length > 0 ? (
//                 <img
//                   src={(() => {
//                     const primary = existingImages.find(
//                       (image) => image.isPrimary
//                     );

//                     if (primary) {
//                       return getImageUrl(getImagePath(primary));
//                     }

//                     if (existingImages.length > 0) {
//                       return getImageUrl(
//                         getImagePath(existingImages[0])
//                       );
//                     }

//                     return selectedImages[0].preview;
//                   })()}
//                   alt={form.name || "Product"}
//                 />
//               ) : (
//                 <Package size={35} />
//               )}
//             </div>

//             <h3>{form.name || "Product Name"}</h3>

//             <p>
//               {categories.find(
//                 (item) => item.id === form.categoryId
//               )?.name || "Product Category"}
//             </p>

//             <div className="preview-tags">
//               {form.isFeatured && (
//                 <span>
//                   <Star size={11} fill="currentColor" />
//                   Featured
//                 </span>
//               )}

//               <span
//                 className={
//                   form.isActive
//                     ? "preview-active"
//                     : "preview-inactive"
//                 }
//               >
//                 {form.isActive ? "Active" : "Inactive"}
//               </span>
//             </div>
//           </section>

//           {/* SAVE ACTIONS */}

//           <div className="product-form-actions">
//             <button
//               type="submit"
//               className="save-product-btn"
//               disabled={loading || uploadingImages}
//             >
//               {loading || uploadingImages ? (
//                 <RefreshCw size={16} className="loading-spin" />
//               ) : (
//                 <Save size={16} />
//               )}

//               {uploadingImages
//                 ? "Uploading Images..."
//                 : loading
//                 ? "Saving..."
//                 : isEdit
//                 ? "Update Product"
//                 : "Save Product"}
//             </button>

//             <Link
//               to="/admin/products"
//               className="cancel-product-btn"
//             >
//               Cancel
//             </Link>
//           </div>
//         </aside>
//       </form>
//     </div>
//   );
// }


import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Package,
  ImagePlus,
  Save,
  Star,
  RefreshCw,
  Upload,
  X,
  Trash2,
} from "lucide-react";

import api from "../../../services/api";
import "./ProductForm.css";

const API_ORIGIN = (
  import.meta.env.VITE_API_URL || "http://localhost:5177/api"
).replace(/\/api\/?$/, "");

const initialForm = {
  name: "",
  slug: "",
  description: "",
  packaging: "",
  categoryId: "",
  brandId: "",
  availability: "AVAILABLE",
  isFeatured: false,
  isActive: true,
};

const slugify = (value = "") =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const getImageUrl = (imageUrl) => {
  if (!imageUrl) return "";

  if (
    imageUrl.startsWith("http://") ||
    imageUrl.startsWith("https://")
  ) {
    return imageUrl;
  }

  return `${API_ORIGIN}/${imageUrl.replace(/^\/+/, "")}`;
};

const getImagePath = (image) =>
  image?.imageUrl || image?.url || image?.path || "";

export default function ProductForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);

  const [form, setForm] = useState(initialForm);
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);

  const [existingImages, setExistingImages] = useState([]);
  const [selectedImages, setSelectedImages] = useState([]);

  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(isEdit);
  const [uploadingImages, setUploadingImages] = useState(false);

  const [autoSlug, setAutoSlug] = useState(true);
  const [dragActive, setDragActive] = useState(false);

  const [error, setError] = useState("");
  const [imageError, setImageError] = useState("");
  const [success, setSuccess] = useState("");

  // Keep track of preview URLs for safe cleanup on unmount.
  const selectedImagesRef = useRef([]);

  const totalImages = existingImages.length + selectedImages.length;

  // =====================================================
  // LOAD DROPDOWN DATA
  // =====================================================

  useEffect(() => {
    const loadDropdownData = async () => {
      try {
        const [categoryResponse, brandResponse] = await Promise.all([
          api.get("/categories", {
            params: { page: 1, limit: 100, status: "all" },
          }),
          api.get("/brands"),
        ]);

        setCategories(categoryResponse.data?.data || []);
        setBrands(brandResponse.data?.data || []);
      } catch (err) {
        console.error("Dropdown data error:", err);

        setError(
          err.response?.data?.message ||
            "Unable to load categories or brands. Please refresh."
        );
      }
    };

    loadDropdownData();
  }, []);

  // =====================================================
  // LOAD EXISTING PRODUCT BY ID
  // =====================================================

  useEffect(() => {
    if (!isEdit || !id) {
      setInitialLoading(false);
      return;
    }

    let cancelled = false;

    const loadProduct = async () => {
      try {
        setInitialLoading(true);
        setError("");

        // GET /api/products/id/:id
        const response = await api.get(`/products/id/${id}`);

        const product = response.data?.data;

        if (!product) {
          throw new Error(
            "Product details were not returned by the server."
          );
        }

        if (cancelled) return;

        setForm({
          name: product.name || "",
          slug: product.slug || "",
          description: product.description || "",
          packaging: product.packaging || "",
          categoryId: product.categoryId || product.category?.id || "",
          brandId: product.brandId || product.brand?.id || "",

          // Database availability is a boolean.
          availability:
            product.availability === false
              ? "OUT_OF_STOCK"
              : "AVAILABLE",

          isFeatured: Boolean(product.isFeatured),
          isActive: product.isActive !== false,
        });

        setExistingImages(
          Array.isArray(product.images) ? product.images : []
        );

        setAutoSlug(false);
      } catch (err) {
        console.error("Product load error:", err);

        if (!cancelled) {
          setError(
            err.response?.data?.message ||
              err.message ||
              "Unable to load product."
          );
        }
      } finally {
        if (!cancelled) {
          setInitialLoading(false);
        }
      }
    };

    loadProduct();

    return () => {
      cancelled = true;
    };
  }, [id, isEdit]);

  // =====================================================
  // CLEAN UP IMAGE PREVIEWS ON UNMOUNT
  // =====================================================

  useEffect(() => {
    return () => {
      selectedImagesRef.current.forEach((image) => {
        URL.revokeObjectURL(image.preview);
      });
    };
  }, []);

  // =====================================================
  // FORM INPUT HANDLERS
  // =====================================================

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((previous) => {
      const updated = {
        ...previous,
        [name]: type === "checkbox" ? checked : value,
      };

      if (name === "name" && autoSlug) {
        updated.slug = slugify(value);
      }

      return updated;
    });
  };

  const handleSlugChange = (e) => {
    setAutoSlug(false);

    setForm((previous) => ({
      ...previous,
      slug: slugify(e.target.value),
    }));
  };

  // =====================================================
  // IMAGE SELECTION
  // =====================================================

  const handleImageSelect = (files) => {
    setImageError("");

    const selected = Array.from(files || []);

    if (!selected.length) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    const validFiles = selected.filter(
      (file) =>
        allowedTypes.includes(file.type) &&
        file.size <= 5 * 1024 * 1024
    );

    if (validFiles.length !== selected.length) {
      setImageError(
        "Only JPG, PNG and WEBP images under 5 MB are allowed."
      );
    }

    const availableSlots = 8 - totalImages;

    if (availableSlots <= 0) {
      setImageError("Maximum 8 images allowed per product.");
      return;
    }

    if (validFiles.length > availableSlots) {
      setImageError(
        `You can upload only ${availableSlots} more image(s).`
      );
    }

    const filesToAdd = validFiles.slice(0, availableSlots);

    const newImages = filesToAdd.map((file) => ({
      file,
      preview: URL.createObjectURL(file),
    }));

    setSelectedImages((previous) => {
      const updated = [...previous, ...newImages];
      selectedImagesRef.current = updated;
      return updated;
    });
  };

  const removeSelectedImage = (index) => {
    setSelectedImages((previous) => {
      const image = previous[index];

      if (image?.preview) {
        URL.revokeObjectURL(image.preview);
      }

      const updated = previous.filter((_, i) => i !== index);
      selectedImagesRef.current = updated;

      return updated;
    });
  };

  // =====================================================
  // UPLOAD IMAGES
  // =====================================================

  const uploadImages = async (productId) => {
    if (!selectedImages.length) return;

    const formData = new FormData();

    selectedImages.forEach(({ file }) => {
      formData.append("images", file);
    });

    setUploadingImages(true);

    try {
      // POST /api/products/:id/images
      const response = await api.post(
        `/products/${productId}/images`,
        formData
      );

      const uploaded = response.data?.data || [];

      setExistingImages((previous) => [
        ...previous,
        ...uploaded,
      ]);

      selectedImages.forEach((image) => {
        URL.revokeObjectURL(image.preview);
      });

      setSelectedImages([]);
      selectedImagesRef.current = [];
    } finally {
      setUploadingImages(false);
    }
  };

  // =====================================================
  // SET PRIMARY IMAGE
  // =====================================================

  const makePrimaryImage = async (imageId) => {
    try {
      // PATCH /api/products/:id/images/:imageId/primary
      await api.patch(
        `/products/${id}/images/${imageId}/primary`
      );

      setExistingImages((previous) =>
        previous.map((image) => ({
          ...image,
          isPrimary: image.id === imageId,
        }))
      );
    } catch (err) {
      setImageError(
        err.response?.data?.message ||
          "Unable to update primary image."
      );
    }
  };

  // =====================================================
  // DELETE EXISTING IMAGE
  // =====================================================

  const removeExistingImage = async (imageId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this image?"
    );

    if (!confirmed) return;

    try {
      // DELETE /api/products/:id/images/:imageId
      await api.delete(
        `/products/${id}/images/${imageId}`
      );

      setExistingImages((previous) =>
        previous.filter((image) => image.id !== imageId)
      );
    } catch (err) {
      setImageError(
        err.response?.data?.message ||
          "Unable to delete image."
      );
    }
  };

  // =====================================================
  // SAVE PRODUCT
  // =====================================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setError("");
    setImageError("");
    setSuccess("");

    if (!form.name.trim()) {
      setError("Please enter a product name.");
      return;
    }

    if (!form.slug.trim()) {
      setError("Please enter a product URL slug.");
      return;
    }

    if (!form.categoryId) {
      setError("Please select a product category.");
      return;
    }

    const payload = {
      name: form.name.trim(),
      slug: form.slug.trim(),
      description: form.description.trim(),
      packaging: form.packaging.trim(),
      categoryId: form.categoryId,
      brandId: form.brandId || null,

      // Convert form string into database boolean.
      availability: form.availability === "AVAILABLE",

      isFeatured: form.isFeatured,
      isActive: form.isActive,
    };

    try {
      setLoading(true);

      let productId = id;

      if (isEdit) {
        // PUT /api/products/:id
        await api.put(`/products/${id}`, payload);
      } else {
        // POST /api/products
        const response = await api.post("/products", payload);

        productId =
          response.data?.data?.id ||
          response.data?.product?.id ||
          response.data?.id;
      }

      if (!productId) {
        throw new Error(
          "Product was saved, but the server did not return its ID."
        );
      }

      if (selectedImages.length > 0) {
        await uploadImages(productId);
      }

      setSuccess(
        isEdit
          ? "Product updated successfully."
          : "Product created successfully."
      );

      setTimeout(() => {
        navigate("/admin/products");
      }, 900);
    } catch (err) {
      console.error("Product save error:", err);

      setError(
        err.response?.data?.message ||
          err.message ||
          "Unable to save product. Please check your details."
      );
    } finally {
      setLoading(false);
    }
  };

  // =====================================================
  // LOADING STATE
  // =====================================================

  if (initialLoading) {
    return (
      <div className="product-form-loading">
        <RefreshCw size={23} className="loading-spin" />
        <span>Loading product details...</span>
      </div>
    );
  }

  // =====================================================
  // MAIN UI
  // =====================================================

  return (
    <div className="product-form-page">

      {/* HEADER */}

      <div className="product-form-header">
        <div>
          <Link to="/admin/products" className="back-to-products">
            <ArrowLeft size={15} />
            Back to Products
          </Link>

          <span className="product-form-kicker">
            INVENTORY MANAGEMENT
          </span>

          <h1>{isEdit ? "Edit Product" : "Add New Product"}</h1>

          <p>
            {isEdit
              ? "Update the product information in your catalogue."
              : "Add a new frozen food or bakery raw material to your catalogue."}
          </p>
        </div>
      </div>

      {/* NOTIFICATIONS */}

      {error && <div className="form-alert error">{error}</div>}
      {success && <div className="form-alert success">{success}</div>}

      <form onSubmit={handleSubmit} className="product-form-layout">

        {/* LEFT COLUMN */}

        <div className="product-form-main">

          {/* BASIC INFORMATION */}

          <section className="form-section">
            <div className="form-section-heading">
              <div className="form-section-icon">
                <Package size={18} />
              </div>

              <div>
                <h2>Basic Information</h2>
                <p>Enter the essential product details.</p>
              </div>
            </div>

            <div className="form-fields">

              <div className="form-field">
                <label htmlFor="product-name">
                  Product Name <span>*</span>
                </label>

                <input
                  id="product-name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Example: Premium Mozzarella Cheese"
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="product-slug">
                  Product URL Slug <span>*</span>
                </label>

                <input
                  id="product-slug"
                  name="slug"
                  value={form.slug}
                  onChange={handleSlugChange}
                  placeholder="premium-mozzarella-cheese"
                  required
                />

                <small>
                  Used in the product page URL. Lowercase letters and hyphens.
                </small>
              </div>

              <div className="form-field">
                <label htmlFor="product-description">
                  Description
                </label>

                <textarea
                  id="product-description"
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Describe the product, quality, usage and key features..."
                  rows={5}
                />
              </div>

              <div className="form-field">
                <label htmlFor="product-packaging">
                  Packaging Details
                </label>

                <input
                  id="product-packaging"
                  name="packaging"
                  value={form.packaging}
                  onChange={handleChange}
                  placeholder="Example: 1 kg pack / 5 kg bulk pack"
                />
              </div>

            </div>
          </section>

          {/* CATEGORY AND BRAND */}

          <section className="form-section">
            <div className="form-section-heading">
              <div className="form-section-icon">
                <Package size={18} />
              </div>

              <div>
                <h2>Category & Brand</h2>
                <p>Organise the product in your catalogue.</p>
              </div>
            </div>

            <div className="form-fields two-columns">

              <div className="form-field">
                <label htmlFor="product-category">
                  Category <span>*</span>
                </label>

                <select
                  id="product-category"
                  name="categoryId"
                  value={form.categoryId}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select category</option>

                  {categories.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name}
                    </option>
                  ))}
                </select>

                {!categories.length && (
                  <small>
                    Add a category before creating a product.
                  </small>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="product-brand">Brand</label>

                <select
                  id="product-brand"
                  name="brandId"
                  value={form.brandId}
                  onChange={handleChange}
                >
                  <option value="">Select brand (optional)</option>

                  {brands.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </div>

            </div>
          </section>

          {/* PRODUCT IMAGES */}

          <section className="form-section">
            <div className="form-section-heading">
              <div className="form-section-icon">
                <ImagePlus size={18} />
              </div>

              <div>
                <h2>Product Images</h2>
                <p>Upload product photos from your computer.</p>
              </div>
            </div>

            <label
              className={`image-dropzone ${
                dragActive ? "drag-active" : ""
              }`}
              onDragOver={(e) => {
                e.preventDefault();
                setDragActive(true);
              }}
              onDragLeave={() => setDragActive(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragActive(false);
                handleImageSelect(e.dataTransfer.files);
              }}
            >
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                multiple
                onChange={(e) => {
                  handleImageSelect(e.target.files);
                  e.target.value = "";
                }}
              />

              <div className="upload-icon">
                <Upload size={25} />
              </div>

              <strong>Click to upload or drag and drop</strong>

              <span>
                JPG, PNG or WEBP · Maximum 5 MB per image
              </span>

              <small>Upload up to 8 product images</small>
            </label>

            {imageError && (
              <div className="form-alert error image-error">
                {imageError}
              </div>
            )}

            {/* EXISTING AND NEW IMAGES */}

            {(existingImages.length > 0 ||
              selectedImages.length > 0) && (
              <div className="uploaded-images-grid">

                {/* EXISTING SERVER IMAGES */}

                {existingImages.map((image) => (
                  <div
                    className="uploaded-image-card"
                    key={image.id}
                  >
                    <img
                      src={getImageUrl(getImagePath(image))}
                      alt={image.altText || form.name}
                      onError={(e) => {
                        e.currentTarget.style.opacity = "0.25";
                      }}
                    />

                    {image.isPrimary && (
                      <span className="primary-image-label">
                        <Star size={11} fill="currentColor" />
                        Primary
                      </span>
                    )}

                    <div className="uploaded-image-actions">
                      {!image.isPrimary && (
                        <button
                          type="button"
                          onClick={() => makePrimaryImage(image.id)}
                          title="Set as primary"
                        >
                          <Star size={14} />
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => removeExistingImage(image.id)}
                        title="Delete image"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                ))}

                {/* NEW SELECTED IMAGES */}

                {selectedImages.map((image, index) => (
                  <div
                    className="uploaded-image-card"
                    key={image.preview}
                  >
                    <img
                      src={image.preview}
                      alt="Selected product"
                    />

                    <span className="pending-image-label">
                      New image
                    </span>

                    <button
                      type="button"
                      className="remove-pending-image"
                      onClick={() => removeSelectedImage(index)}
                      title="Remove selected image"
                    >
                      <X size={14} />
                    </button>
                  </div>
                ))}

              </div>
            )}

            <small className="upload-count">
              {totalImages} / 8 images selected
            </small>
          </section>
        </div>

        {/* RIGHT COLUMN */}

        <aside className="product-form-sidebar">

          {/* PRODUCT SETTINGS */}

          <section className="form-section">
            <div className="form-section-heading">
              <div>
                <h2>Product Settings</h2>
                <p>Control product visibility and availability.</p>
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="product-availability">
                Availability
              </label>

              <select
                id="product-availability"
                name="availability"
                value={form.availability}
                onChange={handleChange}
              >
                <option value="AVAILABLE">Available</option>
                <option value="OUT_OF_STOCK">Out of Stock</option>
              </select>
            </div>

            <div className="form-toggle-row">
              <div>
                <strong>Featured Product</strong>
                <small>Highlight on homepage</small>
              </div>

              <label className="toggle-control">
                <input
                  type="checkbox"
                  name="isFeatured"
                  checked={form.isFeatured}
                  onChange={handleChange}
                />
                <span />
              </label>
            </div>

            <div className="form-toggle-row">
              <div>
                <strong>Active Status</strong>
                <small>Visible in public catalogue</small>
              </div>

              <label className="toggle-control">
                <input
                  type="checkbox"
                  name="isActive"
                  checked={form.isActive}
                  onChange={handleChange}
                />
                <span />
              </label>
            </div>
          </section>

          {/* PRODUCT PREVIEW */}

          <section className="form-section product-preview-card">
            <span className="preview-label">PRODUCT PREVIEW</span>

            <div className="preview-image">
              {existingImages.length > 0 ||
              selectedImages.length > 0 ? (
                <img
                  src={(() => {
                    const primary = existingImages.find(
                      (image) => image.isPrimary
                    );

                    if (primary) {
                      return getImageUrl(getImagePath(primary));
                    }

                    if (existingImages.length > 0) {
                      return getImageUrl(
                        getImagePath(existingImages[0])
                      );
                    }

                    return selectedImages[0].preview;
                  })()}
                  alt={form.name || "Product"}
                />
              ) : (
                <Package size={35} />
              )}
            </div>

            <h3>{form.name || "Product Name"}</h3>

            <p>
              {categories.find(
                (item) => item.id === form.categoryId
              )?.name || "Product Category"}
            </p>

            <div className="preview-tags">
              {form.isFeatured && (
                <span>
                  <Star size={11} fill="currentColor" />
                  Featured
                </span>
              )}

              <span
                className={
                  form.isActive
                    ? "preview-active"
                    : "preview-inactive"
                }
              >
                {form.isActive ? "Active" : "Inactive"}
              </span>
            </div>
          </section>

          {/* SAVE ACTIONS */}

          <div className="product-form-actions">
            <button
              type="submit"
              className="save-product-btn"
              disabled={loading || uploadingImages}
            >
              {loading || uploadingImages ? (
                <RefreshCw size={16} className="loading-spin" />
              ) : (
                <Save size={16} />
              )}

              {uploadingImages
                ? "Uploading Images..."
                : loading
                ? "Saving..."
                : isEdit
                ? "Update Product"
                : "Save Product"}
            </button>

            <Link
              to="/admin/products"
              className="cancel-product-btn"
            >
              Cancel
            </Link>
          </div>
        </aside>
      </form>
    </div>
  );
}
