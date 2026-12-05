import "./Customers.css";
import { useEffect, useState } from "react";

function Customers() {
  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/customers/")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Customers load nahi hue");
        }
        return response.json();
      })
      .then((data) =>
        setCustomers(
          data.map((item) => ({
            id: item.id,
            name: item.name,
            phone: item.phone,
            area: item.address,
            plan: item.plan || "Daily Milk",
            status: item.status || "Active",
          }))
        )
      )
      .catch((error) => console.error(error));
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    const newCustomer = {
      name: formData.get("name").trim(),
      phone: formData.get("phone").trim(),
      area: formData.get("area").trim(),
      plan: formData.get("plan"),
    };

    try {
      const response = await fetch("http://127.0.0.1:8000/api/customers/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: newCustomer.name,
          phone: newCustomer.phone,
          address: newCustomer.area,
          plan: newCustomer.plan,
        }),
      });

      if (!response.ok) {
        throw new Error("Customer save nahi hua");
      }

      const saved = await response.json();

      setCustomers((current) => [
        {
          id: saved.id,
          name: saved.name,
          phone: saved.phone,
          area: saved.address,
          plan: newCustomer.plan,
          status: "Active",
        },
        ...current,
      ]);

      form.reset();
    } catch (error) {
      console.error(error);
    }
  }

  const filteredCustomers = customers.filter((customer) =>
    `${customer.name} ${customer.phone} ${customer.area} ${customer.plan}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const activeCount = customers.filter(
    (customer) => customer.status === "Active"
  ).length;

  return (
    <main className="customers-page">
      <header className="customers-heading">
        <div>
          <p className="customers-eyebrow">CUSTOMER MANAGEMENT</p>
          <h1>Customers</h1>
          <p>Manage customer details, delivery areas, and dairy plans.</p>
        </div>
      </header>

      <section className="customers-stats">
        <article className="customers-stat-card">
          <span className="customers-stat-icon green">♙</span>
          <p>Total customers</p>
          <h2>{customers.length}</h2>
        </article>

        <article className="customers-stat-card">
          <span className="customers-stat-icon blue">✓</span>
          <p>Active customers</p>
          <h2>{activeCount}</h2>
        </article>

        <article className="customers-stat-card">
          <span className="customers-stat-icon orange">◷</span>
          <p>Pending customers</p>
          <h2>{customers.length - activeCount}</h2>
        </article>
      </section>

      <section className="customers-form-card">
        <h2>Add New Customer</h2>

        <form className="customers-form" onSubmit={handleSubmit}>
          <label>
            Customer name
            <input
              name="name"
              type="text"
              placeholder="Enter customer name"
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
            Delivery area
            <input
              name="area"
              type="text"
              placeholder="Enter area or address"
              required
            />
          </label>

          <label>
            Subscription plan
            <select name="plan" defaultValue="Daily Milk">
              <option>Daily Milk</option>
              <option>Family Plan</option>
              <option>Weekly Plan</option>
              <option>Custom Plan</option>
            </select>
          </label>

          <button type="submit">+ Add Customer</button>
        </form>
      </section>

      <section className="customers-list-card">
        <div className="customers-list-heading">
          <div>
            <h2>Customer Directory</h2>
            <p>{customers.length} registered customers</p>
          </div>

          <input
            className="customers-search"
            type="search"
            placeholder="Search customers..."
            aria-label="Search customers"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <div className="customers-table-wrap">
          <table className="customers-table">
            <thead>
              <tr>
                <th>CUSTOMER</th>
                <th>PHONE</th>
                <th>DELIVERY AREA</th>
                <th>PLAN</th>
                <th>STATUS</th>
              </tr>
            </thead>

            <tbody>
              {filteredCustomers.length > 0 ? (
                filteredCustomers.map((customer) => (
                  <tr key={customer.id}>
                    <td className="customers-name">{customer.name}</td>
                    <td>{customer.phone}</td>
                    <td>{customer.area}</td>
                    <td>{customer.plan}</td>
                    <td>
                      <span
                        className={`customers-status ${customer.status.toLowerCase()}`}
                      >
                        {customer.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td className="customers-empty" colSpan="5">
                    No customers found.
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

export default Customers;