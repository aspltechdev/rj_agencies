
import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard, Package, Layers3, Tags,
  MessageSquare, Image, Images, Settings,
  LogOut, Snowflake, Globe
} from "lucide-react";
import { logoutAdmin } from "../../services/authService";
import "./AdminSidebar.css";

const menu = [
  { label: "Dashboard", path: "/admin/dashboard", icon: LayoutDashboard },
  { label: "Products", path: "/admin/products", icon: Package },
  { label: "Categories", path: "/admin/categories", icon: Layers3 },
  { label: "Brands", path: "/admin/brands", icon: Tags },
  { label: "Enquiries", path: "/admin/enquiries", icon: MessageSquare },
  { label: "Banners", path: "/admin/banners", icon: Image },
  { label: "Gallery", path: "/admin/gallery", icon: Images },
  { label: "Settings", path: "/admin/settings", icon: Settings },
];

export default function AdminSidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutAdmin();
    navigate("/admin/login", { replace: true });
  };

  return (
    <aside className="admin-sidebar">
      <div className="admin-brand">
        <div className="admin-brand-icon"><Snowflake /></div>
        <div>
          <strong>RAJALAKSHMI</strong>
          <span>ADMIN PANEL</span>
        </div>
      </div>

      <div className="sidebar-label">WORKSPACE</div>

      <nav className="admin-menu">
        {menu.map(({ label, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) => isActive ? "admin-nav-link active" : "admin-nav-link"}
          >
            <Icon size={18} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <a href="/" target="_blank" rel="noreferrer" className="view-website">
          <Globe size={17} /> View Website
        </a>
        <button onClick={handleLogout} className="sidebar-logout">
          <LogOut size={17} /> Sign out
        </button>
      </div>
    </aside>
  );
}
 