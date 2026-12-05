import { useState } from "react";
import "./Reports.css";

const dailyData = [
  { label: "8 AM", collection: 84, sales: 3200 },
  { label: "10 AM", collection: 126, sales: 4800 },
  { label: "12 PM", collection: 72, sales: 2600 },
  { label: "2 PM", collection: 108, sales: 3900 },
  { label: "4 PM", collection: 145, sales: 6100 },
  { label: "6 PM", collection: 106, sales: 7450 },
];

const monthlyData = [
  { label: "Jan", collection: 8200, sales: 52000 },
  { label: "Feb", collection: 7900, sales: 48500 },
  { label: "Mar", collection: 9100, sales: 61000 },
  { label: "Apr", collection: 8800, sales: 57000 },
  { label: "May", collection: 10200, sales: 68000 },
  { label: "Jun", collection: 10800, sales: 72000 },
  { label: "Jul", collection: 9900, sales: 66000 },
  { label: "Aug", collection: 11300, sales: 79000 },
  { label: "Sep", collection: 11600, sales: 82000 },
  { label: "Oct", collection: 10900, sales: 76000 },
  { label: "Nov", collection: 12100, sales: 88000 },
  { label: "Dec", collection: 12840, sales: 98500 },
];

function Reports() {
  const [period, setPeriod] = useState("daily");
  const isDaily = period === "daily";
  const data = isDaily ? dailyData : monthlyData;

  const maxCollection = Math.max(...data.map((item) => item.collection));
  const maxSales = Math.max(...data.map((item) => item.sales));

  function exportCsv() {
    const rows = [
      ["Period", "Milk Collection (L)", "Sales (INR)"],
      ...data.map((item) => [item.label, item.collection, item.sales]),
    ];

    const csv = rows.map((row) => row.join(",")).join("\n");
    const file = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(file);
    const link = document.createElement("a");

    link.href = url;
    link.download = `${period}-farm-report.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <main className="reports-page">
      <header className="reports-heading">
        <div>
          <p className="reports-eyebrow">BUSINESS INSIGHTS</p>
          <h1>Reports</h1>
          <p>Review your dairy farm’s collection and sales performance.</p>
        </div>

        <div className="reports-actions">
          <div className="reports-toggle">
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

          <button className="reports-export" type="button" onClick={exportCsv}>
            ↓ Export CSV
          </button>
        </div>
      </header>

      <section className="reports-summary">
        <article className="report-summary-card">
          <span className="report-summary-icon green">🥛</span>
          <p>Milk collected</p>
          <h2>{isDaily ? "641 L" : "1,23,640 L"}</h2>
          <span className="report-change">↑ 8.2% from previous period</span>
        </article>

        <article className="report-summary-card">
          <span className="report-summary-icon blue">↗</span>
          <p>Sales revenue</p>
          <h2>{isDaily ? "₹28,050" : "₹8,58,000"}</h2>
          <span className="report-change">↑ 6.4% from previous period</span>
        </article>

        <article className="report-summary-card">
          <span className="report-summary-icon purple">▤</span>
          <p>Orders completed</p>
          <h2>{isDaily ? "48" : "1,284"}</h2>
          <span className="report-neutral">Customer orders</span>
        </article>

        <article className="report-summary-card">
          <span className="report-summary-icon orange">₹</span>
          <p>Vendor payments</p>
          <h2>{isDaily ? "₹9,050" : "₹4,57,200"}</h2>
          <span className="report-neutral">Milk procurement</span>
        </article>
      </section>

      <section className="reports-charts">
        <article className="report-panel">
          <div className="report-panel-heading">
            <div>
              <h2>Milk Collection Trend</h2>
              <p>{isDaily ? "Collected throughout today" : "Collection by month"}</p>
            </div>
            <span className="report-unit">Litres</span>
          </div>

          <div className="report-chart">
            {data.map((item) => (
              <div className="report-chart-column" key={item.label}>
                <div className="report-bar-track">
                  <div
                    className="report-bar collection-bar"
                    style={{ height: `${(item.collection / maxCollection) * 100}%` }}
                    title={`${item.collection.toLocaleString("en-IN")} L`}
                  />
                </div>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </article>

        <article className="report-panel">
          <div className="report-panel-heading">
            <div>
              <h2>Sales Trend</h2>
              <p>{isDaily ? "Revenue throughout today" : "Revenue by month"}</p>
            </div>
            <span className="report-unit">INR</span>
          </div>

          <div className="report-chart">
            {data.map((item) => (
              <div className="report-chart-column" key={item.label}>
                <div className="report-bar-track">
                  <div
                    className="report-bar sales-bar"
                    style={{ height: `${(item.sales / maxSales) * 100}%` }}
                    title={`₹${item.sales.toLocaleString("en-IN")}`}
                  />
                </div>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="report-panel report-table-panel">
        <div className="report-panel-heading">
          <div>
            <h2>{isDaily ? "Daily Report Details" : "Monthly Report Details"}</h2>
            <p>Collection and revenue breakdown</p>
          </div>
        </div>

        <div className="reports-table-wrap">
          <table className="reports-table">
            <thead>
              <tr>
                <th>PERIOD</th>
                <th>MILK COLLECTION</th>
                <th>SALES REVENUE</th>
              </tr>
            </thead>
            <tbody>
              {data.map((item) => (
                <tr key={item.label}>
                  <td className="report-period">{item.label}</td>
                  <td>{item.collection.toLocaleString("en-IN")} L</td>
                  <td className="report-revenue">
                    ₹{item.sales.toLocaleString("en-IN")}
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

export default Reports;