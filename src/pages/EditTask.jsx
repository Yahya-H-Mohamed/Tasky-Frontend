import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api/axios';
import TaskForm from '../components/TaskForm';

function EditTask() {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    due_date: '',
    priority: 'medium',
    category: 'personal',
    status: 'todo',
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [fetchError, setFetchError] = useState('');

  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTask = async () => {
      try {
        const response = await api.get(`tasks/${id}/`);
        const task = response.data;

        setFormData({
          title: task.title,
          description: task.description,
          due_date: task.due_date,
          priority: task.priority,
          category: task.category,
          status: task.status,
        });
      } catch (error) {
        if (error.response?.status === 404) {
          setFetchError('Task not found.');
        } else {
          setFetchError('Unable to load task. Please try again.');
        }
      } finally {
        setFetching(false);
      }
    };

    fetchTask();
  }, [id]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrors({});

    if (!formData.title.trim()) {
      setErrors({
        title: ['Please enter a task title.'],
      });
      return;
    }

    setLoading(true);

    try {
      await api.put(`tasks/${id}/`, formData);

      navigate('/dashboard', {
        state: {
          message: 'Task updated successfully.',
        },
      });
    } catch (error) {
      setErrors(
        error.response?.data || {
          general: ['Unable to update task. Please try again.'],
        }
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="container task-form-page">
      <h1>Edit Task</h1>

      {fetching ? (
        <p role="status">Loading task...</p>
      ) : fetchError ? (
        <>
          <div className="alert alert-danger" role="alert">
            {fetchError}
          </div>

          <button
            type="button"
            className="btn tasky-outline-button"
            onClick={() => navigate('/dashboard')}
          >
            Back to Dashboard
          </button>
        </>
      ) : (
        <TaskForm
          formData={formData}
          setFormData={setFormData}
          handleSubmit={handleSubmit}
          errors={errors}
          loading={loading}
          buttonText="Save Changes"
          onCancel={() => navigate('/dashboard')}
        />
      )}
    </section>
  );
}

export default EditTask;