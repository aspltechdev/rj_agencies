
// import { useEffect, useState } from "react";
// import { Link, useNavigate, useParams } from "react-router-dom";
// import {
//   ArrowLeft,
//   FolderOpen,
//   ImagePlus,
//   Save,
//   X,
//   RefreshCw,
//   Eye,
//   EyeOff,
//   CheckCircle2,
// } from "lucide-react";

// import api from "../../../services/api";
// import "./CategoryForm.css";

// const API_ORIGIN = (
//   import.meta.env.VITE_API_URL || "http://localhost:5177/api"
// ).replace(/\/api\/?$/, "");

// const getImageUrl = (image) => {
//   if (!image) return "";
//   if (image.startsWith("http")) return image;
//   return `${API_ORIGIN}${image.startsWith("/") ? "" : "/"}${image}`;
// };

// const createSlug = (value) =>
//   value
//     .toLowerCase()
//     .trim()
//     .replace(/[^a-z0-9]+/g, "-")
//     .replace(/^-+|-+$/g, "");

// export default function CategoryForm() {
//   const navigate = useNavigate();
//   const { id } = useParams();

//   const isEdit = Boolean(id);

//   const [form, setForm] = useState({
//     name: "",
//     slug: "",
//     description: "",
//     isActive: true,
//   });

//   const [imageFile, setImageFile] = useState(null);
//   const [existingImage, setExistingImage] = useState("");
//   const [previewUrl, setPreviewUrl] = useState("");

//   const [slugManuallyEdited, setSlugManuallyEdited] = useState(false);
//   const [loading, setLoading] = useState(isEdit);
//   const [saving, setSaving] = useState(false);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     if (!isEdit) return;

//     const loadCategory = async () => {
//       try {
//         setLoading(true);

//         // Admin list endpoint includes inactive categories.
//         const response = await api.get("/categories", {
//           params: { search: "", status: "all", page: 1, limit: 100 },
//         });

//         const category = (response.data.data || []).find(
//           (item) => item.id === id
//         );

//         if (!category) {
//           throw new Error("Category not found.");
//         }

//         setForm({
//           name: category.name || "",
//           slug: category.slug || "",
//           description: category.description || "",
//           isActive: category.isActive ?? true,
//         });

//         setExistingImage(category.image || "");
//         setSlugManuallyEdited(true);
//       } catch (err) {
//         setError(
//           err.response?.data?.message ||
//             err.message ||
//             "Unable to load category."
//         );
//       } finally {
//         setLoading(false);
//       }
//     };

//     loadCategory();
//   }, [id, isEdit]);

//   useEffect(() => {
//     if (!imageFile) {
//       setPreviewUrl("");
//       return;
//     }

//     const objectUrl = URL.createObjectURL(imageFile);
//     setPreviewUrl(objectUrl);

