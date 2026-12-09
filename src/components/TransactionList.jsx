
function TransactionList({ transactions, deleteTransaction }) {
  return (
    <section className="transaction-section">
      <h2>Recent Transactions</h2>

      {transactions.length === 0 ? (
        <p className="empty-message">
          No transactions found. Add your first transaction!
        </p>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Amount</th>
                <th>Type</th>
                <th>Category</th>
                <th>Date</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {transactions.map((item) => (
                <tr key={item.id}>
                  <td>{item.title}</td>

                  <td>₹{Number(item.amount).toFixed(2)}</td>

                  <td>
                    <span className={
                      item.type === "Income"
                        ? "income-text"
                        : "expense-text"
                    }>
                      {item.type}
                    </span>
                  </td>

                  <td>{item.category}</td>

                  <td>{item.date}</td>

                  <td>
                    <button
                      className="delete-btn"
                      onClick={() => deleteTransaction(item.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default TransactionList;
