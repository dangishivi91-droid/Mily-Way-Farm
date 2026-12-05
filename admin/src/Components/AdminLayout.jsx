import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import "./AdminLayout.css";

export default function AdminLayout() {
  return (
    <div className="admin-shell">
      <Sidebar />

      <div className="admin-workspace">
        <header className="admin-header">
          <strong>Farm Administration</strong>
          <div className="admin-user">
            <span className="admin-user-avatar">A</span>
            <span>Admin</span>
          </div>
        </header>

        <div className="admin-page-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
}