function FilterBar({ searchTerm, setSearchTerm, statusFilter, setStatusFilter, sortBy, setSortBy }) {
  return (
    <div className="filter-bar card">
      <div className="filter-header">
        <h3>Task overview</h3>
        <p>Search, filter, and organize your workspace.</p>
      </div>

      <input
        type="text"
        placeholder="Search tasks by title"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
        <option value="All">All Status</option>
        <option value="Pending">Pending</option>
        <option value="In Progress">In Progress</option>
        <option value="Completed">Completed</option>
      </select>

      <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
        <option value="dueDate">Sort by Due Date</option>
        <option value="priority">Sort by Priority</option>
        <option value="createdAt">Sort by Created</option>
      </select>
    </div>
  );
}

export default FilterBar;
