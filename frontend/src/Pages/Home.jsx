/** @format */

import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Hero from '../Components/Hero';
import ProductCard from '../Components/ProductCard';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);

  useEffect(() => {
    axios
      .get('http://localhost:5000/api/products')
      .then((res) => {
        const featured = res.data.filter(p => p.isFeatured).slice(0, 6);
        setFeaturedProducts(featured);
      })
      .catch((err) => console.log(err));
  }, []);

  return (
		<div className="home">
			<Hero />

			<section className="section featured-section">
				<div className="container">
					<h2 className="section-title">Featured Plants</h2>
					<p className="section-subtitle">
						Handpicked selection of our best plants
					</p>

					<div className="products-grid">
						{featuredProducts.map((product) => (
							<ProductCard key={product._id} product={product} />
						))}
					</div>

					<div style={{ textAlign: "center", marginTop: "40px" }}>
						<Link to="/shop" className="btn btn-primary">
							View All Products
						</Link>
					</div>
				</div>
			</section>

			<section className="section categories-section">
				<div className="container">
					<h2 className="section-title">Shop By Category</h2>
					<div className="categories-grid">
						<Link to="/shop?category=Plants" className="category-card">
							<img
								src="https://img.freepik.com/premium-photo/closeup-monstera-obliqua-peruvian-known-his-leafs-with-lage-holes-rare-tropical-house-plant_1040474-11715.jpg?semt=ais_hybrid&w=740&q=80"
								alt="Plants"
							/>
							<div className="category-overlay">
								<h3>Plants</h3>
							</div>
						</Link>
						<Link to="/shop?category=Cactus" className="category-card">
							<img
								src="https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600"
								alt="Cactus"
							/>
							<div className="category-overlay">
								<h3>Cactus</h3>
							</div>
						</Link>
					</div>
				</div>
			</section>

			<section className="section about-preview">
				<div className="container">
					<div className="about-content">
						<div className="about-text">
							<h2>For People Who Love Plants</h2>
							<p>
								We believe that surrounding yourself with plants makes you a
								happier person. That's why we're dedicated to bringing you the
								finest selection of indoor and outdoor plants, along with expert
								care tips.
							</p>
							<Link to="/about" className="btn btn-primary">
								Learn More About Us
							</Link>
						</div>
						<div className="about-image">
							<img
								src="https://wallpapershome.com/images/pages/pic_h/27320.jpg"
								alt="About us"
							/>
						</div>
					</div>
				</div>
			</section>
		</div>
	);
};

export default Home;
