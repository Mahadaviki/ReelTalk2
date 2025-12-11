import React from 'react';
import { FaFilm, FaHome, FaStar, FaThumbsUp, FaEnvelope, FaInstagram, FaFacebook, FaTwitter, FaYoutube, FaArrowRight } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          {/* Logo & Description */}
          <div className="footer-logo">
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1rem' }}>
              <FaFilm style={{ fontSize: '2rem', color: '#FF3E00' }} />
              <h3>ReelTalk</h3>
            </div>
            <p style={{ opacity: 0.8, lineHeight: 1.6 }}>
              Your premier destination for honest movie reviews, trailers, and personalized recommendations. 
              Discover your next favorite film with our expert-curated content.
            </p>
          </div>
          
          {/* Quick Links */}
          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li>
                <a href="/">
                  <FaHome /> Home
                </a>
              </li>
              <li>
                <a href="/reviews">
                  <FaStar /> Movie Reviews
                </a>
              </li>
              <li>
                <a href="/recommendations">
                  <FaThumbsUp /> Recommendations
                </a>
              </li>
              <li>
                <a href="/contact">
                  <FaEnvelope /> Contact Us
                </a>
              </li>
            </ul>
          </div>
          
          {/* Social Media */}
          <div className="footer-social">
            <h4>Follow Us</h4>
            <p style={{ opacity: 0.8, marginBottom: '1.5rem' }}>
              Stay updated with the latest movie reviews and industry insights.
            </p>
            <div className="social-icons">
              <a 
                href="https://instagram.com/syakalmahadaviki" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="social-icon instagram"
                aria-label="Instagram"
              >
                <FaInstagram />
              </a>
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="social-icon facebook"
                aria-label="Facebook"
              >
                <FaFacebook />
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="social-icon twitter"
                aria-label="Twitter"
              >
                <FaTwitter />
              </a>
              <a 
                href="https://youtube.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="social-icon youtube"
                aria-label="YouTube"
              >
                <FaYoutube />
              </a>
            </div>
            
            {/* Instagram Highlight */}
            <div style={{ 
              marginTop: '2rem', 
              padding: '1rem', 
              background: 'rgba(255, 255, 255, 0.05)', 
              borderRadius: '10px',
              border: '1px solid rgba(255, 62, 0, 0.2)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '0.5rem' }}>
                <FaInstagram style={{ color: '#FF3E00' }} />
                <strong>Instagram Highlight</strong>
              </div>
              <p style={{ fontSize: '0.9rem', opacity: 0.8, marginBottom: '0.5rem' }}>
                Behind-the-scenes & daily movie updates
              </p>
              <a 
                href="https://instagram.com/syakalmahadaviki" 
                target="_blank" 
                rel="noopener noreferrer"
                style={{ 
                  color: '#FF3E00', 
                  textDecoration: 'none',
                  fontSize: '0.9rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '5px'
                }}
              >
                @syakalmahadaviki <FaArrowRight />
              </a>
            </div>
          </div>
        </div>
        
        {/* Copyright */}
        <div className="footer-bottom">
          <p>
            &copy; {currentYear} ReelTalk. All rights reserved. | 
            <span style={{ marginLeft: '10px', color: '#FF3E00' }}>
              Made with ❤️ for movie lovers
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;