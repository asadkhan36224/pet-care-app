import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import PetCare from './components/PetCare';
import DietGuide from './components/DietGuide';
import HealthTips from './components/HealthTips';
import Contact from './components/Contact';
import Chatbot from './components/Chatbot';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/pets" element={<PetCare />} />
            <Route path="/diet" element={<DietGuide />} />
            <Route path="/health" element={<HealthTips />} />
            <Route path="/contact" element={<Contact />} />
            {/* Add a catch-all route for 404 pages */}
            <Route path="*" element={
              <div className="not-found" style={{
                minHeight: '60vh', 
                display: 'flex', 
                flexDirection: 'column', 
                justifyContent: 'center', 
                alignItems: 'center',
                textAlign: 'center',
                padding: '40px 20px'
              }}>
                <h1>404 - Page Not Found</h1>
                <p>Sorry, the page you're looking for doesn't exist or has been moved.</p>
                <a href="/" className="btn" style={{marginTop: '20px'}}>Back to Home</a>
              </div>
            } />
          </Routes>
        </main>
        <Chatbot />
        
        {/* Footer */}
        <footer className="site-footer">
          <div className="container">
            <div className="footer-content">
              <div className="footer-section">
                <h3>About PawCare</h3>
                <p>Your trusted source for pet care information, helping pet owners provide the best care for their furry, feathered, and scaled friends.</p>
              </div>
              <div className="footer-section">
                <h3>Quick Links</h3>
                <ul>
                  <li><a href="/">Home</a></li>
                  <li><a href="/pets">Pet Care</a></li>
                  <li><a href="/diet">Diet Guide</a></li>
                  <li><a href="/health">Health Tips</a></li>
                  <li><a href="/contact">Contact Us</a></li>
                </ul>
              </div>
              <div className="footer-section">
                <h3>Contact Info</h3>
                <p><i className="fas fa-map-marker-alt"></i> 123 Pet Care Ave, New York, NY 10001</p>
                <p><i className="fas fa-phone"></i> +1 (555) 123-4567</p>
                <p><i className="fas fa-envelope"></i> info@pawcare.com</p>
              </div>
              <div className="footer-section">
                <h3>Follow Us</h3>
                <div className="social-links">
                  <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"><i className="fab fa-facebook-f"></i></a>
                  <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"><i className="fab fa-twitter"></i></a>
                  <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"><i className="fab fa-instagram"></i></a>
                  <a href="https://youtube.com" target="_blank" rel="noopener noreferrer"><i className="fab fa-youtube"></i></a>
                </div>
              </div>
            </div>
            <div className="footer-bottom">
              <p>&copy; {new Date().getFullYear()} PawCare. All rights reserved.</p>
              <div className="footer-links">
                <a href="/privacy">Privacy Policy</a>
                <span>|</span>
                <a href="/terms">Terms of Service</a>
                <span>|</span>
                <a href="/sitemap">Sitemap</a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
