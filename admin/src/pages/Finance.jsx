import { useState } from "react";
import "./Finance.css";

const dailyTransactions = [
  { id: 1, title: "Milk sales", category: "Sales income", type: "income", amount: 18450, date: "Today, 10:30 AM" },
  { id: 2, title: "Shyam Dairy Farm", category: "Vendor payment", type: "expense", amount: 7200, date: "Today, 09:45 AM" },
  { id: 3, title: "Packaging supplies", category: "Supplies", type: "expense", amount: 1850, date: "Today, 08:20 AM" },
  { id: 4, title: "Paneer and ghee orders", category: "Sales income", type: "income", amount: 9600, date: "Today, 07:50 AM" },
];

const monthlyTransactions = [
  { id: 1, title: "Product sales", category: "Sales income", type: "income", amount: 752000, date: "This month" },
  { id: 2, title: "Farmer payments", category: "Vendor payment", type: "expense", amount: 328000, date: "This month" },
  { id: 3, title: "Feed and farm supplies", category: "Farm expenses", type: "expense", amount: 86400, date: "This month" },
  { id: 4, title: "Delivery and transport", category: "Transport", type: "expense", amount: 42800, date: "This month" },
];

function Finance() {
  const [period, setPeriod] = useState("daily");
  const isDaily = period === "daily";

  const transactions = isDaily ? dailyTransactions : monthlyTransactions;
  const income = isDaily ? 28050 : 752000;
  const expenses = isDaily ? 9050 : 457200;
  const balance = income - expenses;

  return (
    <main className="finance-page">
      <header className="finance-heading">
        <div>
          <p className="finance-eyebrow">BUSINESS OVERVIEW</p>
          <h1>Finance</h1>
          <p>Keep track of farm income, expenses, and payments.</p>
        </div>

        <div className="finance-toggle">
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

      <section className="finance-summary">
        <article className="finance-card">
          <span className="finance-icon income-icon">↗</span>
          <p>Total Income</p>
          <h2>₹{income.toLocaleString("en-IN")}</h2>
          <span className="finance-note positive">Money received</span>
        </article>

        <article className="finance-card">
          <span className="finance-icon expense-icon">↘</span>
          <p>Total Expenses</p>
          <h2>₹{expenses.toLocaleString("en-IN")}</h2>
          <span className="finance-note">Payments and farm costs</span>
        </article>

        <article className="finance-card">
          <span className="finance-icon balance-icon">₹</span>
          <p>Net Balance</p>
          <h2>₹{balance.toLocaleString("en-IN")}</h2>
          <span className="finance-note positive">Income minus expenses</span>
        </article>
      </section>

      <section className="finance-transactions">
        <div className="finance-section-heading">
          <div>
            <h2>{isDaily ? "Today's Transactions" : "Monthly Transactions"}</h2>
            <p>Income and expenses recorded for this period</p>
          </div>
          <span className="transaction-count">{transactions.length} transactions</span>
        </div>

        <div className="finance-table-wrap">
          <table className="finance-table">
            <thead>
              <tr>
                <th>TRANSACTION</th>
                <th>CATEGORY</th>
                <th>DATE</th>
                <th>TYPE</th>
                <th>AMOUNT</th>
              </tr>
            </thead>

            <tbody>
              {transactions.map((transaction) => (
                <tr key={transaction.id}>
                  <td className="transaction-title">{transaction.title}</td>
                  <td>{transaction.category}</td>
                  <td>{transaction.date}</td>
                  <td>
                    <span className={`transaction-type ${transaction.type}`}>
                      {transaction.type === "income" ? "Income" : "Expense"}
                    </span>
                  </td>
                  <td className={`transaction-amount ${transaction.type}`}>
                    {transaction.type === "income" ? "+" : "−"}₹
                    {transaction.amount.toLocaleString("en-IN")}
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

export default Finance;