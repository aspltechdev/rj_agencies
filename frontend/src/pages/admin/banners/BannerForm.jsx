
import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Save,
  Monitor,
  Smartphone,
  Upload,
  X,
  Image as ImageIcon,
  Eye,
  CalendarDays,
  Link as LinkIcon,
  LoaderCircle,
} from "lucide-react";
import api from "../../../services/api";
import "./BannerForm.css";

const API_BASE = (import.meta.env.VITE_API_URL || "").replace(/\/api\/?$/, "");

const getImageUrl = (image) => {
  if (!image) return "";
  if (image.startsWith("http")) return image;
  return `${API_BASE}${image}`;
};

const initialForm = {
  title: "",
  subtitle: "",
  description: "",
  buttonText: "",
  buttonLink: "",
  displayOrder: 0,
  isActive: true,
  startDate: "",
  endDate: "",
};

const toDateTimeLocal = (date) => {
  if (!date) return "";

  const value = new Date(date);
  if (Number.isNaN(value.getTime())) return "";

  const offset = value.getTimezoneOffset() * 60000;
  return new Date(value.getTime() - offset).toISOString().slice(0, 16);
};

const BannerForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const isEdit = Boolean(id);

  const desktopInputRef = useRef(null);
  const mobileInputRef = useRef(null);

  const [form, setForm] = useState(initialForm);

  const [desktopFile, setDesktopFile] = useState(null);
  const [mobileFile, setMobileFile] = useState(null);

  const [desktopPreview, setDesktopPreview] = useState("");
  const [mobilePreview, setMobilePreview] = useState("");

  const [existingDesktop, setExistingDesktop] = useState("");
  const [existingMobile, setExistingMobile] = useState("");

  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;

    const fetchBanner = async () => {
      if (!isEdit) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);

        const response = await api.get(`/banners/id/${id}`);
        const banner = response.data.data;

        if (!mounted) return;

        setForm({
          title: banner.title || "",
          subtitle: banner.subtitle || "",
          description: banner.description || "",
          buttonText: banner.buttonText || "",
          buttonLink: banner.buttonLink || "",
          displayOrder: banner.displayOrder ?? 0,
          isActive: banner.isActive ?? true,
          startDate: toDateTimeLocal(banner.startDate),
          endDate: toDateTimeLocal(banner.endDate),
        });

        setExistingDesktop(banner.desktopImage || "");
        setExistingMobile(banner.mobileImage || "");
      } catch (err) {
        console.error("Fetch banner error:", err);
        if (mounted) {
          setError(
            err.response?.data?.message || "Unable to load banner."
          );
        }
      } finally {
        if (mounted) setLoading(false);
      }
    };

    fetchBanner();

    return () => {
      mounted = false;
    };
  }, [id, isEdit]);

  useEffect(() => {
    return () => {
      if (desktopPreview.startsWith("blob:")) {
        URL.revokeObjectURL(desktopPreview);
      }

      if (mobilePreview.startsWith("blob:")) {
        URL.revokeObjectURL(mobilePreview);
      }
    };
  }, [desktopPreview, mobilePreview]);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleImageChange = (event, type) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image size must be less than 5 MB.");
      event.target.value = "";
      return;
    }

    setError("");

    const preview = URL.createObjectURL(file);

    if (type === "desktop") {
      setDesktopFile(file);
      setDesktopPreview(preview);
    } else {
      setMobileFile(file);
      setMobilePreview(preview);
    }
  };

  const removeSelectedImage = (type) => {
    if (type === "desktop") {
      setDesktopFile(null);
      setDesktopPreview("");
      if (desktopInputRef.current) desktopInputRef.current.value = "";
    } else {
      setMobileFile(null);
      setMobilePreview("");
      if (mobileInputRef.current) mobileInputRef.current.value = "";
    }
  };

  const removeExistingImage = async (type) => {
    const confirmed = window.confirm(
      `Are you sure you want to remove the ${type} banner image?`
    );

    if (!confirmed) return;

    try {
      await api.delete(`/banners/${id}/images/${type}`);

      if (type === "desktop") setExistingDesktop("");
      else setExistingMobile("");
    } catch (err) {
      window.alert(
        err.response?.data?.message || "Unable to remove image."
      );
    }
  };

  const validateForm = () => {
    if (!form.title.trim()) {
      setError("Banner title is required.");
      return false;
    }

    if (
      form.startDate &&
      form.endDate &&
      new Date(form.endDate) < new Date(form.startDate)
    ) {
      setError("End date must be after start date.");
      return false;
    }

    return true;
  };

  const uploadImages = async (bannerId) => {
    if (!desktopFile && !mobileFile) return;

    const formData = new FormData();

    if (desktopFile) {
      formData.append("desktopImage", desktopFile);
    }

    if (mobileFile) {
      formData.append("mobileImage", mobileFile);
    }

    await api.post(`/banners/${bannerId}/images`, formData);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (!validateForm()) return;

    try {
      setSaving(true);

      const payload = {
        ...form,
        title: form.title.trim(),
        subtitle: form.subtitle.trim(),
        description: form.description.trim(),
        buttonText: form.buttonText.trim(),
        buttonLink: form.buttonLink.trim(),
        displayOrder: Number(form.displayOrder) || 0,
        startDate: form.startDate
          ? new Date(form.startDate).toISOString()
          : null,
        endDate: form.endDate
          ? new Date(form.endDate).toISOString()
          : null,
      };

      let bannerId = id;

      if (isEdit) {
        await api.put(`/banners/${id}`, payload);
      } else {
        const response = await api.post("/banners", payload);
        bannerId = response.data.data.id;
      }

      if (desktopFile || mobileFile) {
        setUploading(true);
        await uploadImages(bannerId);
      }

      window.alert(
        isEdit
          ? "Banner updated successfully."
          : "Banner created successfully."
      );

      navigate("/admin/banners");
    } catch (err) {
      console.error("Save banner error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to save banner. Please try again."
      );
    } finally {
      setSaving(false);
      setUploading(false);
    }
  };

  if (loading) {
    return (
      <div className="banner-form-loading">
        <LoaderCircle className="banner-form-spinner" size={28} />
        <p>Loading banner...</p>
      </div>
    );
  }

  const desktopImage =
    desktopPreview || getImageUrl(existingDesktop);

  const mobileImage =
    mobilePreview || getImageUrl(existingMobile);

  return (
    <div className="banner-form-page">
      <div className="banner-form-header">
        <div>
          <Link to="/admin/banners" className="banner-back-link">
            <ArrowLeft size={17} />
            Back to banners
          </Link>

          <span className="banner-form-eyebrow">
            WEBSITE CONTENT MANAGEMENT
          </span>

          <h1>{isEdit ? "Edit Banner" : "Create New Banner"}</h1>

          <p>
            Design and configure your website's promotional banner.
          </p>
        </div>

        <div className="banner-form-header-actions">
          <Link to="/admin/banners" className="banner-cancel-button">
            Cancel
          </Link>

          <button
            type="submit"
            form="banner-form"
            className="banner-save-button"
            disabled={saving}
          >
            {saving || uploading ? (
              <LoaderCircle
                size={17}
                className="banner-form-spinner"
              />
            ) : (
              <Save size={17} />
            )}
            {uploading
              ? "Uploading..."
              : saving
                ? "Saving..."
                : "Save Banner"}
          </button>
        </div>
      </div>

      {error && (
        <div className="banner-form-error">
          {error}
        </div>
      )}

      <form
        id="banner-form"
        className="banner-form-layout"
        onSubmit={handleSubmit}
      >
        <div className="banner-form-main">
          <section className="banner-form-card">
            <div className="banner-section-heading">
              <div className="banner-section-icon">
                <ImageIcon size={19} />
              </div>
              <div>
                <h2>Banner Content</h2>
                <p>Enter the main content displayed on your banner.</p>
              </div>
            </div>

            <div className="banner-field">
              <label htmlFor="title">
                Banner Title <span>*</span>
              </label>
              <input
                id="title"
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="Example: Quality Bakery Ingredients"
                required
              />
            </div>

            <div className="banner-field">
              <label htmlFor="subtitle">Subtitle</label>
              <input
                id="subtitle"
                name="subtitle"
                value={form.subtitle}
                onChange={handleChange}
                placeholder="A short supporting headline"
              />
            </div>

            <div className="banner-field">
              <label htmlFor="description">Description</label>
              <textarea
                id="description"
                name="description"
                value={form.description}
                onChange={handleChange}
                rows={4}
                placeholder="Write a short banner description..."
              />
            </div>
          </section>

          <section className="banner-form-card">
            <div className="banner-section-heading">
              <div className="banner-section-icon">
                <Monitor size={19} />
              </div>
              <div>
                <h2>Banner Images</h2>
                <p>
                  Upload separate images for desktop and mobile devices.
                </p>
              </div>
            </div>

            <div className="banner-upload-grid">
              <div className="banner-upload-item">
                <div className="banner-upload-label">
                  <Monitor size={17} />
                  <strong>Desktop Image</strong>
                </div>

                <div className="banner-upload-preview desktop">
                  {desktopImage ? (
                    <>
                      <img src={desktopImage} alt="Desktop banner preview" />
                      <button
                        type="button"
                        className="banner-image-remove"
                        onClick={() =>
                          desktopPreview
                            ? removeSelectedImage("desktop")
                            : removeExistingImage("desktop")
                        }
                        title="Remove desktop image"
                      >
                        <X size={17} />
                      </button>
                    </>
                  ) : (
                    <div className="banner-upload-placeholder">
                      <Monitor size={28} />
                      <span>Desktop preview</span>
                    </div>
                  )}
                </div>

                <input
                  ref={desktopInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/svg+xml"
                  hidden
                  onChange={(event) =>
                    handleImageChange(event, "desktop")
                  }
                />

                <button
                  type="button"
                  className="banner-upload-button"
                  onClick={() => desktopInputRef.current?.click()}
                >
                  <Upload size={16} />
                  {desktopImage ? "Change Image" : "Upload Desktop Image"}
                </button>

                <small>Recommended: 1920 × 700 px · Max 5 MB</small>
              </div>

              <div className="banner-upload-item">
                <div className="banner-upload-label">
                  <Smartphone size={17} />
                  <strong>Mobile Image</strong>
                </div>

                <div className="banner-upload-preview mobile">
                  {mobileImage ? (
                    <>
                      <img src={mobileImage} alt="Mobile banner preview" />
                      <button
                        type="button"
                        className="banner-image-remove"
                        onClick={() =>
                          mobilePreview
                            ? removeSelectedImage("mobile")
                            : removeExistingImage("mobile")
                        }
                        title="Remove mobile image"
                      >
                        <X size={17} />
                      </button>
                    </>
                  ) : (
                    <div className="banner-upload-placeholder">
                      <Smartphone size={28} />
                      <span>Mobile preview</span>
                    </div>
                  )}
                </div>

                <input
                  ref={mobileInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/svg+xml"
                  hidden
                  onChange={(event) =>
                    handleImageChange(event, "mobile")
                  }
                />

                <button
                  type="button"
                  className="banner-upload-button"
                  onClick={() => mobileInputRef.current?.click()}
                >
                  <Upload size={16} />
                  {mobileImage ? "Change Image" : "Upload Mobile Image"}
                </button>

                <small>Recommended: 750 × 900 px · Max 5 MB</small>
              </div>
            </div>
          </section>

          <section className="banner-form-card">
            <div className="banner-section-heading">
              <div className="banner-section-icon">
                <LinkIcon size={19} />
              </div>
              <div>
                <h2>Call To Action</h2>
                <p>Configure the button displayed on your banner.</p>
              </div>
            </div>

            <div className="banner-form-row">
              <div className="banner-field">
                <label htmlFor="buttonText">Button Text</label>
                <input
                  id="buttonText"
                  name="buttonText"
                  value={form.buttonText}
                  onChange={handleChange}
                  placeholder="Explore Products"
                />
              </div>

              <div className="banner-field">
                <label htmlFor="buttonLink">Button Link</label>
                <input
                  id="buttonLink"
                  name="buttonLink"
                  value={form.buttonLink}
                  onChange={handleChange}
                  placeholder="/products"
                />
              </div>
            </div>

            {form.buttonText && (
              <div className="banner-cta-preview">
                <span>Button preview</span>
                <button type="button" tabIndex={-1}>
                  {form.buttonText}
                </button>
              </div>
            )}
          </section>
        </div>

        <aside className="banner-form-sidebar">
          <section className="banner-form-card">
            <div className="banner-section-heading">
              <div className="banner-section-icon">
                <Eye size={19} />
              </div>
              <div>
                <h2>Publishing</h2>
                <p>Control banner visibility.</p>
              </div>
            </div>

            <label className="banner-toggle-row">
              <span>
                <strong>Active Status</strong>
                <small>
                  Make this banner available on the website.
                </small>
              </span>

              <input
                type="checkbox"
                name="isActive"
                checked={form.isActive}
                onChange={handleChange}
              />

              <span className="banner-toggle-ui" />
            </label>
          </section>

          <section className="banner-form-card">
            <div className="banner-section-heading">
              <div className="banner-section-icon">
                <CalendarDays size={19} />
              </div>
              <div>
                <h2>Schedule</h2>
                <p>Set campaign display dates.</p>
              </div>
            </div>

            <div className="banner-field">
              <label htmlFor="startDate">Start Date</label>
              <input
                id="startDate"
                type="datetime-local"
                name="startDate"
                value={form.startDate}
                onChange={handleChange}
              />
            </div>

            <div className="banner-field">
              <label htmlFor="endDate">End Date</label>
              <input
                id="endDate"
                type="datetime-local"
                name="endDate"
                value={form.endDate}
                onChange={handleChange}
              />
            </div>
          </section>

          <section className="banner-form-card">
            <div className="banner-section-heading">
              <div className="banner-section-icon">
                <ImageIcon size={19} />
              </div>
              <div>
                <h2>Display Order</h2>
                <p>Lower numbers appear first.</p>
              </div>
            </div>

            <div className="banner-field">
              <label htmlFor="displayOrder">Sort Position</label>
              <input
                id="displayOrder"
                type="number"
                name="displayOrder"
                min="0"
                value={form.displayOrder}
                onChange={handleChange}
              />
            </div>
          </section>

          <div className="banner-form-tip">
            <strong>Design tip</strong>
            <p>
              Use high-quality images with clear text hierarchy.
              Keep important content within the central safe area
              so it remains visible on different screen sizes.
            </p>
          </div>
        </aside>
      </form>
    </div>
  );
};

export default BannerForm;
