
function Summary({ transactions }) {
  const currentMonth = new Date().toISOString().slice(0, 7);

  const monthlyTransactions = transactions.filter(
    (item) => item.date.startsWith(currentMonth)
  );

  const income = monthlyTransactions
    .filter((item) => item.type === "Income")
    .reduce((total, item) => total + Number(item.amount), 0);

  const expense = monthlyTransactions
    .filter((item) => item.type === "Expense")
    .reduce((total, item) => total + Number(item.amount), 0);

  const balance = income - expense;

  const savingsRate =
    income > 0 ? ((balance / income) * 100).toFixed(1) : "0.0";

  const cards = [
    {
      title: "Total Balance",
      amount: balance,
      icon: "fa-wallet",
      color: "purple",
      sign: ""
    },
    {
      title: "Monthly Income",
      amount: income,
      icon: "fa-arrow-down",
      color: "green",
      sign: "+"
    },
    {
      title: "Monthly Expense",
      amount: expense,
      icon: "fa-arrow-up",
      color: "red",
      sign: "-"
    }
  ];

  return (
    <section className="summary-grid">

      {cards.map((card) => (
        <div className="summary-card" key={card.title}>
          <div className="summary-top">
            <span>{card.title}</span>

            <div className={`summary-icon ${card.color}`}>
              <i className={`fa-solid ${card.icon}`}></i>
            </div>
          </div>

          <h2>
            {card.sign}₹{card.amount.toLocaleString("en-IN", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2
            })}
          </h2>

          <p className="summary-note">
            <span className={card.color}>●</span>
            This month's overview
          </p>
        </div>
      ))}

      <div className="summary-card">
        <div className="summary-top">
          <span>Savings Rate</span>

          <div className="summary-icon orange">
            <i className="fa-solid fa-piggy-bank"></i>
          </div>
        </div>

        <h2>{savingsRate}%</h2>

        <p className="summary-note">
          <span className="green">●</span>
          Income saved this month
        </p>
      </div>

    </section>
  );
}

export default Summary;
