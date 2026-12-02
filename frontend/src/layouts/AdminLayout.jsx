
import { Outlet } from "react-router-dom";
import { Bell, UserRound } from "lucide-react";
import AdminSidebar from "../components/admin/AdminSidebar";
import "./AdminLayout.css";

export default function AdminLayout() {
  const admin = JSON.parse(localStorage.getItem("adminUser") || "{}");

  return (
    <div className="admin-shell">
      <AdminSidebar />

      <div className="admin-workspace">
        <header className="admin-topbar">
          <div>
            <span className="topbar-label">RAJALAKSHMI AGENCY</span>
            <strong>Management Portal</strong>
          </div>

          <div className="admin-profile">
            <button type="button" aria-label="Notifications">
              <Bell size={19} />
            </button>
            <div className="profile-avatar"><UserRound size={18} /></div>
            <div className="profile-info">
              <strong>{admin.name || "Administrator"}</strong>
              <span>Administrator</span>
            </div>
          </div>
        </header>

        <main className="admin-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