//     return () => URL.revokeObjectURL(objectUrl);
//   }, [imageFile]);

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     setForm((prev) => {
//       const updated = { ...prev, [name]: value };

//       if (name === "name" && !slugManuallyEdited) {
//         updated.slug = createSlug(value);
//       }

//       return updated;
//     });
//   };

//   const handleSlugChange = (e) => {
//     setSlugManuallyEdited(true);

//     setForm((prev) => ({
//       ...prev,
//       slug: createSlug(e.target.value),
//     }));
//   };

//   const handleImageChange = (e) => {
//     const file = e.target.files?.[0];
//     if (!file) return;

//     const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

//     if (!allowedTypes.includes(file.type)) {
//       setError("Only JPG, PNG and WEBP images are allowed.");
//       e.target.value = "";
//       return;
//     }

//     if (file.size > 5 * 1024 * 1024) {
//       setError("Image size must be below 5 MB.");
//       e.target.value = "";
//       return;
//     }

//     setError("");
//     setImageFile(file);
//     e.target.value = "";
//   };

//   const removeImage = () => {
//     setImageFile(null);
//     setExistingImage("");
//   };

//   const uploadImage = async (categoryId) => {
//     if (!imageFile) return;

//     const formData = new FormData();
//     formData.append("image", imageFile);

//     await api.post(`/categories/${categoryId}/image`, formData);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");

//     if (!form.name.trim()) {
//       setError("Please enter a category name.");
//       return;
//     }

//     if (!form.slug.trim()) {
//       setError("Please enter a valid category slug.");
//       return;
//     }

//     try {
//       setSaving(true);

//       const payload = {
//         name: form.name.trim(),
//         slug: form.slug.trim(),
//         description: form.description.trim(),
//         isActive: form.isActive,
//       };

//       let categoryId = id;

//       if (isEdit) {
//         await api.put(`/categories/${id}`, payload);
//       } else {
//         const response = await api.post("/categories", payload);
//         categoryId = response.data?.data?.id;
//       }

//       if (!categoryId) {
//         throw new Error(
//           "Category was saved, but the server did not return its ID."
//         );
//       }

//       if (imageFile) {
//         await uploadImage(categoryId);
//       } else if (isEdit && !existingImage) {
//         // Image removal is handled by the dedicated endpoint
//         // added in the image management step.
//       }

//       navigate("/admin/categories");
//     } catch (err) {
//       console.error("Category save error:", err);

//       setError(
//         err.response?.data?.message ||
//           err.message ||
//           "Unable to save category."
//       );
//     } finally {
//       setSaving(false);
//     }
//   };

//   if (loading) {
//     return (
//       <div className="category-form-loading">
//         <RefreshCw className="category-form-spin" size={24} />
//         <p>Loading category...</p>
//       </div>
//     );
//   }

//   return (
//     <div className="category-form-page">
//       <div className="category-form-header">
//         <div>
//           <Link
//             to="/admin/categories"
//             className="category-back-link"
//           >
//             <ArrowLeft size={16} />
//             Back to Categories
//           </Link>

//           <span className="category-form-eyebrow">
//             CATALOGUE MANAGEMENT
//           </span>

//           <h1>{isEdit ? "Edit Category" : "Create Category"}</h1>

//           <p>
//             {isEdit
//               ? "Update your category information and image."
//               : "Add a new category to your product catalogue."}
//           </p>
//         </div>
//       </div>

//       <form onSubmit={handleSubmit} className="category-form-layout">
//         <div className="category-form-main">
//           <section className="category-form-card">
//             <div className="category-form-section-title">
//               <div className="category-form-section-icon">
//                 <FolderOpen size={19} />
//               </div>

//               <div>
//                 <h2>Basic Information</h2>
//                 <p>Enter the category details.</p>
//               </div>
//             </div>

//             <div className="category-form-field">
//               <label>
//                 Category Name <span>*</span>
//               </label>

//               <input
//                 type="text"
//                 name="name"
//                 placeholder="e.g. Frozen Foods"
//                 value={form.name}
//                 onChange={handleChange}
//                 required
//               />
//             </div>

//             <div className="category-form-field">
//               <label>
//                 Category Slug <span>*</span>
//               </label>

//               <input
//                 type="text"
//                 name="slug"
//                 placeholder="frozen-foods"
//                 value={form.slug}
//                 onChange={handleSlugChange}
//                 required
//               />

//               <small>
//                 Used in category URLs. Automatically generated from the
//                 category name until manually edited.
//               </small>
//             </div>

//             <div className="category-form-field">
//               <label>Description</label>

//               <textarea
//                 name="description"
//                 rows={5}
//                 placeholder="Describe the products available in this category..."
//                 value={form.description}
//                 onChange={handleChange}
//               />
//             </div>
//           </section>

//           <section className="category-form-card">
//             <div className="category-form-section-title">
//               <div className="category-form-section-icon">
//                 <ImagePlus size={19} />
//               </div>

//               <div>
//                 <h2>Category Image</h2>
//                 <p>Upload a JPG, PNG or WEBP image. Maximum 5 MB.</p>
//               </div>
//             </div>

//             <label className="category-image-upload">
//               {previewUrl || existingImage ? (
//                 <img
//                   src={
//                     previewUrl ||
//                     getImageUrl(existingImage)
//                   }
//                   alt="Category preview"
//                 />
//               ) : (
//                 <div className="category-image-placeholder">
//                   <ImagePlus size={30} />
//                   <strong>Upload category image</strong>
//                   <span>Click to browse your computer</span>
//                 </div>
//               )}

//               <input
//                 type="file"
//                 accept="image/jpeg,image/png,image/webp"
//                 onChange={handleImageChange}
//               />
//             </label>

//             {(imageFile || existingImage) && (
//               <div className="category-image-actions">
//                 <span>
//                   <CheckCircle2 size={15} />
//                   {imageFile ? imageFile.name : "Current image"}
//                 </span>

//                 <button
//                   type="button"
//                   onClick={removeImage}
//                   title="Remove image"
//                 >
//                   <X size={16} />
//                   Remove
//                 </button>
//               </div>
//             )}
//           </section>
//         </div>

//         <aside className="category-form-sidebar">
//           <section className="category-form-card">
//             <div className="category-form-section-title">
//               <div className="category-form-section-icon">
//                 {form.isActive ? (
//                   <Eye size={19} />
//                 ) : (
//                   <EyeOff size={19} />
//                 )}
//               </div>

//               <div>
//                 <h2>Visibility</h2>
//                 <p>Control category availability.</p>
//               </div>
//             </div>

//             <label className="category-active-toggle">
//               <span>
//                 <strong>Active Category</strong>
//                 <small>
//                   {form.isActive
//                     ? "Visible in the public catalogue"
//                     : "Hidden from the public catalogue"}
//                 </small>
//               </span>

//               <input
//                 type="checkbox"
//                 checked={form.isActive}
//                 onChange={(e) =>
//                   setForm((prev) => ({
//                     ...prev,
//                     isActive: e.target.checked,
//                   }))
//                 }
//               />

//               <span className="category-toggle-track" />
//             </label>
//           </section>

//           <section className="category-form-card category-preview-card">
//             <h2>Preview</h2>

//             <div className="category-preview-image">
//               {previewUrl || existingImage ? (
//                 <img
//                   src={
//                     previewUrl ||
//                     getImageUrl(existingImage)
//                   }
//                   alt=""
//                 />
//               ) : (
//                 <ImagePlus size={28} />
//               )}
//             </div>

//             <strong>{form.name || "Category Name"}</strong>
//             <span>/{form.slug || "category-slug"}</span>

//             <p>
//               {form.description ||
//                 "Your category description will appear here."}
//             </p>
//           </section>

//           {error && (
//             <div className="category-form-error">
//               {error}
//             </div>
//           )}

//           <button
//             type="submit"
//             className="category-save-btn"
//             disabled={saving}
//           >
//             {saving ? (
//               <RefreshCw
//                 size={17}
//                 className="category-form-spin"
//               />
//             ) : (
//               <Save size={17} />
//             )}

//             {saving
//               ? "Saving..."
//               : isEdit
//                 ? "Update Category"
//                 : "Create Category"}
//           </button>

//           <Link
//             to="/admin/categories"
//             className="category-cancel-btn"
//           >
//             Cancel
//           </Link>
//         </aside>
//       </form>
//     </div>
//   );
// }


import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ImagePlus,
  Upload,
  X,
  Save,
  CheckCircle2,
  AlertCircle,
  Loader2,
  FolderOpen,
  RefreshCw,
} from "lucide-react";

import api from "../../../services/api";
import "./CategoryForm.css";

const API_ORIGIN = (
  import.meta.env.VITE_API_URL || "http://localhost:5177/api"
).replace(/\/api\/?$/, "");

const INITIAL_FORM = {
  name: "",
  slug: "",
  description: "",
  isActive: true,
};

const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

const createSlug = (value = "") =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const getErrorMessage = (error, fallback) =>
  error?.response?.data?.message ||
  error?.response?.data?.error ||
  error?.message ||
  fallback;

const CategoryForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const isEditMode = Boolean(id);

  const [form, setForm] = useState(INITIAL_FORM);

  const [imageFile, setImageFile] = useState(null);
  const [existingImage, setExistingImage] = useState("");
  const [previewUrl, setPreviewUrl] = useState("");

  const [slugManuallyEdited, setSlugManuallyEdited] = useState(false);

  const [loading, setLoading] = useState(isEditMode);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [saveStage, setSaveStage] = useState("");
  const [saveMessage, setSaveMessage] = useState("");

  // Retain the newly created category ID if image upload fails.
  const [createdCategoryId, setCreatedCategoryId] = useState(null);

  // --------------------------------------------------
  // IMAGE PREVIEW
  // --------------------------------------------------

  useEffect(() => {
    if (!imageFile) {
      setPreviewUrl("");
      return;
    }

    const objectUrl = URL.createObjectURL(imageFile);
    setPreviewUrl(objectUrl);

    return () => {
      URL.revokeObjectURL(objectUrl);
    };
  }, [imageFile]);

  // --------------------------------------------------
  // LOAD CATEGORY FOR EDIT
  // --------------------------------------------------

  useEffect(() => {
    if (!isEditMode) {
      setLoading(false);
      return;
    }

    const loadCategory = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("/categories", {
          params: {
            page: 1,
            limit: 100,
            status: "all",
          },
        });

        const categories = response.data?.data || [];

        const category = categories.find(
          (item) => item.id === id
        );

        if (!category) {
          throw new Error("Category not found.");
        }

        setForm({
          name: category.name || "",
          slug: category.slug || "",
          description: category.description || "",
          isActive: category.isActive ?? true,
        });

        setExistingImage(category.image || "");
        setSlugManuallyEdited(true);
      } catch (err) {
        setError(
          getErrorMessage(err, "Unable to load category.")
        );
      } finally {
        setLoading(false);
      }
    };

    loadCategory();
  }, [id, isEditMode]);

  // --------------------------------------------------
  // FORM INPUT HANDLERS
  // --------------------------------------------------

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    if (name === "name" && !slugManuallyEdited) {
      setForm((previous) => ({
        ...previous,
        name: value,
        slug: createSlug(value),
      }));
    }
  };

  const handleSlugChange = (e) => {
    const value = e.target.value;

    setSlugManuallyEdited(true);

    setForm((previous) => ({
      ...previous,
      slug: createSlug(value),
    }));
  };

  const handleStatusChange = (e) => {
    setForm((previous) => ({
      ...previous,
      isActive: e.target.checked,
    }));
  };

  // --------------------------------------------------
  // IMAGE SELECTION
  // --------------------------------------------------

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    // Allow selecting the same file again.
    e.target.value = "";

    if (!file) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      setError("Please select a JPG, PNG or WEBP image.");
      return;
    }

    if (file.size > MAX_IMAGE_SIZE) {
      setError("Image size must be less than 5 MB.");
      return;
    }

    setError("");
    setImageFile(file);
  };

  const removeSelectedImage = () => {
    setImageFile(null);
  };

  // --------------------------------------------------
  // IMAGE UPLOAD API
  // --------------------------------------------------

  const uploadImage = async (categoryId, file) => {
    if (!categoryId) {
      throw new Error("Category ID is missing.");
    }

    if (!file) {
      throw new Error("Please select a category image.");
    }

    const formData = new FormData();

    // Must match uploadCategoryImage.single("image")
    formData.append("image", file, file.name);

    const response = await api.post(
      `/categories/${categoryId}/image`,
      formData
    );

    return response.data;
  };

  // --------------------------------------------------
  // SAVE CATEGORY
  // --------------------------------------------------

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (saving) return;

    setError("");

    const categoryName = form.name.trim();
    const categorySlug = createSlug(form.slug);

    if (!categoryName) {
      setError("Please enter a category name.");
      return;
    }

    if (!categorySlug) {
      setError("Please enter a valid category slug.");
      return;
    }

    const payload = {
      name: categoryName,
      slug: categorySlug,
      description: form.description.trim(),
      isActive: form.isActive,
    };

    const selectedFile = imageFile;

    try {
      setSaving(true);
      setSaveStage("processing");

      let categoryId = id || createdCategoryId;

      // STEP 1: SAVE CATEGORY DETAILS
      setSaveMessage("Saving category details...");

      if (categoryId) {
        await api.put(`/categories/${categoryId}`, payload);
      } else {
        const response = await api.post(
          "/categories",
          payload
        );

        categoryId = response.data?.data?.id;

        if (!categoryId) {
          throw new Error(
            "Category was saved, but the category ID was not returned. Check your create category API response."
          );
        }

        // Store ID immediately to prevent duplicate creation
        // if the image upload fails.
        setCreatedCategoryId(categoryId);
      }

      // STEP 2: UPLOAD IMAGE IF SELECTED
      if (selectedFile) {
        setSaveMessage("Uploading category image...");

        await uploadImage(categoryId, selectedFile);

        // Clear only after successful upload.
        setImageFile(null);
        setExistingImage(
          `/uploads/categories/${selectedFile.name}`
        );
      }

      // STEP 3: SUCCESS
      setSaveStage("success");
      setSaveMessage(
        isEditMode
          ? "Category updated successfully!"
          : "Category created successfully!"
      );

      setTimeout(() => {
        navigate("/admin/categories");
      }, 1000);
    } catch (err) {
      console.error("Category save error:", err);

      setSaveStage("");
      setSaveMessage("");

      setError(
        getErrorMessage(
          err,
          "Unable to save category. Please try again."
        )
      );
    } finally {
      setSaving(false);
    }
  };

  // --------------------------------------------------
  // IMAGE URL
  // --------------------------------------------------

  const getImageUrl = (image) => {
    if (!image) return "";

    if (
      image.startsWith("http://") ||
      image.startsWith("https://")
    ) {
      return image;
    }

    return `${API_ORIGIN}${image.startsWith("/") ? "" : "/"}${image}`;
  };

  const displayedImage =
    previewUrl || getImageUrl(existingImage);

  // --------------------------------------------------
  // LOADING STATE
  // --------------------------------------------------

  if (loading) {
    return (
      <div className="category-form-page">
        <div className="category-form-loading">
          <Loader2 className="spin" size={28} />
          <p>Loading category details...</p>
        </div>
      </div>
    );
  }

  // --------------------------------------------------
  // UI
  // --------------------------------------------------

  return (
    <div className="category-form-page">

      {/* HEADER */}
      <div className="category-form-header">

        <div className="category-form-heading">

          <button
            type="button"
            className="category-back-btn"
            onClick={() => navigate("/admin/categories")}
            disabled={saving}
          >
            <ArrowLeft size={18} />
          </button>

          <div>
            <div className="category-breadcrumb">
              <span>Dashboard</span>
              <span>/</span>
              <span>Categories</span>
              <span>/</span>
              <strong>
                {isEditMode ? "Edit Category" : "New Category"}
              </strong>
            </div>

            <h1>
              {isEditMode
                ? "Edit Category"
                : "Create New Category"}
            </h1>

            <p>
              Manage your product categories and their display images.
            </p>
          </div>

        </div>

      </div>

      {/* ERROR MESSAGE */}
      {error && (
        <div className="category-form-error">
          <AlertCircle size={18} />
          <span>{error}</span>

          <button
            type="button"
            onClick={() => setError("")}
            aria-label="Close error"
          >
            <X size={16} />
          </button>
        </div>
      )}

      {/* FORM */}
      <form
        className="category-form-layout"
        onSubmit={handleSubmit}
      >

        {/* LEFT COLUMN */}
        <div className="category-form-main">

          {/* BASIC DETAILS */}
          <section className="category-form-card">

            <div className="category-card-heading">
              <div className="category-card-icon">
                <FolderOpen size={20} />
              </div>

              <div>
                <h2>Category Information</h2>
                <p>
                  Add the basic details for your category.
                </p>
              </div>
            </div>

            <div className="category-form-fields">

              {/* NAME */}
              <div className="category-field">
                <label htmlFor="category-name">
                  Category Name <span>*</span>
                </label>

                <input
                  id="category-name"
                  type="text"
                  name="name"
                  placeholder="Example: Dairy Products"
                  value={form.name}
                  onChange={handleChange}
                  required
                  maxLength={100}
                  disabled={saving}
                />

                <small>
                  Enter a clear name that customers can understand.
                </small>
              </div>

              {/* SLUG */}
              <div className="category-field">
                <label htmlFor="category-slug">
                  Category Slug <span>*</span>
                </label>

                <input
                  id="category-slug"
                  type="text"
                  name="slug"
                  placeholder="dairy-products"
                  value={form.slug}
                  onChange={handleSlugChange}
                  required
                  maxLength={120}
                  disabled={saving}
                />

                <small>
                  Used in category URLs. Example: dairy-products
                </small>
              </div>

              {/* DESCRIPTION */}
              <div className="category-field">
                <label htmlFor="category-description">
                  Description
                </label>

                <textarea
                  id="category-description"
                  name="description"
                  placeholder="Write a short description about this category..."
                  value={form.description}
                  onChange={handleChange}
                  rows={5}
                  maxLength={500}
                  disabled={saving}
                />

                <div className="category-description-footer">
                  <small>
                    Optional category description.
                  </small>

                  <small>
                    {form.description.length}/500
                  </small>
                </div>
              </div>

            </div>
          </section>

          {/* CATEGORY IMAGE */}
          <section className="category-form-card">

            <div className="category-card-heading">
              <div className="category-card-icon">
                <ImagePlus size={20} />
              </div>

              <div>
                <h2>Category Image</h2>
                <p>
                  Upload an image to represent this category.
                </p>
              </div>
            </div>

            <div className="category-image-upload-area">

              {displayedImage ? (
                <div className="category-image-preview">

                  <img
                    src={displayedImage}
                    alt="Category preview"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />

                  <div className="category-image-overlay">
                    <span>
                      {imageFile
                        ? "New image selected"
                        : "Current category image"}
                    </span>
                  </div>

                  <button
                    type="button"
                    className="category-image-remove"
                    onClick={removeSelectedImage}
                    disabled={saving}
                    aria-label="Remove selected image"
                  >
                    <X size={16} />
                  </button>

                </div>
              ) : (
                <label
                  htmlFor="category-image"
                  className="category-image-dropzone"
                >
                  <div className="category-upload-icon">
                    <Upload size={26} />
                  </div>

                  <h3>Upload Category Image</h3>

                  <p>
                    Click to browse or select an image from your device.
                  </p>

                  <span>
                    JPG, PNG or WEBP · Maximum 5 MB
                  </span>
                </label>
              )}

              <input
                id="category-image"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleImageChange}
                disabled={saving}
                hidden
              />

              {displayedImage && (
                <div className="category-image-actions">

                  <label
                    htmlFor="category-image"
                    className="category-change-image-btn"
                  >
                    <RefreshCw size={15} />
                    Change Image
                  </label>

                  {imageFile && (
                    <span className="category-image-ready">
                      <CheckCircle2 size={15} />
                      Ready to upload
                    </span>
                  )}

                </div>
              )}

              <div className="category-image-guidelines">
                <p>Recommended image guidelines</p>
                <ul>
                  <li>Use high-quality product/category images.</li>
                  <li>Prefer square images for consistent display.</li>
                  <li>Maximum file size: 5 MB.</li>
                </ul>
              </div>

            </div>
          </section>

        </div>

        {/* RIGHT COLUMN */}
        <aside className="category-form-sidebar">

          {/* STATUS */}
          <section className="category-form-card">

            <div className="category-card-heading">
              <div>
                <h2>Category Status</h2>
                <p>Control category visibility.</p>
              </div>
            </div>

            <label className="category-status-toggle">

              <div>
                <strong>
                  {form.isActive ? "Active" : "Inactive"}
                </strong>

                <small>
                  {form.isActive
                    ? "This category is visible on the website."
                    : "This category is hidden from the website."}
                </small>
              </div>

              <input
                type="checkbox"
                checked={form.isActive}
                onChange={handleStatusChange}
                disabled={saving}
              />

              <span className="category-toggle-slider" />

            </label>

          </section>

          {/* SUMMARY */}
          <section className="category-form-card">

            <div className="category-card-heading">
              <div>
                <h2>Publishing Summary</h2>
                <p>Review before saving.</p>
              </div>
            </div>

            <div className="category-summary-list">

              <div>
                <span>Category</span>
                <strong>
                  {form.name || "Not entered"}
                </strong>
              </div>

              <div>
                <span>Slug</span>
                <strong>
                  {form.slug || "Not generated"}
                </strong>
              </div>

              <div>
                <span>Image</span>
                <strong>
                  {imageFile
                    ? "New image selected"
                    : existingImage
                    ? "Image uploaded"
                    : "No image"}
                </strong>
              </div>

              <div>
                <span>Status</span>
                <strong
                  className={
                    form.isActive
                      ? "category-status-active"
                      : "category-status-inactive"
                  }
                >
                  {form.isActive ? "Active" : "Inactive"}
                </strong>
              </div>

            </div>

          </section>

          {/* ACTIONS */}
          <div className="category-form-actions">

            <button
              type="button"
              className="category-cancel-btn"
              onClick={() => navigate("/admin/categories")}
              disabled={saving}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="category-save-btn"
              disabled={saving}
            >
              {saving ? (
                <>
                  <Loader2 size={17} className="spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save size={17} />
                  {isEditMode
                    ? "Update Category"
                    : "Create Category"}
                </>
              )}
            </button>

          </div>

        </aside>

      </form>

      {/* SAVE PROCESS OVERLAY */}
      {(saveStage === "processing" ||
        saveStage === "success") && (
        <div className="category-save-overlay">

          <div className="category-save-modal">

            {saveStage === "processing" ? (
              <>
                <div className="category-processing-icon">
                  <Loader2 size={32} className="spin" />
                </div>

                <h2>Saving Your Category</h2>

                <p>{saveMessage}</p>

                <div className="category-save-progress">
                  <span />
                </div>

                <small>
                  Please don't close this page.
                </small>
              </>
            ) : (
              <>
                <div className="category-success-icon">
                  <CheckCircle2 size={36} />
                </div>

                <h2>Successfully Saved!</h2>

                <p>{saveMessage}</p>

                <small>
                  Redirecting to categories...
                </small>
              </>
            )}

          </div>

        </div>
      )}

    </div>
  );
};

export default CategoryForm;
