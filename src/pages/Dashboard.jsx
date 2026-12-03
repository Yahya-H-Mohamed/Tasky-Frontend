import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import api from '../api/axios';
import TaskCard from '../components/TaskCard';
import TaskFilters from '../components/TaskFilters';
import '../styles/Dashboard.css';

function Dashboard({ user }) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deletingId, setDeletingId] = useState(null);
  const [deleteError, setDeleteError] = useState('');

  const [filters, setFilters] = useState({
    search: '',
    status: '',
    priority: '',
    category: '',
  });

  const location = useLocation();

  const [message, setMessage] = useState(
    location.state?.message || ''
  );

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const response = await api.get('tasks/');
        setTasks(response.data);
      } catch {
        setError('Unable to load your tasks. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, []);

  const handleDelete = async (task) => {
    if (deletingId !== null) {
      return;
    }

    const confirmed = window.confirm(
      `Are you sure you want to delete "${task.title}"?`
    );

    if (!confirmed) {
      return;
    }

    setDeletingId(task.id);
    setDeleteError('');
    setMessage('');

    try {
      await api.delete(`tasks/${task.id}/`);

      setTasks((previousTasks) =>
        previousTasks.filter(
          (existingTask) => existingTask.id !== task.id
        )
      );

      setMessage('Task deleted successfully.');
    } catch {
      setDeleteError(
        'Unable to delete task. Please try again.'
      );
    } finally {
      setDeletingId(null);
    }
  };

  const todoCount = tasks.filter(
    (task) => task.status === 'todo'
  ).length;

  const inProgressCount = tasks.filter(
    (task) => task.status === 'in_progress'
  ).length;

  const completedCount = tasks.filter(
    (task) => task.status === 'completed'
  ).length;

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(filters.search.trim().toLowerCase());

    const matchesStatus =
      !filters.status || task.status === filters.status;

    const matchesPriority =
      !filters.priority || task.priority === filters.priority;

    const matchesCategory =
      !filters.category || task.category === filters.category;

    return (
      matchesSearch &&
      matchesStatus &&
      matchesPriority &&
      matchesCategory
    );
  });

  return (
    <section className="container dashboard-page">
      {message && (
        <div
          className="alert alert-success alert-dismissible"
          role="status"
        >
          {message}
          <button
            type="button"
            className="btn-close"
            aria-label="Close message"
            onClick={() => setMessage('')}
          ></button>
        </div>
      )}

      {deleteError && (
        <div
          className="alert alert-danger alert-dismissible"
          role="alert"
        >
          {deleteError}
          <button
            type="button"
            className="btn-close"
            aria-label="Close error message"
            onClick={() => setDeleteError('')}
          ></button>
        </div>
      )}

      <div className="dashboard-heading">
        <div>
          <h1>My Tasks</h1>
          <p>Welcome, {user.username}!</p>
        </div>

        <Link to="/tasks/create" className="btn tasky-button">
          + Add Task
        </Link>
      </div>

      {loading ? (
        <p role="status">Loading your tasks...</p>
      ) : error ? (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      ) : (
        <>
          <TaskFilters
            filters={filters}
            setFilters={setFilters}
          />

          <div className="row g-3 mb-4">
            <div className="col-12 col-sm-4">
              <div className="status-card">
                <h2>To Do</h2>
                <p>{todoCount}</p>
              </div>
            </div>

            <div className="col-12 col-sm-4">
              <div className="status-card">
                <h2>In Progress</h2>
                <p>{inProgressCount}</p>
              </div>
            </div>

            <div className="col-12 col-sm-4">
              <div className="status-card">
                <h2>Completed</h2>
                <p>{completedCount}</p>
              </div>
            </div>
          </div>

          <p className="task-results" role="status">
            Showing {filteredTasks.length} of {tasks.length} tasks
          </p>

          {tasks.length === 0 ? (
            <div className="empty-tasks">
              <h2>No tasks yet</h2>
              <p>You haven't created any tasks.</p>
            </div>
          ) : filteredTasks.length === 0 ? (
            <div className="empty-tasks">
              <h2>No matching tasks</h2>
              <p>Try changing or clearing your filters.</p>
            </div>
          ) : (
            <div className="row g-3">
              {filteredTasks.map((task) => (
                <div className="col-12 col-md-6" key={task.id}>
                  <TaskCard
                    task={task}
                    onDelete={handleDelete}
                    deleting={deletingId === task.id}
                  />
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
}

export default Dashboard;