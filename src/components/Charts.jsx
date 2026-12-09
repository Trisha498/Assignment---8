
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  LineChart,
  Line
} from "recharts";

const COLORS = [
  "#6366f1",
  "#22c55e",
  "#f97316",
  "#ec4899",
  "#14b8a6",
  "#eab308",
  "#8b5cf6",
  "#64748b"
];

function Charts({ transactions }) {
  // Pie chart data
  const categoryData = Object.values(
    transactions
      .filter((item) => item.type === "Expense")
      .reduce((acc, item) => {
        acc[item.category] = acc[item.category] || {
          name: item.category,
          value: 0
        };

        acc[item.category].value += Number(item.amount);

        return acc;
      }, {})
  );

  // Bar chart data
  const totalIncome = transactions
    .filter((item) => item.type === "Income")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const totalExpense = transactions
    .filter((item) => item.type === "Expense")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const barData = [
    { name: "Income", amount: totalIncome },
    { name: "Expense", amount: totalExpense }
  ];

  // Line chart data
  const dailyData = Object.values(
    transactions
      .filter((item) => item.type === "Expense")
      .reduce((acc, item) => {
        acc[item.date] = acc[item.date] || {
          date: item.date,
          expense: 0
        };

        acc[item.date].expense += Number(item.amount);

        return acc;
      }, {})
  ).sort((a, b) => a.date.localeCompare(b.date));

  return (
    <section className="charts-section">
      <h2>Expense Analytics</h2>

      <div className="charts-grid">

        <div className="chart-card">
          <h3>Expenses by Category</h3>

          {categoryData.length === 0 ? (
            <p>No expense data available.</p>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={100}
                  label
                >
                  {categoryData.map((entry, index) => (
                    <Cell
                      key={entry.name}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>

                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>

        <div className="chart-card">
          <h3>Income vs Expense</h3>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />

              <Bar dataKey="amount" fill="#6366f1" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card full-chart">
          <h3>Daily Expense Trend</h3>

          {dailyData.length === 0 ? (
            <p>No daily expense data available.</p>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={dailyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Legend />

                <Line
                  type="monotone"
                  dataKey="expense"
                  stroke="#f97316"
                  strokeWidth={3}
                />
              </LineChart>
            </ResponsiveContainer>
          )}
        </div>

      </div>
    </section>
  );
}

export default Charts;
