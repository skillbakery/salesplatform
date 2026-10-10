// Controlled filter inputs: the parent owns the values and the change handlers.
function DashboardFilters({ period, search, onPeriodChange, onSearchChange }) {
  return (
    <div className="filters">
      <label>
        Period
        <select value={period} onChange={(e) => onPeriodChange(e.target.value)}>
          <option value="week">This week</option>
          <option value="month">This month</option>
          <option value="quarter">This quarter</option>
        </select>
      </label>
      <label>
        Search customers
        <input
          type="search"
          value={search}
          placeholder="Name, company or email"
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </label>
    </div>
  );
}

export default DashboardFilters;
