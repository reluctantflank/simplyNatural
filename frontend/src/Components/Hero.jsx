/** @format */

import React from 'react';
import { Link } from 'react-router-dom';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <h1 className="hero-title">Welcome To Simply Natural</h1>
        <p className="hero-subtitle">Let's Bring the Spring to Your Home</p>
        <Link to="/shop" className="btn btn-primary hero-btn">
          Shop Now
        </Link>
      </div>
    </section>
  );
};

export default Hero;
