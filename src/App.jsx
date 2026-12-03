import { useState, useEffect } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from 'react-router-dom';

import api from './api/axios';
import NavBar from './components/NavBar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Register from './pages/Register';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import CreateTask from './pages/CreateTask';
import EditTask from './pages/EditTask';

function App() {
  const [user, setUser] = useState(() => {
    const token = localStorage.getItem('token');
    const username = localStorage.getItem('username');

    if (token && username) {
      return { username };
    }

    return null;
  });

  const [message, setMessage] = useState('');

  const handleLogin = (data) => {
    localStorage.setItem('token', data.token);
    localStorage.setItem('username', data.username);

    setUser({ username: data.username });
    setMessage('');
  };

  const clearUser = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    setUser(null);
  };

  const handleLogout = async () => {
    try {
      await api.post('logout/');
      setMessage('You have successfully logged out.');
    } catch {
      setMessage('Signed out locally. Server logout could not be confirmed.');
    } finally {
      clearUser();
    }
  };

  useEffect(() => {
    const interceptor = api.interceptors.response.use(
      (response) => response,
      (error) => {
        if (
          error.response?.status === 401 &&
          localStorage.getItem('token')
        ) {
          clearUser();
          setMessage('Your session is invalid. Please log in again.');
        }

        return Promise.reject(error);
      }
    );

    return () => {
      api.interceptors.response.eject(interceptor);
    };
  }, []);

  return (
    <BrowserRouter>
      <NavBar user={user} onLogout={handleLogout} />

      <main>
        {message && (
          <div className="container mt-3">
            <div
              className="alert alert-info alert-dismissible"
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
          </div>
        )}

        <Routes>
          <Route
            path="/"
            element={user ? <Navigate to="/dashboard" /> : <Home />}
          />

          <Route
            path="/login"
            element={
              user ? (
                <Navigate to="/dashboard" />
              ) : (
                <Login onLogin={handleLogin} />
              )
            }
          />

          <Route
            path="/register"
            element={
              user ? (
                <Navigate to="/dashboard" />
              ) : (
                <Register onLogin={handleLogin} />
              )
            }
          />

          <Route
            path="/dashboard"
            element={
              user ? (
                <Dashboard user={user} />
              ) : (
                <Navigate to="/login" />
              )
            }
          />

          <Route
            path="/tasks/create"
            element={
              user ? <CreateTask /> : <Navigate to="/login" />
            }
          />

          <Route
            path="/tasks/:id/edit"
            element={
              user ? <EditTask /> : <Navigate to="/login" />
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer />
    </BrowserRouter>
  );
}

export default App;