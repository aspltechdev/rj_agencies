
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  Monitor,
  Smartphone,
  Image as ImageIcon,
  RefreshCw,
  Eye,
} from "lucide-react";
import api from "../../../services/api";
import "./BannerList.css";

const API_BASE = (import.meta.env.VITE_API_URL || "").replace(/\/api\/?$/, "");

const getImageUrl = (image) => {
  if (!image) return "";
  if (image.startsWith("http")) return image;
  return `${API_BASE}${image}`;
};

const BannerList = () => {
  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState("");

  const fetchBanners = async () => {
    try {
      setLoading(true);
      setError("");

      const params = {};

      if (search.trim()) params.search = search.trim();
      if (status !== "all") params.status = status;

      const response = await api.get("/banners", { params });

      setBanners(response.data.data || []);
    } catch (err) {
      console.error("Fetch banners error:", err);
      setError(err.response?.data?.message || "Unable to load banners.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBanners();
  }, [search, status]);

  const handleDelete = async (banner) => {
    const confirmed = window.confirm(
      `Permanently delete "${banner.title}"?\n\nThis will also delete its uploaded desktop and mobile images.`
    );

    if (!confirmed) return;

    try {
      setDeletingId(banner.id);

      await api.delete(`/banners/${banner.id}`);

      setBanners((current) =>
        current.filter((item) => item.id !== banner.id)
      );

      window.alert("Banner permanently deleted.");
    } catch (err) {
      console.error("Delete banner error:", err);
      window.alert(
        err.response?.data?.message || "Failed to delete banner."
      );
    } finally {
      setDeletingId(null);
    }
  };

  const formatDate = (date) => {
    if (!date) return "Not scheduled";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="banner-page">
      <div className="banner-page-header">
        <div>
          <span className="banner-eyebrow">WEBSITE CONTENT</span>
          <h1>Banner Management</h1>
          <p>Manage your website's promotional banners and campaigns.</p>
        </div>

        <Link to="/admin/banners/new" className="banner-add-button">
          <Plus size={18} />
          Add New Banner
        </Link>
      </div>

      <div className="banner-stats">
        <div className="banner-stat-card">
          <span>Total Banners</span>
          <strong>{banners.length}</strong>
        </div>

        <div className="banner-stat-card">
          <span>Active</span>
          <strong>
            {banners.filter((banner) => banner.isActive).length}
          </strong>
        </div>

        <div className="banner-stat-card">
          <span>Inactive</span>
          <strong>
            {banners.filter((banner) => !banner.isActive).length}
          </strong>
        </div>
      </div>

      <div className="banner-toolbar">
        <div className="banner-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search banners..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <select
          value={status}
          onChange={(event) => setStatus(event.target.value)}
          className="banner-status-filter"
        >
          <option value="all">All Banners</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>

        <button
          className="banner-refresh-button"
          onClick={fetchBanners}
          title="Refresh"
        >
          <RefreshCw size={17} />
        </button>
      </div>

      {error && (
        <div className="banner-error">
          {error}
          <button onClick={fetchBanners}>Retry</button>
        </div>
      )}

      {loading ? (
        <div className="banner-loading">
          <RefreshCw className="banner-spinner" size={24} />
          <p>Loading banners...</p>
        </div>
      ) : banners.length === 0 ? (
        <div className="banner-empty">
          <ImageIcon size={42} />
          <h3>No banners found</h3>
          <p>Create your first promotional banner to get started.</p>
          <Link to="/admin/banners/new" className="banner-add-button">
            <Plus size={17} />
            Create Banner
          </Link>
        </div>
      ) : (
        <div className="banner-table-wrapper">
          <table className="banner-table">
            <thead>
              <tr>
                <th>Banner</th>
                <th>Images</th>
                <th>Schedule</th>
                <th>Order</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {banners.map((banner) => (
                <tr key={banner.id}>
                  <td>
                    <div className="banner-title-cell">
                      <strong>{banner.title}</strong>
                      <span>{banner.subtitle || "No subtitle"}</span>
                    </div>
                  </td>

                  <td>
                    <div className="banner-image-previews">
                      <div title="Desktop image">
                        {banner.desktopImage ? (
                          <img
                            src={getImageUrl(banner.desktopImage)}
                            alt={`${banner.title} desktop`}
                          />
                        ) : (
                          <Monitor size={19} />
                        )}
                      </div>

                      <div title="Mobile image">
                        {banner.mobileImage ? (
                          <img
                            src={getImageUrl(banner.mobileImage)}
                            alt={`${banner.title} mobile`}
                          />
                        ) : (
                          <Smartphone size={19} />
                        )}
                      </div>
                    </div>
                  </td>

                  <td>
                    <div className="banner-schedule">
                      <span>{formatDate(banner.startDate)}</span>
                      <small>to {formatDate(banner.endDate)}</small>
                    </div>
                  </td>

                  <td>
                    <span className="banner-order">
                      {banner.displayOrder}
                    </span>
                  </td>

                  <td>
                    <span
                      className={`banner-status ${
                        banner.isActive ? "active" : "inactive"
                      }`}
                    >
                      {banner.isActive ? "Active" : "Inactive"}
                    </span>
                  </td>

                  <td>
                    <div className="banner-actions">
                      <Link
                        to={`/admin/banners/${banner.id}/edit`}
                        className="banner-action edit"
                        title="Edit banner"
                      >
                        <Pencil size={16} />
                      </Link>

                      <button
                        className="banner-action delete"
                        title="Delete banner"
                        disabled={deletingId === banner.id}
                        onClick={() => handleDelete(banner)}
                      >
                        {deletingId === banner.id ? (
                          <RefreshCw size={16} className="banner-spinner" />
                        ) : (
                          <Trash2 size={16} />
                        )}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="banner-list-footer">
        <span>{banners.length} banner(s) displayed</span>
      </div>
    </div>
  );
};

export default BannerList;
