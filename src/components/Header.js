import React from 'react';
import { NavLink } from 'react-router-dom';
import { FaFilm, FaHome, FaStar, FaThumbsUp, FaEnvelope, FaCog, FaSun, FaMoon } from 'react-icons/fa';

const Header = ({ darkMode, toggleTheme }) => {
  return (
    <header>
      <div className="header-container">
        {/* Logo */}
        <NavLink to="/" className="logo">
          <FaFilm className="logo-icon" />
          <span className="logo-text">ReelTalk</span>
        </NavLink>
        
        {/* Navigation Center */}
        <nav className="nav-center">
          <ul className="nav-links">
            <li>
              <NavLink 
                to="/" 
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                <FaHome /> Home
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/reviews" 
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                <FaStar /> Reviews
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/recommendations" 
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                <FaThumbsUp /> Recommendations
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/contact" 
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                <FaEnvelope /> Contact
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/admin" 
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                <FaCog /> Admin
              </NavLink>
            </li>
            
            {/* Theme Toggle INLINE di Navbar */}
            <li className="theme-toggle-nav-item">
              <button 
                className="theme-toggle-nav-btn"
                onClick={toggleTheme}
                aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
              >
                {darkMode ? <FaSun /> : <FaMoon />}
                <span className="theme-toggle-text">
                  {darkMode ? 'Light' : 'Dark'}
                </span>
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;