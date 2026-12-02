import { Link } from 'react-router-dom';
import '../styles/Home.css';

function Home() {
  return (
    <section className="home-page">
      <div className="container text-center">
        <h1>Be Organised with Tasky</h1>

        <p>
          Manage your tasks, deadlines and priorities in one place.
        </p>

        <div className="d-flex flex-wrap justify-content-center gap-3">
          <Link to="/register" className="btn tasky-button">
            Get Started
          </Link>

          <Link to="/login" className="btn tasky-outline-button">
            Login
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Home;