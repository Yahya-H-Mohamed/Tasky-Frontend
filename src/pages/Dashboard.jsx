import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import api from '../api/axios';
import TaskCard from '../components/TaskCard';
import '../styles/Dashboard.css';

function Dashboard({ user }) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const location = useLocation();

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

  const todoCount = tasks.filter(
    (task) => task.status === 'todo'
  ).length;

  const inProgressCount = tasks.filter(
    (task) => task.status === 'in_progress'
  ).length;

  const completedCount = tasks.filter(
    (task) => task.status === 'completed'
  ).length;

  return (
    <section className="container dashboard-page">
      {location.state?.message && (
        <div className="alert alert-success" role="status">
          {location.state.message}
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

          {tasks.length === 0 ? (
            <div className="empty-tasks">
              <h2>No tasks yet</h2>
              <p>You haven't created any tasks.</p>
            </div>
          ) : (
            <div className="row g-3">
              {tasks.map((task) => (
                <div className="col-12 col-md-6" key={task.id}>
                  <TaskCard task={task} />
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