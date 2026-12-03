import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import TaskForm from '../components/TaskForm';

function CreateTask() {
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

  const navigate = useNavigate();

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
      await api.post('tasks/', formData);

      navigate('/dashboard', {
        state: {
          message: 'Task created successfully.',
        },
      });
    } catch (error) {
      setErrors(
        error.response?.data || {
          general: ['Unable to create task. Please try again.'],
        }
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="container task-form-page">
      <h1>Create a Task</h1>

      <TaskForm
        formData={formData}
        setFormData={setFormData}
        handleSubmit={handleSubmit}
        errors={errors}
        loading={loading}
        buttonText="Create Task"
        onCancel={() => navigate('/dashboard')}
      />
    </section>
  );
}

export default CreateTask;