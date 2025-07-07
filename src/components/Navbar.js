import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaBars, FaTimes, FaPaw } from 'react-icons/fa';
import '../styles/Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  
  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [location]);
  
  // Add scroll effect
  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 50;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [scrolled]);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
    
    // Prevent background scrolling when menu is open
    if (!isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  };

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      const nav = document.querySelector('.navbar');
      const menuButton = document.querySelector('.menu-icon');
      
      if (isOpen && !nav.contains(event.target) && !menuButton.contains(event.target)) {
        setIsOpen(false);
        document.body.style.overflow = 'unset';
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  // Get the current path to set active link
  const getActiveLink = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        <Link to="/" className="navbar-logo" onClick={() => window.scrollTo(0, 0)}>
          <FaPaw className="navbar-icon" />
          PawCare
        </Link>
        
        <div className="menu-icon" onClick={toggleMenu} aria-label="Toggle menu">
          {isOpen ? <FaTimes /> : <FaBars />}
        </div>
        
        <ul className={`nav-menu ${isOpen ? 'active' : ''}`}>
          <li className="nav-item">
            <Link 
              to="/" 
              className={`nav-links ${getActiveLink('/')}`}
              onClick={() => window.scrollTo(0, 0)}
            >
              Home
            </Link>
          </li>
          <li className="nav-item">
            <Link 
              to="/pets" 
              className={`nav-links ${getActiveLink('/pets')}`}
            >
              Pet Care
            </Link>
          </li>
          <li className="nav-item">
            <Link 
              to="/diet" 
              className={`nav-links ${getActiveLink('/diet')}`}
            >
              Diet Guide
            </Link>
          </li>
          <li className="nav-item">
            <Link 
              to="/health" 
              className={`nav-links ${getActiveLink('/health')}`}
            >
              Health Tips
            </Link>
          </li>
          <li className="nav-item">
            <Link 
              to="/contact" 
              className={`nav-links ${getActiveLink('/contact')}`}
            >
              Contact
            </Link>
          </li>
          <li className="nav-item cta-button">
            <Link 
              to="/contact" 
              className="nav-links cta"
              onClick={() => window.scrollTo(0, 0)}
            >
              Get Help Now
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
