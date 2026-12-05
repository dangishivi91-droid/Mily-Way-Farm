import { useState } from "react";
import "./Collection.css";

function Collection() {
  const [entries, setEntries] = useState([]);

  function handleSubmit(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    const litres = Number(formData.get("litres"));
    const rate = Number(formData.get("rate"));

    const newEntry = {
      id: Date.now(),
      vendor: formData.get("vendor").trim(),
      shift: formData.get("shift"),
      litres,
      fat: formData.get("fat"),
      snf: formData.get("snf"),
      rate,
      total: litres * rate,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setEntries((currentEntries) => [newEntry, ...currentEntries]);
    form.reset();
  }

  return (
    <main className="collection-page">
      <header className="collection-heading">
        <div>
          <p className="eyebrow">FARM OPERATIONS</p>
          <h1>Milk Collection</h1>
          <p>Record daily milk received from your vendors and farmers.</p>
        </div>
      </header>

      <section className="collection-form-card">
        <h2>Add Collection Entry</h2>

        <form className="collection-form" onSubmit={handleSubmit}>
          <label>
            Vendor / Farmer
            <input
              name="vendor"
              type="text"
              placeholder="Enter vendor name"
              required
            />
          </label>

          <label>
            Shift
            <select name="shift" defaultValue="Morning">
              <option>Morning</option>
              <option>Evening</option>
            </select>
          </label>

          <label>
            Quantity (litres)
            <input
              name="litres"
              type="number"
              min="0.1"
              step="0.1"
              placeholder="e.g. 25"
              required
            />
          </label>

          <label>
            Fat (%)
            <input
              name="fat"
              type="number"
              min="0"
              max="15"
              step="0.1"
              placeholder="e.g. 4.2"
              required
            />
          </label>

          <label>
            SNF (%)
            <input
              name="snf"
              type="number"
              min="0"
              max="15"
              step="0.1"
              placeholder="e.g. 8.5"
              required
            />
          </label>

          <label>
            Rate (₹ / litre)
            <input
              name="rate"
              type="number"
              min="0"
              step="0.01"
              placeholder="e.g. 60"
              required
            />
          </label>

          <button type="submit">+ Add Collection</button>
        </form>
      </section>

      <section className="collection-table-card">
        <div className="collection-table-heading">
          <div>
            <h2>Today’s Entries</h2>
            <p>{entries.length} collection entries recorded</p>
          </div>
        </div>

        <div className="collection-table-wrap">
          <table>
            <thead>
              <tr>
                <th>VENDOR</th>
                <th>SHIFT</th>
                <th>TIME</th>
                <th>QUANTITY</th>
                <th>FAT</th>
                <th>SNF</th>
                <th>RATE</th>
                <th>TOTAL</th>
              </tr>
            </thead>

            <tbody>
              {entries.length > 0 ? (
                entries.map((entry) => (
                  <tr key={entry.id}>
                    <td className="collection-vendor">{entry.vendor}</td>
                    <td>{entry.shift}</td>
                    <td>{entry.time}</td>
                    <td>{entry.litres} L</td>
                    <td>{entry.fat}%</td>
                    <td>{entry.snf}%</td>
                    <td>₹{entry.rate}</td>
                    <td className="collection-total">
                      ₹{entry.total.toFixed(2)}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td className="collection-empty" colSpan="8">
                    No collection entries yet. Add your first entry above.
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

export default Collection;