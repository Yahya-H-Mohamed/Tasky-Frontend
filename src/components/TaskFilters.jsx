import '../styles/TaskFilters.css';

function TaskFilters({ filters, setFilters }) {
  const handleChange = (event) => {
    setFilters({
      ...filters,
      [event.target.name]: event.target.value,
    });
  };

  const clearFilters = () => {
    setFilters({
      search: '',
      status: '',
      priority: '',
      category: '',
    });
  };

  return (
    <section className="task-filters" aria-label="Task filters">
      <h2>Search and Filter</h2>

      <div className="row g-3">
        <div className="col-12 col-lg-6">
          <label htmlFor="search" className="form-label">
            Search Tasks
          </label>
          <input
            type="search"
            id="search"
            name="search"
            className="form-control"
            placeholder="Search by title..."
            value={filters.search}
            onChange={handleChange}
          />
        </div>

        <div className="col-12 col-sm-4 col-lg-2">
          <label htmlFor="statusFilter" className="form-label">
            Status
          </label>
          <select
            id="statusFilter"
            name="status"
            className="form-select"
            value={filters.status}
            onChange={handleChange}
          >
            <option value="">All Statuses</option>
            <option value="todo">To Do</option>
            <option value="in_progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        <div className="col-12 col-sm-4 col-lg-2">
          <label htmlFor="priorityFilter" className="form-label">
            Priority
          </label>
          <select
            id="priorityFilter"
            name="priority"
            className="form-select"
            value={filters.priority}
            onChange={handleChange}
          >
            <option value="">All Priorities</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <div className="col-12 col-sm-4 col-lg-2">
          <label htmlFor="categoryFilter" className="form-label">
            Category
          </label>
          <select
            id="categoryFilter"
            name="category"
            className="form-select"
            value={filters.category}
            onChange={handleChange}
          >
            <option value="">All Categories</option>
            <option value="personal">Personal</option>
            <option value="work">Work</option>
            <option value="study">Study</option>
            <option value="other">Other</option>
          </select>
        </div>
      </div>

      <button
        type="button"
        className="btn tasky-outline-button mt-3"
        onClick={clearFilters}
      >
        Clear Filters
      </button>
    </section>
  );
}

export default TaskFilters;