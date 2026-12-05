import { NavLink } from "react-router-dom";
import "./Sidebar.css";

const menuItems = [
  { label: "Dashboard", path: "/admin", icon: "⌂", end: true },
  { label: "Collection", path: "/admin/collection", icon: "◉" },
  { label: "Sales", path: "/admin/sales", icon: "↗" },
  { label: "Inventory", path: "/admin/inventory", icon: "▤" },
  { label: "Finance", path: "/admin/finance", icon: "₹" },
  { label: "Vendors", path: "/admin/vendors", icon: "♧" },
  { label: "Customers", path: "/admin/customers", icon: "♙" },
  { label: "Manager", path: "/admin/manager", icon: "♧" },
  { label: "Reports", path: "/admin/reports", icon: "▥" },
  { label: "Settings", path: "/admin/settings", icon: "⚙" },
];

export default function Sidebar() {
  return (
    <aside className="app-sidebar">
      <div className="sidebar-brand">
        <div className="sidebar-brand-mark">M</div>
        <div>
          <strong>MILKY WAY</strong>
          <span>Farm Admin</span>
        </div>
      </div>

      <p className="sidebar-section-title">MAIN MENU</p>

      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.end}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? "active" : ""}`
            }
          >
            <span className="sidebar-link-icon">{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-user">
        <div className="sidebar-user-avatar">MF</div>
        <div>
          <strong>Milky Farm</strong>
          <span>Administrator</span>
        </div>
      </div>
    </aside>
  );
}