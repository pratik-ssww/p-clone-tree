import React from 'react';
import { ShoppingBag } from 'lucide-react';
import './ProductCard.css';

const ProductCard = ({ image, title, description, price }) => {
  return (
    <div className="product-card glass-card">
      <div className="product-image-container">
        <img src={image} alt={title} className="product-image" />
      </div>
      <div className="product-info">
        <h3 className="product-title">{title}</h3>
        <p className="product-description text-muted">{description}</p>
        <div className="product-bottom">
          <span className="product-price">Rs. {price}/-</span>
          <button className="btn-icon" aria-label="Add to cart">
            <ShoppingBag size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
