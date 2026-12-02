import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import '../styles/Auth.css';

function Register({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirm, setPasswordConfirm] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrors({});

    if (password !== passwordConfirm) {
      setErrors({
        password_confirm: ['Passwords do not match.'],
      });
      return;
    }

    setLoading(true);

    try {
      await api.post('register/', {
        username,
        password,
        password_confirm: passwordConfirm,
      });

      try {
        const response = await api.post('login/', {
          username,
          password,
        });

        onLogin(response.data);

        navigate('/dashboard', {
          state: {
            message: 'Registration successful. Welcome to Tasky!',
          },
        });
      } catch {
        navigate('/login', {
          state: {
            message: 'Registration successful. Please log in.',
          },
        });
      }
    } catch (error) {
      setErrors(
        error.response?.data || {
          general: ['Something went wrong. Please try again.'],
        }
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="auth-page">
      <div className="auth-form">
        <h1>Create an Account</h1>

        <form onSubmit={handleSubmit}>
          {Object.entries(errors).map(([field, messages]) => (
            <div className="alert alert-danger" role="alert" key={field}>
              {Array.isArray(messages) ? messages.join(' ') : messages}
            </div>
          ))}

          <div className="mb-3">
            <label htmlFor="username" className="form-label">
              Username
            </label>
            <input
              type="text"
              id="username"
              className="form-control"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              autoComplete="username"
              maxLength={150}
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="password" className="form-label">
              Password
            </label>
            <input
              type="password"
              id="password"
              className="form-control"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="new-password"
              minLength={8}
              required
            />
            <div className="form-text">
              Your password must contain at least 8 characters.
            </div>
          </div>

          <div className="mb-3">
            <label htmlFor="passwordConfirm" className="form-label">
              Confirm Password
            </label>
            <input
              type="password"
              id="passwordConfirm"
              className="form-control"
              value={passwordConfirm}
              onChange={(event) => setPasswordConfirm(event.target.value)}
              autoComplete="new-password"
              required
            />
          </div>

          <button
            type="submit"
            className="btn tasky-button w-100"
            disabled={loading}
          >
            {loading ? 'Registering...' : 'Register'}
          </button>
        </form>

        <p className="auth-link">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </section>
  );
}

export default Register;