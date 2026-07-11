/** @format */

import React from 'react';
import './About.css';

const About = () => {
  return (
		<div className="about-page">
			<div className="page-header">
				<div className="container">
					<h1>About Us</h1>
					<p>Learn more about Simply Natural</p>
				</div>
			</div>

			<div className="container">
				<section className="about-intro">
					<div className="about-grid">
						<div className="about-image-large">
							<img
								src="https://img.freepik.com/free-photo/pothos-plant-pot-bench_53876-133197.jpg?semt=ais_hybrid&w=740&q=80"
								alt="Plant store"
							/>
						</div>
						<div className="about-text-large">
							<h2>We Work Hard To Provide You The Best Quality Plants</h2>
							<p>
								Simply Natural was founded with a simple mission: to bring the
								beauty and tranquility of nature into every home. We believe
								that plants are more than just decoration—they're living
								companions that improve our well-being and connect us to the
								natural world.
							</p>
							<p>
								Our carefully curated collection features plants and cacti from
								around the world, each selected for its beauty, resilience, and
								ability to thrive in indoor environments. Whether you're a
								seasoned plant parent or just beginning your green journey,
								we're here to help you find the perfect plant for your space.
							</p>
						</div>
					</div>
				</section>

				<section className="mission-section">
					<h2 className="section-title">Our Mission</h2>
					<div className="mission-cards">
						<div className="mission-card">
							<div className="mission-icon">🌱</div>
							<h3>Quality First</h3>
							<p>
								We source only the healthiest, highest-quality plants from
								trusted growers.
							</p>
						</div>
						<div className="mission-card">
							<div className="mission-icon">💚</div>
							<h3>Customer Care</h3>
							<p>
								Expert guidance and support to help your plants thrive at every
								stage.
							</p>
						</div>
						<div className="mission-card">
							<div className="mission-icon">🌍</div>
							<h3>Sustainability</h3>
							<p>
								Committed to eco-friendly practices and sustainable plant
								cultivation.
							</p>
						</div>
					</div>
				</section>

				<section className="values-section">
					<div className="values-content">
						<div className="values-text">
							<h2>Why Choose Simply Natural?</h2>
							<ul className="values-list">
								<li>✓ Hand-selected, premium quality plants</li>
								<li>✓ Expert care instructions with every purchase</li>
								<li>✓ Sustainable and eco-friendly practices</li>
								<li>✓ Fast and secure shipping</li>
								<li>✓ 30-day health guarantee</li>
								<li>✓ Dedicated customer support</li>
							</ul>
						</div>
						<div className="values-image">
							<img
								src="https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=600"
								alt="Plant care"
							/>
						</div>
					</div>
				</section>
			</div>
		</div>
	);
};

export default About;
