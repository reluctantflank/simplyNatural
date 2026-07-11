/** @format */

import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3 className="footer-title">🌿 Simply Natural</h3>
            <p className="footer-text">
              Your one-stop shop for beautiful, healthy plants and cacti. 
              Bringing nature into your home since 2026.
            </p>
          </div>

          <div className="footer-section">
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/shop">Shop</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-heading">Categories</h4>
            <ul className="footer-links">
              <li><Link to="/shop?category=Plants">Plants</Link></li>
              <li><Link to="/shop?category=Cactus">Cactus</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-heading">Contact Us</h4>
            <ul className="footer-contact">
              <li>📍 1569 2nd Ave, New York, NY 10028</li>
              <li>📞 +123 456 7890</li>
              <li>✉️ info@simplynatural.com</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 Simply Natural. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
