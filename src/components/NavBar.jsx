import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import '../styles/NavBar.css';

function NavBar({ user, onLogout }) {
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);

    try {
      await onLogout();
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <nav className="navbar navbar-expand-md navbar-dark tasky-navbar">
      <div className="container">
        <Link className="navbar-brand" to={user ? '/dashboard' : '/'}>
          Tasky
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#taskyNavigation"
          aria-controls="taskyNavigation"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="taskyNavigation">
          <div className="navbar-nav ms-auto">
            {user ? (
              <>
                <NavLink className="nav-link" to="/dashboard">
                  Dashboard
                </NavLink>

                <span className="navbar-text tasky-username">
                  {user.username}
                </span>

                <button
                  type="button"
                  className="nav-link logout-button"
                  onClick={handleLogout}
                  disabled={loggingOut}
                >
                  {loggingOut ? 'Logging out...' : 'Logout'}
                </button>
              </>
            ) : (
              <>
                <NavLink className="nav-link" to="/">
                  Home
                </NavLink>

                <NavLink className="nav-link" to="/login">
                  Login
                </NavLink>

                <NavLink className="nav-link" to="/register">
                  Register
                </NavLink>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default NavBar;