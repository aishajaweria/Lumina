import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import Button from './Button';
import './ProductCard.css';

const ProductCard = ({ product, onAddToCart, className = '' }) => {
  return (
    <div className={`product-card glass-panel ${className || 'animate-fade-in'}`}>
      <Link to={`/product/${product.id}`} className="product-image-container">
        <img src={product.image} alt={product.name} className="product-image" loading="lazy" />
        <div className="product-overlay">
          <Button variant="primary" className="overlay-btn" onClick={(e) => {
            e.preventDefault();
            onAddToCart(product);
          }}>
            <ShoppingCart size={18} /> Quick Add
          </Button>
        </div>
      </Link>
      <div className="product-info">
        <div className="product-header">
          <span className="product-category">{product.category}</span>
          <span className="product-price">${product.price.toFixed(2)}</span>
        </div>
        <Link to={`/product/${product.id}`}>
          <h3 className="product-title">{product.name}</h3>
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;
