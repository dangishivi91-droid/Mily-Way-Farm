import { useState } from "react";
import "./Settings.css";

function Settings() {
  const [saved, setSaved] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSaved(true);
  }

  function handleChange() {
    if (saved) setSaved(false);
  }

  return (
    <main className="settings-page">
      <header className="settings-heading">
        <div>
          <p className="settings-eyebrow">ADMIN PREFERENCES</p>
          <h1>Settings</h1>
          <p>Update your farm profile and collection preferences.</p>
        </div>
      </header>

      <form className="settings-form" onSubmit={handleSubmit} onChange={handleChange}>
        <section className="settings-card">
          <div className="settings-card-heading">
            <span className="settings-icon">🏡</span>
            <div>
              <h2>Farm Profile</h2>
              <p>Basic details about your dairy farm</p>
            </div>
          </div>

          <div className="settings-fields">
            <label>
              Farm name
              <input name="farmName" type="text" defaultValue="Milky Farm" required />
            </label>

            <label>
              Contact phone
              <input name="phone" type="tel" placeholder="Enter phone number" />
            </label>

            <label>
              Contact email
              <input name="email" type="email" placeholder="farm@example.com" />
            </label>

            <label>
              Farm address
              <input name="address" type="text" placeholder="Enter farm address" />
            </label>
          </div>
        </section>

        <section className="settings-card">
          <div className="settings-card-heading">
            <span className="settings-icon rate-icon">₹</span>
            <div>
              <h2>Collection Preferences</h2>
              <p>Set default values for milk collection entries</p>
            </div>
          </div>

          <div className="settings-fields">
            <label>
              Default milk rate (₹ / litre)
              <input
                name="milkRate"
                type="number"
                min="0"
                step="0.01"
                defaultValue="60"
              />
            </label>

            <label>
              Default collection shift
              <select name="shift" defaultValue="Morning">
                <option>Morning</option>
                <option>Evening</option>
              </select>
            </label>

            <label>
              Currency
              <select name="currency" defaultValue="INR">
                <option value="INR">Indian Rupee (₹ INR)</option>
              </select>
            </label>
          </div>
        </section>

        <div className="settings-footer">
          {saved && (
            <span className="settings-success" role="status">
              Settings saved successfully.
            </span>
          )}
          <button type="submit">Save Changes</button>
        </div>
      </form>
    </main>
  );
}

export default Settings;