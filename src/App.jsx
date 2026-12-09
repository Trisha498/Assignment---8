
import { useState, useEffect } from "react";

import Header from "./components/Header";
import Summary from "./components/Summary";
import ExpenseForm from "./components/ExpenseForm";
import Filters from "./components/Filters";
import TransactionList from "./components/TransactionList";
import Charts from "./components/Charts";

import "./App.css";

function App() {
  const [transactions, setTransactions] = useState(() => {
    const savedData = localStorage.getItem("transactions");
    return savedData ? JSON.parse(savedData) : [];
  });

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  useEffect(() => {
    localStorage.setItem(
      "transactions",
      JSON.stringify(transactions)
    );
  }, [transactions]);

  const addTransaction = (transaction) => {
    setTransactions((prev) => [
      ...prev,
      { ...transaction, id: Date.now() }
    ]);
  };

  const deleteTransaction = (id) => {
    setTransactions((prev) =>
      prev.filter((item) => item.id !== id)
    );
  };

  const filteredTransactions = transactions.filter((item) => {
    const matchesSearch = item.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || item.category === category;

    return matchesSearch && matchesCategory;
  });

  const exportCSV = () => {
    const headers = ["Title", "Amount", "Type", "Category", "Date"];

    const rows = filteredTransactions.map((item) => [
      item.title,
      item.amount,
      item.type,
      item.category,
      item.date
    ]);

    const csvContent = [headers, ...rows]
      .map((row) =>
        row.map((value) =>
          `"${String(value).replace(/"/g, '""')}"`
        ).join(",")
      )
      .join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "expense-tracker.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="app-layout">

      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">
            <i className="fa-solid fa-wallet"></i>
          </div>
          <span>FinTrack</span>
        </div>

        <p className="menu-label">MENU</p>

        <nav className="sidebar-nav">
          <a href="#dashboard" className="nav-link active">
            <i className="fa-solid fa-grid-2"></i>
            Dashboard
          </a>

          <a href="#transactions" className="nav-link">
            <i className="fa-solid fa-receipt"></i>
            Transactions
          </a>

          <a href="#analytics" className="nav-link">
            <i className="fa-solid fa-chart-pie"></i>
            Analytics
          </a>
        </nav>

        <div className="sidebar-bottom">
          <div className="profile">
            <div className="profile-avatar">T</div>
            <div>
              <h4>My Account</h4>
              <p>Personal Finance</p>
            </div>
          </div>
        </div>
      </aside>

      <main className="main-content" id="dashboard">

        <Header />

        <div className="dashboard-content">

          <div className="welcome-section">
            <div>
              <p className="eyebrow">OVERVIEW</p>
              <h1>Financial Dashboard</h1>
              <p className="welcome-text">
                Welcome back! Here's your financial overview.
              </p>
            </div>

            <div className="date-display">
              <i className="fa-regular fa-calendar"></i>
              {new Date().toLocaleDateString("en-IN", {
                day: "numeric",
                month: "long",
                year: "numeric"
              })}
            </div>
          </div>

          <Summary transactions={transactions} />

          <div className="section-heading" id="add-transaction">
            <div>
              <h2>New Transaction</h2>
              <p>Record your income and expenses</p>
            </div>
          </div>

          <ExpenseForm addTransaction={addTransaction} />

          <div className="section-heading" id="transactions">
            <div>
              <h2>Recent Transactions</h2>
              <p>Manage your financial activities</p>
            </div>
          </div>

          <Filters
            search={search}
            setSearch={setSearch}
            category={category}
            setCategory={setCategory}
            exportCSV={exportCSV}
          />

          <TransactionList
            transactions={filteredTransactions}
            deleteTransaction={deleteTransaction}
          />

          <div className="section-heading analytics-heading" id="analytics">
            <div>
              <h2>Financial Analytics</h2>
              <p>Understand where your money goes</p>
            </div>
          </div>

          <Charts transactions={transactions} />

          <footer className="footer">
            <p>© 2026 FinTrack. Manage your money smarter.</p>
          </footer>

        </div>
      </main>
    </div>
  );
}

export default App;
