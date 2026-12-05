import "./subscription.css";

const plans = [
  {
    id: 1,
    name: "Daily Fresh",
    price: 60,
    period: "per day",
    quantity: "1 litre fresh milk daily",
    description: "Roz ghar par taaza doodh paayein.",
    icon: "🥛",
  },
  {
    id: 2,
    name: "Weekly Family",
    price: 399,
    period: "per week",
    quantity: "7 litres fresh milk",
    description: "Poore hafte ke liye farm-fresh milk.",
    icon: "🧺",
    popular: true,
  },
  {
    id: 3,
    name: "Monthly Saver",
    price: 1499,
    period: "per month",
    quantity: "30 litres fresh milk",
    description: "Regular delivery ke saath zyada bachat.",
    icon: "🐄",
  },
];

function Subscription() {
  return (
    <main className="subscription-page">
      <header className="subscription-heading">
        <span className="subscription-eyebrow">FRESHNESS, DELIVERED</span>
        <h1>Choose Your Milk Plan</h1>
        <p>
          Apni zaroorat ka plan chunein aur farm-fresh milk ghar par paayein.
        </p>
      </header>

      <section className="subscription-grid" aria-label="Milk subscription plans">
        {plans.map((plan) => (
          <article
            className={`subscription-card ${plan.popular ? "popular-plan" : ""}`}
            key={plan.id}
          >
            {plan.popular && <span className="popular-badge">Most Popular</span>}

            <div className="plan-icon" aria-hidden="true">
              {plan.icon}
            </div>

            <h2>{plan.name}</h2>
            <p className="plan-description">{plan.description}</p>

            <p className="plan-price">
              ₹{plan.price}
              <span> {plan.period}</span>
            </p>

            <div className="plan-quantity">{plan.quantity}</div>

            <button className="plan-button" type="button">
              Choose Plan
            </button>
          </article>
        ))}
      </section>

      <p className="subscription-note">
        Delivery schedule ya plan badalne ke liye humse sampark karein.
      </p>
    </main>
  );
}

export default Subscription;