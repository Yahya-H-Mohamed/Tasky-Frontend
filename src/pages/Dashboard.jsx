import { useLocation } from 'react-router-dom';

function Dashboard({ user }) {
  const location = useLocation();

  return (
    <section className="container py-4">
      {location.state?.message && (
        <div className="alert alert-success" role="status">
          {location.state.message}
        </div>
      )}

      <h1>My Tasks</h1>
      <p>Welcome, {user.username}!</p>
    </section>
  );
}

export default Dashboard;