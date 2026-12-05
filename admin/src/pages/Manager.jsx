import { useState } from "react";
import "./Manager.css";

const initialManagers = [
  { id: 1, name: "Amit Sharma", phone: "98765 43210", role: "Collection Manager", area: "North Zone", status: "Active" },
  { id: 2, name: "Neha Patel", phone: "98765 12340", role: "Sales Manager", area: "Central Zone", status: "Active" },
];

function Manager() {
  const [managers, setManagers] = useState(initialManagers);
  const [search, setSearch] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    const newManager = {
      id: Date.now(),
      name: formData.get("name").trim(),
      phone: formData.get("phone").trim(),
      role: formData.get("role"),
      area: formData.get("area").trim(),
      status: "Active",
    };

    setManagers((currentManagers) => [newManager, ...currentManagers]);
    form.reset();
  }

  const filteredManagers = managers.filter((manager) =>
    `${manager.name} ${manager.phone} ${manager.role} ${manager.area}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const activeCount = managers.filter(
    (manager) => manager.status === "Active"
  ).length;

  return (
    <main className="manager-page">
      <header className="manager-heading">
        <div>
          <p className="manager-eyebrow">TEAM MANAGEMENT</p>
          <h1>Managers</h1>
          <p>Manage farm managers, their roles, and assigned areas.</p>
        </div>
      </header>

      <section className="manager-stats">
        <article className="manager-stat-card">
          <span className="manager-stat-icon green">♙</span>
          <p>Total managers</p>
          <h2>{managers.length}</h2>
        </article>

        <article className="manager-stat-card">
          <span className="manager-stat-icon blue">✓</span>
          <p>Active managers</p>
          <h2>{activeCount}</h2>
        </article>

        <article className="manager-stat-card">
          <span className="manager-stat-icon orange">▦</span>
          <p>Assigned zones</p>
          <h2>{new Set(managers.map((manager) => manager.area)).size}</h2>
        </article>
      </section>

      <section className="manager-form-card">
        <h2>Add New Manager</h2>

        <form className="manager-form" onSubmit={handleSubmit}>
          <label>
            Manager name
            <input
              name="name"
              type="text"
              placeholder="Enter manager name"
              required
            />
          </label>

          <label>
            Phone number
            <input
              name="phone"
              type="tel"
              placeholder="e.g. 98765 43210"
              required
            />
          </label>

          <label>
            Role
            <select name="role" defaultValue="Collection Manager">
              <option>Collection Manager</option>
              <option>Sales Manager</option>
              <option>Farm Manager</option>
              <option>Delivery Manager</option>
            </select>
          </label>

          <label>
            Assigned area
            <input
              name="area"
              type="text"
              placeholder="e.g. North Zone"
              required
            />
          </label>

          <button type="submit">+ Add Manager</button>
        </form>
      </section>

      <section className="manager-list-card">
        <div className="manager-list-heading">
          <div>
            <h2>Manager Directory</h2>
            <p>{managers.length} registered managers</p>
          </div>

          <input
            className="manager-search"
            type="search"
            placeholder="Search managers..."
            aria-label="Search managers"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <div className="manager-table-wrap">
          <table className="manager-table">
            <thead>
              <tr>
                <th>MANAGER</th>
                <th>PHONE</th>
                <th>ROLE</th>
                <th>ASSIGNED AREA</th>
                <th>STATUS</th>
              </tr>
            </thead>

            <tbody>
              {filteredManagers.length > 0 ? (
                filteredManagers.map((manager) => (
                  <tr key={manager.id}>
                    <td className="manager-name">{manager.name}</td>
                    <td>{manager.phone}</td>
                    <td>{manager.role}</td>
                    <td>{manager.area}</td>
                    <td>
                      <span className="manager-status">{manager.status}</span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td className="manager-empty" colSpan="5">
                    No managers found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}

export default Manager;