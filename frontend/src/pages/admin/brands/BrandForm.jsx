
import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Building2,
  ImagePlus,
  X,
  Upload,
  Save,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import api from "../../../services/api";
import "./BrandForm.css";

const API_ORIGIN = (
  import.meta.env.VITE_API_URL || "http://localhost:5177/api"
).replace(/\/api\/?$/, "");

const initialForm = {
  name: "",
  slug: "",
  description: "",
  isActive: true,
};

const getImageUrl = (image) => {
  if (!image) return "";

  if (image.startsWith("http://") || image.startsWith("https://")) {
    return image;
  }

  return `${API_ORIGIN}/${image.replace(/^\/+/, "")}`;
};

const createSlug = (value) => {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
};

export default function BrandForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const fileInputRef = useRef(null);
  const previewRef = useRef("");

  const [form, setForm] = useState(initialForm);
  const [existingLogo, setExistingLogo] = useState("");
  const [selectedLogo, setSelectedLogo] = useState(null);
  const [removeExistingLogo, setRemoveExistingLogo] = useState(false);

  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Cleanup temporary image preview
  useEffect(() => {
    return () => {
      if (previewRef.current) {
        URL.revokeObjectURL(previewRef.current);
      }
    };
  }, []);

  // Load brand for editing
  useEffect(() => {
    if (!isEdit) return;

    const fetchBrand = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get(`/brands/id/${id}`);
        const brand = response.data.data;

        if (!brand) {
          throw new Error("Brand details not found.");
        }

        setForm({
          name: brand.name || "",
          slug: brand.slug || "",
          description: brand.description || "",
          isActive: brand.isActive ?? true,
        });

        setExistingLogo(
          brand.logo || brand.image || brand.logoUrl || ""
        );
      } catch (err) {
        console.error("Brand fetch error:", err);

        setError(
          err.response?.data?.message ||
            err.message ||
            "Unable to load brand details."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchBrand();
  }, [id, isEdit]);

  // Handle text input
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
      ...(name === "name" && !isEdit
        ? { slug: createSlug(value) }
        : {}),
    }));

    setError("");
    setSuccess("");
  };

  // Handle slug separately
  const handleSlugChange = (e) => {
    setForm((previous) => ({
      ...previous,
      slug: createSlug(e.target.value),
    }));
  };

  // Select logo
  const handleLogoSelect = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/svg+xml",
    ];

    if (!allowedTypes.includes(file.type)) {
      setError("Please select a JPG, PNG, WEBP or SVG image.");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Logo size should not exceed 5MB.");
      e.target.value = "";
      return;
    }

    if (previewRef.current) {
      URL.revokeObjectURL(previewRef.current);
    }

    const preview = URL.createObjectURL(file);
    previewRef.current = preview;

    setSelectedLogo({
      file,
      preview,
    });

    setRemoveExistingLogo(false);
    setError("");
  };

  // Remove selected or existing logo
  const handleRemoveLogo = () => {
    if (previewRef.current) {
      URL.revokeObjectURL(previewRef.current);
      previewRef.current = "";
    }

    setSelectedLogo(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }

    if (existingLogo) {
      setRemoveExistingLogo(true);
    }
  };

  // Upload logo
  const uploadLogo = async (brandId) => {
    if (!selectedLogo && !removeExistingLogo) return;

    if (removeExistingLogo && !selectedLogo) {
      await api.delete(`/brands/${brandId}/logo`);
      return;
    }

    const formData = new FormData();
    formData.append("logo", selectedLogo.file);

    await api.post(`/brands/${brandId}/logo`, formData);
  };

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!form.name.trim()) {
      setError("Please enter the brand name.");
      return;
    }

    if (!form.slug.trim()) {
      setError("Please enter a valid brand slug.");
      return;
    }

    const payload = {
      name: form.name.trim(),
      slug: form.slug.trim(),
      description: form.description.trim(),
      isActive: form.isActive,
    };

    try {
      setSaving(true);

      let brandId = id;

      if (isEdit) {
        await api.put(`/brands/${id}`, payload);
      } else {
        const response = await api.post("/brands", payload);
        brandId = response.data.data?.id;

        if (!brandId) {
          throw new Error(
            "Brand was saved, but the server did not return its ID."
          );
        }
      }

      // Upload or remove logo after saving brand details
      await uploadLogo(brandId);

      setSuccess(
        isEdit
          ? "Brand updated successfully."
          : "Brand created successfully."
      );

      navigate("/admin/brands", {
        replace: true,
      });
    } catch (err) {
      console.error("Brand save error:", err);

      setError(
        err.response?.data?.message ||
          err.message ||
          "Unable to save brand. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  const logoPreview = selectedLogo?.preview
    ? selectedLogo.preview
    : !removeExistingLogo && existingLogo
      ? getImageUrl(existingLogo)
      : "";

  if (loading) {
    return (
      <div className="brand-form-loading">
        <RefreshCw size={24} className="loading-spin" />
        <span>Loading brand details...</span>
      </div>
    );
  }

  return (
    <div className="brand-form-page">
      {/* HEADER */}
      <div className="brand-form-header">
        <div>
          <Link
            to="/admin/brands"
            className="brand-back-link"
          >
            <ArrowLeft size={16} />
            Back to Brands
          </Link>

          <span className="brand-form-kicker">
            CATALOGUE MANAGEMENT
          </span>

          <h1>{isEdit ? "Edit Brand" : "Add New Brand"}</h1>

          <p>
            {isEdit
              ? "Update brand information and logo."
              : "Create a new brand for your product catalogue."}
          </p>
        </div>

        <div className="brand-form-header-icon">
          <Building2 size={27} />
        </div>
      </div>

      {/* FORM */}
      <form
        className="brand-form"
        onSubmit={handleSubmit}
      >
        <div className="brand-form-layout">
          {/* LEFT: BRAND DETAILS */}
          <div className="brand-form-main">
            <section className="brand-form-card">
              <div className="brand-form-section-heading">
                <div>
                  <h2>Brand Information</h2>
                  <p>
                    Enter the basic information about this brand.
                  </p>
                </div>

                <span className="brand-required-label">
                  * Required fields
                </span>
              </div>

              {/* BRAND NAME */}
              <div className="brand-form-field">
                <label htmlFor="brand-name">
                  Brand Name <span>*</span>
                </label>

                <input
                  id="brand-name"
                  type="text"
                  name="name"
                  placeholder="e.g. Amul"
                  value={form.name}
                  onChange={handleChange}
                  maxLength={100}
                  required
                />

                <small>
                  Enter the official brand name.
                </small>
              </div>

              {/* SLUG */}
              <div className="brand-form-field">
                <label htmlFor="brand-slug">
                  Brand Slug <span>*</span>
                </label>

                <div className="brand-slug-input">
                  <span>/</span>

                  <input
                    id="brand-slug"
                    type="text"
                    name="slug"
                    placeholder="amul"
                    value={form.slug}
                    onChange={handleSlugChange}
                    required
                  />
                </div>

                <small>
                  Used in the brand URL. Keep it lowercase and use hyphens.
                </small>
              </div>

              {/* DESCRIPTION */}
              <div className="brand-form-field">
                <label htmlFor="brand-description">
                  Description
                </label>

                <textarea
                  id="brand-description"
                  name="description"
                  placeholder="Write a short description about this brand..."
                  value={form.description}
                  onChange={handleChange}
                  rows={5}
                  maxLength={1000}
                />

                <div className="brand-character-count">
                  {form.description.length}/1000 characters
                </div>
              </div>
            </section>

            {/* STATUS */}
            <section className="brand-form-card">
              <div className="brand-form-section-heading">
                <div>
                  <h2>Brand Status</h2>
                  <p>
                    Control whether this brand is active in your catalogue.
                  </p>
                </div>
              </div>

              <label className="brand-status-toggle">
                <input
                  type="checkbox"
                  checked={form.isActive}
                  onChange={(e) =>
                    setForm((previous) => ({
                      ...previous,
                      isActive: e.target.checked,
                    }))
                  }
                />

                <span className="brand-toggle-track">
                  <span />
                </span>

                <span className="brand-toggle-content">
                  <strong>
                    {form.isActive ? "Active" : "Inactive"}
                  </strong>

                  <small>
                    {form.isActive
                      ? "This brand can be displayed in the catalogue."
                      : "This brand is hidden from the active catalogue."}
                  </small>
                </span>
              </label>
            </section>
          </div>

          {/* RIGHT: LOGO */}
          <aside className="brand-form-sidebar">
            <section className="brand-form-card brand-logo-card">
              <div className="brand-form-section-heading">
                <div>
                  <h2>Brand Logo</h2>
                  <p>Upload your brand identity.</p>
                </div>
              </div>

              <div className="brand-logo-preview">
                {logoPreview ? (
                  <img
                    src={logoPreview}
                    alt="Brand logo preview"
                  />
                ) : (
                  <div className="brand-logo-placeholder">
                    <ImagePlus size={35} />
                    <strong>No logo uploaded</strong>
                    <small>Logo preview will appear here</small>
                  </div>
                )}
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp,image/svg+xml"
                onChange={handleLogoSelect}
                hidden
              />

              <button
                type="button"
                className="brand-upload-btn"
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload size={16} />
                {logoPreview ? "Change Logo" : "Upload Logo"}
              </button>

              {logoPreview && (
                <button
                  type="button"
                  className="brand-remove-logo-btn"
                  onClick={handleRemoveLogo}
                >
                  <X size={15} />
                  Remove Logo
                </button>
              )}

              <div className="brand-upload-guidelines">
                <strong>Upload guidelines</strong>
                <ul>
                  <li>JPG, PNG, WEBP or SVG</li>
                  <li>Maximum file size: 5MB</li>
                  <li>Square logo recommended</li>
                  <li>Transparent PNG preferred</li>
                </ul>
              </div>
            </section>

            {/* PREVIEW INFO */}
            <section className="brand-form-tip">
              <CheckCircle2 size={18} />

              <div>
                <strong>Brand identity</strong>
                <p>
                  Use a clear, high-quality logo to make the brand
                  recognisable across your catalogue.
                </p>
              </div>
            </section>
          </aside>
        </div>

        {/* FEEDBACK */}
        {error && (
          <div className="brand-form-error">
            <AlertCircle size={17} />
            {error}
          </div>
        )}

        {success && (
          <div className="brand-form-success">
            <CheckCircle2 size={17} />
            {success}
          </div>
        )}

        {/* FOOTER ACTIONS */}
        <div className="brand-form-footer">
          <Link
            to="/admin/brands"
            className="brand-cancel-btn"
          >
            Cancel
          </Link>

          <button
            type="submit"
            className="brand-save-btn"
            disabled={saving}
          >
            {saving ? (
              <>
                <RefreshCw
                  size={16}
                  className="loading-spin"
                />
                Saving...
              </>
            ) : (
              <>
                <Save size={16} />
                {isEdit ? "Update Brand" : "Save Brand"}
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
