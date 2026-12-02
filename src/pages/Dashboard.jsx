function Dashboard({ user }) {
  return (
    <section className="container py-4">
      <h1>My Tasks</h1>
      <p>Welcome, {user.username}!</p>
    </section>
  );
}

export default Dashboard;