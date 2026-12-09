
function Filters({
  search,
  setSearch,
  category,
  setCategory,
  exportCSV
}) {
  return (
    <section className="filters">
      <input
        type="text"
        placeholder="Search transactions..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="All">All Categories</option>
        <option value="Food">Food</option>
        <option value="Travel">Travel</option>
        <option value="Shopping">Shopping</option>
        <option value="Education">Education</option>
        <option value="Health">Health</option>
        <option value="Salary">Salary</option>
        <option value="Freelance">Freelance</option>
        <option value="Other">Other</option>
      </select>

      <button onClick={exportCSV} className="export-btn">
        Export CSV
      </button>
    </section>
  );
}

export default Filters;
