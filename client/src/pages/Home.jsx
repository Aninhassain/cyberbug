import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to Arena Store</h1>
          <p>Your secure e-commerce platform for learning web security</p>
          <Link to="/products" className="cta-button">
            Browse Products
          </Link>
        </div>
      </section>
      
      <section className="features">
        <h2>Why Arena Store?</h2>
        <div className="feature-grid">
          <div className="feature-card">
            <h3>Secure Foundation</h3>
            <p>Built with security best practices from the ground up</p>
          </div>
          <div className="feature-card">
            <h3>Learning Platform</h3>
            <p>Designed for hands-on security education</p>
          </div>
          <div className="feature-card">
            <h3>Modern Stack</h3>
            <p>Built with React, Node.js, and modern databases</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
