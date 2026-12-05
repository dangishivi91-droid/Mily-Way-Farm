import { useState } from "react";
import "./Vendor.css";

const initialVendors = [
  { id: 1, name: "Shyam Dairy Farm", phone: "98765 43210", village: "Rampur", supply: 186, status: "Active" },
  { id: 2, name: "Green Valley Farm", phone: "98765 12340", village: "Sitapur", supply: 142, status: "Active" },
  { id: 3, name: "Anand Milk Co-op", phone: "98765 56780", village: "Anandpur", supply: 215, status: "Active" },
];

function Vendor() {
  const [vendors, setVendors] = useState(initialVendors);
  const [search, setSearch] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    const newVendor = {
      id: Date.now(),
      name: formData.get("name").trim(),
      phone: formData.get("phone").trim(),
      village: formData.get("village").trim(),
      supply: Number(formData.get("supply")),
      status: "Active",
    };

    setVendors((currentVendors) => [newVendor, ...currentVendors]);
    form.reset();
  }

  const filteredVendors = vendors.filter((vendor) =>
    `${vendor.name} ${vendor.village} ${vendor.phone}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const totalSupply = vendors.reduce((total, vendor) => total + vendor.supply, 0);
  const activeVendors = vendors.filter(
    (vendor) => vendor.status === "Active"
  ).length;

  return (
    <main className="vendors-page">
      <header className="vendors-heading">
        <div>
          <p className="vendors-eyebrow">FARM OPERATIONS</p>
          <h1>Vendors</h1>
          <p>Manage dairy farmers and their daily milk supply.</p>
        </div>
      </header>

      <section className="vendors-stats">
        <article className="vendor-stat-card">
          <span className="vendor-stat-icon green">♧</span>
          <p>Total vendors</p>
          <h2>{vendors.length}</h2>
        </article>

        <article className="vendor-stat-card">
          <span className="vendor-stat-icon blue">✓</span>
          <p>Active vendors</p>
          <h2>{activeVendors}</h2>
        </article>

        <article className="vendor-stat-card">
          <span className="vendor-stat-icon orange">🥛</span>
          <p>Today's milk supply</p>
          <h2>{totalSupply.toLocaleString("en-IN")} L</h2>
        </article>
      </section>

      <section className="vendor-form-card">
        <h2>Add New Vendor</h2>

        <form className="vendor-form" onSubmit={handleSubmit}>
          <label>
            Vendor name
            <input
              name="name"
              type="text"
              placeholder="e.g. Sunrise Dairy Farm"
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
            Village / Area
            <input
              name="village"
              type="text"
              placeholder="Enter village or area"
              required
            />
          </label>

          <label>
            Daily supply (litres)
            <input
              name="supply"
              type="number"
              min="0"
              step="0.1"
              placeholder="e.g. 50"
              required
            />
          </label>

          <button type="submit">+ Add Vendor</button>
        </form>
      </section>

      <section className="vendors-list-card">
        <div className="vendors-list-heading">
          <div>
            <h2>Vendor Directory</h2>
            <p>{vendors.length} registered vendors</p>
          </div>

          <input
            className="vendor-search"
            type="search"
            placeholder="Search vendors..."
            aria-label="Search vendors"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <div className="vendors-table-wrap">
          <table className="vendors-table">
            <thead>
              <tr>
                <th>VENDOR</th>
                <th>PHONE</th>
                <th>VILLAGE / AREA</th>
                <th>DAILY SUPPLY</th>
                <th>STATUS</th>
              </tr>
            </thead>

            <tbody>
              {filteredVendors.length > 0 ? (
                filteredVendors.map((vendor) => (
                  <tr key={vendor.id}>
                    <td className="vendor-name-cell">{vendor.name}</td>
                    <td>{vendor.phone}</td>
                    <td>{vendor.village}</td>
                    <td>{vendor.supply} L</td>
                    <td>
                      <span className="vendor-status">{vendor.status}</span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td className="vendor-empty" colSpan="5">
                    No vendors found.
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

export default Vendor;