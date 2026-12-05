import { useState } from "react";
import "./Sales.css";

const dailyChart = [
  { label: "8 AM", value: 3200 },
  { label: "10 AM", value: 4800 },
  { label: "12 PM", value: 2600 },
  { label: "2 PM", value: 3900 },
  { label: "4 PM", value: 6100 },
  { label: "6 PM", value: 4200 },
];

const monthlyChart = [
  { label: "Jan", value: 42000 },
  { label: "Feb", value: 46500 },
  { label: "Mar", value: 51000 },
  { label: "Apr", value: 48000 },
  { label: "May", value: 57000 },
  { label: "Jun", value: 62500 },
  { label: "Jul", value: 59000 },
  { label: "Aug", value: 68000 },
  { label: "Sep", value: 72000 },
  { label: "Oct", value: 66000 },
  { label: "Nov", value: 78500 },
  { label: "Dec", value: 84000 },
];

const dailyProducts = [
  { name: "Fresh Farm Milk", quantity: "86 L", sales: 5160 },
  { name: "Fresh Paneer", quantity: "24 packs", sales: 4320 },
  { name: "Pure Cow Ghee", quantity: "12 jars", sales: 6600 },
  { name: "Creamy Yogurt", quantity: "18 packs", sales: 1440 },
  { name: "Farm Butter", quantity: "8 packs", sales: 960 },
];

const monthlyProducts = [
  { name: "Fresh Farm Milk", quantity: "2,480 L", sales: 148800 },
  { name: "Fresh Paneer", quantity: "620 packs", sales: 111600 },
  { name: "Pure Cow Ghee", quantity: "310 jars", sales: 170500 },
  { name: "Creamy Yogurt", quantity: "540 packs", sales: 43200 },
  { name: "Farm Butter", quantity: "280 packs", sales: 33600 },
];

function Sales() {
  const [period, setPeriod] = useState("daily");

  const isDaily = period === "daily";
  const chartData = isDaily ? dailyChart : monthlyChart;
  const productData = isDaily ? dailyProducts : monthlyProducts;
  const maxValue = Math.max(...chartData.map((item) => item.value));

  return (
    <main className="sales-page">
      <header className="sales-heading">
        <div>
          <p className="sales-eyebrow">BUSINESS OVERVIEW</p>
          <h1>Sales</h1>
          <p>Track your dairy product sales by day or month.</p>
        </div>

        <div className="sales-period-toggle" aria-label="Sales period">
          <button
            type="button"
            className={isDaily ? "selected" : ""}
            onClick={() => setPeriod("daily")}
          >
            Daily
          </button>
          <button
            type="button"
            className={!isDaily ? "selected" : ""}
            onClick={() => setPeriod("monthly")}
          >
            Monthly
          </button>
        </div>
      </header>

      <section className="sales-stats">
        <article className="sales-stat-card">
          <span className="sales-stat-icon green">₹</span>
          <p>{isDaily ? "Today's Revenue" : "This Year's Revenue"}</p>
          <h2>{isDaily ? "₹18,450" : "₹7,52,000"}</h2>
          <span className="sales-positive">↑ 8.4% from previous {isDaily ? "day" : "year"}</span>
        </article>

        <article className="sales-stat-card">
          <span className="sales-stat-icon blue">▤</span>
          <p>{isDaily ? "Orders Today" : "Orders This Year"}</p>
          <h2>{isDaily ? "48" : "1,284"}</h2>
          <span className="sales-positive">↑ 5.2% from previous period</span>
        </article>

        <article className="sales-stat-card">
          <span className="sales-stat-icon orange">◉</span>
          <p>Average Order Value</p>
          <h2>{isDaily ? "₹384" : "₹586"}</h2>
          <span className="sales-neutral">Across dairy products</span>
        </article>
      </section>

      <section className="sales-panel">
        <div className="sales-panel-heading">
          <div>
            <h2>{isDaily ? "Today's Sales" : "Monthly Sales"}</h2>
            <p>{isDaily ? "Revenue throughout the day" : "Revenue by month"}</p>
          </div>
          <strong>{isDaily ? "₹18,450" : "₹7,52,000"}</strong>
        </div>

        <div className={`sales-chart ${isDaily ? "daily-chart" : "monthly-chart"}`}>
          {chartData.map((item) => (
            <div className="sales-chart-column" key={item.label}>
              <div className="sales-bar-area">
                <div
                  className="sales-bar"
                  style={{ height: `${(item.value / maxValue) * 100}%` }}
                  title={`₹${item.value.toLocaleString("en-IN")}`}
                />
              </div>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="sales-panel sales-products-panel">
        <div className="sales-panel-heading">
          <div>
            <h2>Product Sales</h2>
            <p>{isDaily ? "Products sold today" : "Product sales this year"}</p>
          </div>
        </div>

        <div className="sales-table-wrap">
          <table className="sales-table">
            <thead>
              <tr>
                <th>PRODUCT</th>
                <th>QUANTITY SOLD</th>
                <th>REVENUE</th>
              </tr>
            </thead>
            <tbody>
              {productData.map((product) => (
                <tr key={product.name}>
                  <td className="sales-product-name">{product.name}</td>
                  <td>{product.quantity}</td>
                  <td className="sales-product-revenue">
                    ₹{product.sales.toLocaleString("en-IN")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}

export default Sales;