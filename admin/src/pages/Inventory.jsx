import { useState } from "react";
import "./Inventory.css";

const initialItems = [
  { id: 1, name: "Fresh Farm Milk", category: "Milk", stock: 18, unit: "L", reorderLevel: 30, price: 60 },
  { id: 2, name: "Pure Cow Ghee", category: "Ghee", stock: 42, unit: "jars", reorderLevel: 15, price: 550 },
  { id: 3, name: "Fresh Paneer", category: "Paneer", stock: 12, unit: "kg", reorderLevel: 20, price: 720 },
  { id: 4, name: "Creamy Yogurt", category: "Yogurt", stock: 34, unit: "tubs", reorderLevel: 15, price: 80 },
  { id: 5, name: "Farm Butter", category: "Butter", stock: 6, unit: "kg", reorderLevel: 10, price: 600 },
  { id: 6, name: "Fresh Cream", category: "Cream", stock: 25, unit: "packs", reorderLevel: 12, price: 100 },
];

function Inventory() {
  const [items] = useState(initialItems);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const lowStockCount = items.filter(
    (item) => item.stock <= item.reorderLevel
  ).length;

  const inventoryValue = items.reduce(
    (total, item) => total + item.stock * item.price,
    0
  );

  const visibleItems = items.filter((item) => {
    const matchesSearch = `${item.name} ${item.category}`
      .toLowerCase()
      .includes(search.toLowerCase());

    const isLowStock = item.stock <= item.reorderLevel;
    const matchesFilter = filter === "all" || isLowStock;

    return matchesSearch && matchesFilter;
  });

  return (
    <main className="inventory-page">
      <header className="inventory-heading">
        <div>
          <p className="inventory-eyebrow">FARM OPERATIONS</p>
          <h1>Inventory</h1>
          <p>Track dairy products, stock levels, and items that need restocking.</p>
        </div>
      </header>

      <section className="inventory-stats">
        <article className="inventory-stat-card">
          <span className="inventory-stat-icon green">▤</span>
          <p>Products tracked</p>
          <h2>{items.length}</h2>
        </article>

        <article className="inventory-stat-card">
          <span className="inventory-stat-icon orange">!</span>
          <p>Low stock items</p>
          <h2>{lowStockCount}</h2>
        </article>

        <article className="inventory-stat-card">
          <span className="inventory-stat-icon blue">₹</span>
          <p>Estimated stock value</p>
          <h2>₹{inventoryValue.toLocaleString("en-IN")}</h2>
        </article>
      </section>

      <section className="inventory-table-card">
        <div className="inventory-toolbar">
          <div>
            <h2>Product Stock</h2>
            <p>Current stock levels for your dairy products</p>
          </div>

          <label className="inventory-search">
            <span aria-hidden="true">⌕</span>
            <input
              type="search"
              placeholder="Search products..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              aria-label="Search inventory products"
            />
          </label>
        </div>

        <div className="inventory-filters">
          <button
            type="button"
            className={filter === "all" ? "selected" : ""}
            onClick={() => setFilter("all")}
          >
            All products <span>{items.length}</span>
          </button>

          <button
            type="button"
            className={filter === "low" ? "selected" : ""}
            onClick={() => setFilter("low")}
          >
            Low stock <span>{lowStockCount}</span>
          </button>
        </div>

        <div className="inventory-table-wrap">
          <table className="inventory-table">
            <thead>
              <tr>
                <th>PRODUCT</th>
                <th>CATEGORY</th>
                <th>AVAILABLE STOCK</th>
                <th>REORDER LEVEL</th>
                <th>UNIT PRICE</th>
                <th>STATUS</th>
              </tr>
            </thead>

            <tbody>
              {visibleItems.length > 0 ? (
                visibleItems.map((item) => {
                  const isLowStock = item.stock <= item.reorderLevel;

                  return (
                    <tr key={item.id}>
                      <td className="inventory-product-name">{item.name}</td>
                      <td>{item.category}</td>
                      <td>
                        <strong>{item.stock} {item.unit}</strong>
                      </td>
                      <td>{item.reorderLevel} {item.unit}</td>
                      <td>₹{item.price.toLocaleString("en-IN")}</td>
                      <td>
                        <span className={`inventory-status ${isLowStock ? "low" : "available"}`}>
                          <i />
                          {isLowStock ? "Low stock" : "In stock"}
                        </span>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td className="inventory-empty" colSpan="6">
                    No matching products found.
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

export default Inventory;