/** @format */

import React from 'react';
import { useCart } from '../context/cartContext.jsx';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const renderStars = (rating) => {
    return '⭐'.repeat(Math.floor(rating));
  };

  return (
    <div className="product-card">
      {product.isNew && <span className="badge-new">New</span>}
      <div className="product-image">
        <img src={product.image} alt={product.name} />
        <button 
          className="quick-add-btn"
          onClick={() => addToCart(product)}
        >
          Add to Cart
        </button>
      </div>
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-description">{product.shortDescription}</p>
        <div className="product-rating">
          <span className="stars">{renderStars(product.rating)}</span>
          <span className="reviews">({product.reviews})</span>
        </div>
        <div className="product-footer">
          <span className="product-price">${product.price}</span>
          <button 
            className="add-to-cart-btn"
            onClick={() => addToCart(product)}
          >
            🛒
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
