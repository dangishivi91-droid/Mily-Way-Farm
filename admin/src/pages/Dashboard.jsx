import { NavLink, useLocation } from "react-router-dom";
import "./Dashboard.css";
import Sales from "./Sales";
import Collection from "./Collection";
// import { NavLink, useLocation } from "react-router-dom";
// import Sales from "./Sales";

const menuItems = [
  { label: "Dashboard", path: "/admin", icon: "⌂" },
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

const stats = [
  { title: "Today's Collection", value: "1,248 L", note: "+8.2% this week", icon: "🥛", color: "green" },
  { title: "Today's Sales", value: "₹48,650", note: "+12.5% this week", icon: "↗", color: "blue" },
  { title: "Active Customers", value: "286", note: "+4.3% this month", icon: "♙", color: "purple" },
  { title: "Pending Payments", value: "₹12,400", note: "Needs attention", icon: "₹", color: "orange" },
];

const weeklyCollection = [
  { day: "Mon", amount: 62 },
  { day: "Tue", amount: 78 },
  { day: "Wed", amount: 68 },
  { day: "Thu", amount: 88 },
  { day: "Fri", amount: 72 },
  { day: "Sat", amount: 96 },
  { day: "Sun", amount: 82 },
];

const recentActivity = [
  { name: "Shyam Dairy Farm", detail: "Milk collection", amount: "186 L", status: "Verified" },
  { name: "Green Valley Farm", detail: "Milk collection", amount: "142 L", status: "Verified" },
  { name: "Anand Milk Co-op", detail: "Milk collection", amount: "215 L", status: "Verified" },
  { name: "Sunrise Farms", detail: "Milk collection", amount: "98 L", status: "Pending" },
];

export default function Dashboard() {
  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <div className="brand-mark">M</div>
          <div>
            <strong>MILKY WAY</strong>
            <span>Farm Admin</span>
          </div>
        </div>

        <p className="sidebar-label">MAIN MENU</p>

        <nav className="admin-menu">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/admin"}
              className={({ isActive }) =>
                `admin-menu-link ${isActive ? "active" : ""}`
              }
            >
              <span className="menu-icon">{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="farm-avatar">MF</div>
          <div>
            <strong>Milky Farm</strong>
            <span>Administrator</span>
          </div>
        </div>
      </aside>

      <main className="admin-main">
        <header className="admin-topbar">
          <div className="breadcrumb">Workspace <span>/</span> Dashboard</div>

          <div className="profile">
            <div className="profile-avatar">A</div>
            <div>
              <strong>Admin</strong>
              <span>Farm Owner</span>
            </div>
          </div>
        </header>

        <div className="dashboard-content">
          <section className="welcome-section">
            <div>
              <p className="eyebrow">FARM OVERVIEW</p>
              <h1>Good morning, Admin 👋</h1>
              <p>Here’s what’s happening with your dairy farm today.</p>
            </div>
            <button className="today-button" type="button">▦ &nbsp; Today</button>
          </section>

          <section className="stats-grid">
            {stats.map((stat) => (
              <article className="stat-card" key={stat.title}>
                <div className={`stat-icon ${stat.color}`}>{stat.icon}</div>
                <p>{stat.title}</p>
                <h2>{stat.value}</h2>
                <span className={`stat-note ${stat.color}`}>{stat.note}</span>
              </article>
            ))}
          </section>

          <section className="dashboard-panels">
            <article className="dashboard-panel">
              <div className="panel-heading">
                <div>
                  <h2>Milk Collection</h2>
                  <p>Your collection overview for this week</p>
                </div>
                <span className="growth-label">↑ 6.8%</span>
              </div>

              <div className="collection-total">
                8,426 <span>litres this week</span>
              </div>

              <div className="chart">
                {weeklyCollection.map((item) => (
                  <div className="chart-column" key={item.day}>
                    <div className="chart-bar-bg">
                      <div
                        className="chart-bar"
                        style={{ height: `${item.amount}%` }}
                      />
                    </div>
                    <span>{item.day}</span>
                  </div>
                ))}
              </div>
            </article>

            <article className="dashboard-panel stock-panel">
              <div className="panel-heading">
                <div>
                  <h2>Inventory Overview</h2>
                  <p>Stock needing attention</p>
                </div>
                <span className="alert-badge">2 alerts</span>
              </div>

              <div className="stock-row">
                <span className="stock-emoji">🥛</span>
                <div className="stock-description">
                  <strong>Fresh Milk</strong>
                  <span>Current stock</span>
                </div>
                <div className="stock-amount">
                  <strong>18 L</strong>
                  <span>Low stock</span>
                </div>
              </div>

              <div className="stock-row">
                <span className="stock-emoji butter">🧈</span>
                <div className="stock-description">
                  <strong>Farm Butter</strong>
                  <span>Current stock</span>
                </div>
                <div className="stock-amount">
                  <strong>6 kg</strong>
                  <span>Low stock</span>
                </div>
              </div>
            </article>
          </section>

          <section className="dashboard-panel activity-panel">
            <div className="panel-heading">
              <div>
                <h2>Recent Activity</h2>
                <p>Latest updates from your farm</p>
              </div>
              <button className="view-button" type="button">View all →</button>
            </div>

            <div className="activity-table-wrap">
              <table className="activity-table">
                <thead>
                  <tr>
                    <th>VENDOR</th>
                    <th>ACTIVITY</th>
                    <th>QUANTITY</th>
                    <th>STATUS</th>
                  </tr>
                </thead>
                <tbody>
                  {recentActivity.map((activity) => (
                    <tr key={activity.name}>
                      <td className="activity-name">{activity.name}</td>
                      <td>{activity.detail}</td>
                      <td>{activity.amount}</td>
                      <td>
                        <span className={`activity-status ${activity.status.toLowerCase()}`}>
                          {activity.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}