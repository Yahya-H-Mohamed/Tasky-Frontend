import '../styles/TaskForm.css';

function TaskForm({
  formData,
  setFormData,
  handleSubmit,
  errors,
  loading,
  buttonText,
  onCancel,
}) {
  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      {Object.entries(errors).map(([field, messages]) => (
        <div className="alert alert-danger" role="alert" key={field}>
          {Array.isArray(messages) ? messages.join(' ') : messages}
        </div>
      ))}

      <div className="mb-3">
        <label htmlFor="title" className="form-label">
          Title
        </label>
        <input
          type="text"
          id="title"
          name="title"
          className="form-control"
          value={formData.title}
          onChange={handleChange}
          maxLength={200}
          required
        />
      </div>

      <div className="mb-3">
        <label htmlFor="description" className="form-label">
          Description (optional)
        </label>
        <textarea
          id="description"
          name="description"
          className="form-control"
          rows={4}
          value={formData.description}
          onChange={handleChange}
        />
      </div>

      <div className="row">
        <div className="col-12 col-md-6 mb-3">
          <label htmlFor="due_date" className="form-label">
            Due Date
          </label>
          <input
            type="date"
            id="due_date"
            name="due_date"
            className="form-control"
            value={formData.due_date}
            onChange={handleChange}
            required
          />
        </div>

        <div className="col-12 col-md-6 mb-3">
          <label htmlFor="priority" className="form-label">
            Priority
          </label>
          <select
            id="priority"
            name="priority"
            className="form-select"
            value={formData.priority}
            onChange={handleChange}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <div className="col-12 col-md-6 mb-3">
          <label htmlFor="category" className="form-label">
            Category
          </label>
          <select
            id="category"
            name="category"
            className="form-select"
            value={formData.category}
            onChange={handleChange}
          >
            <option value="personal">Personal</option>
            <option value="work">Work</option>
            <option value="study">Study</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div className="col-12 col-md-6 mb-3">
          <label htmlFor="status" className="form-label">
            Status
          </label>
          <select
            id="status"
            name="status"
            className="form-select"
            value={formData.status}
            onChange={handleChange}
          >
            <option value="todo">To Do</option>
            <option value="in_progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        </div>
      </div>

      <div className="d-flex flex-wrap gap-3 mt-3">
        <button
          type="submit"
          className="btn tasky-button"
          disabled={loading}
        >
          {loading ? 'Saving...' : buttonText}
        </button>

        <button
          type="button"
          className="btn tasky-outline-button"
          onClick={onCancel}
          disabled={loading}
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

export default TaskForm;