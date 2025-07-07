import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Home.css';

const Home = () => {
  return (
    <div className="home">
      <div className="hero">
        <div className="hero-content">
          <h1>Your Pet's Health is Our Priority</h1>
          <p>Discover expert advice on pet care, diet, and health management</p>
          <Link to="/pets" className="cta-button">Explore Pets</Link>
        </div>
      </div>

      <section className="features">
        <h2>Why Choose PawCare?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <i className="fas fa-paw"></i>
            <h3>Expert Care Guides</h3>
            <p>Comprehensive guides for all your pet care needs</p>
          </div>
          <div className="feature-card">
            <i className="fas fa-utensils"></i>
            <h3>Diet Plans</h3>
            <p>Customized diet plans for different pets</p>
          </div>
          <div className="feature-card">
            <i className="fas fa-heartbeat"></i>
            <h3>Health Tips</h3>
            <p>Keep your pets healthy with our expert advice</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
