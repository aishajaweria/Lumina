import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingCart, ArrowLeft, Shield, Truck, RefreshCw } from 'lucide-react';
import Button from '../components/Button';
import { products } from '../data/mockProducts';
import './ProductDetails.css';

const ProductDetails = ({ onAddToCart }) => {
  const { id } = useParams();
  const product = products.find(p => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="container" style={{ paddingTop: '120px', textAlign: 'center' }}>
        <h2>Product not found</h2>
        <Link to="/catalog">
          <Button variant="secondary" className="mt-4">Back to Catalog</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="product-details-page animate-fade-in">
      <div className="container">
        <Link to="/catalog" className="back-link">
          <ArrowLeft size={16} /> Back to Catalog
        </Link>

        <div className="product-details-container">
          {/* Image Section */}
          <div className="product-image-section glass-panel">
            <img src={product.image} alt={product.name} className="detail-image" />
          </div>

          {/* Info Section */}
          <div className="product-info-section">
            <div className="product-meta">
              <span className="product-category">{product.category}</span>
              <h1 className="detail-title">{product.name}</h1>
              <div className="detail-price">${product.price.toFixed(2)}</div>
            </div>

            <p className="detail-description">{product.description}</p>

            <div className="add-to-cart-section">
              <Button 
                variant="primary" 
                size="lg" 
                className="w-full add-btn"
                onClick={() => onAddToCart(product)}
              >
                <ShoppingCart size={20} /> Add to Cart
              </Button>
            </div>

            <div className="product-features">
              <div className="feature">
                <Truck className="feature-icon" size={24} />
                <div>
                  <h4>Free Shipping</h4>
                  <p>On orders over $100</p>
                </div>
              </div>
              <div className="feature">
                <RefreshCw className="feature-icon" size={24} />
                <div>
                  <h4>30-Day Returns</h4>
                  <p>Hassle-free return policy</p>
                </div>
              </div>
              <div className="feature">
                <Shield className="feature-icon" size={24} />
                <div>
                  <h4>1-Year Warranty</h4>
                  <p>Guaranteed quality</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
