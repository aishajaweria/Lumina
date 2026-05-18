import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import Button from '../components/Button';
import { products } from '../data/mockProducts';
import './Home.css';

const Home = ({ onAddToCart }) => {
  const featuredProducts = products.filter(p => p.featured);

  return (
    <div className="home-page animate-fade-in">
      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-container">
          <div className="hero-content">
            <h1 className="hero-title animate-slide-up">
              Discover <span className="text-gradient">Extraordinary</span> Products
            </h1>
            <p className="hero-subtitle animate-slide-up delay-100">
              Elevate your lifestyle with our curated collection of premium electronics, smart home devices, and minimalist accessories.
            </p>
            <div className="hero-actions animate-slide-up delay-200">
              <Link to="/catalog">
                <Button variant="primary" size="lg">
                  Shop Now <ArrowRight size={20} />
                </Button>
              </Link>
              <Link to="/about">
                <Button variant="secondary" size="lg">
                  Our Story
                </Button>
              </Link>
            </div>
          </div>
          <div className="hero-image-wrapper animate-slide-right delay-300">
            <div className="hero-image-glow"></div>
            <img 
              src="https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=800&q=80" 
              alt="Premium Headphones" 
              className="hero-image"
            />
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="featured-section">
        <div className="container">
          <div className="section-header animate-slide-up">
            <h2 className="section-title">Featured Collection</h2>
            <Link to="/catalog" className="view-all-link">
              View All <ArrowRight size={16} />
            </Link>
          </div>
          
          <div className="products-grid">
            {featuredProducts.map((product, index) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onAddToCart={onAddToCart}
                className={`animate-slide-up delay-${(index % 5 + 1) * 100}`}
              />
            ))}
          </div>
        </div>
      </section>
      
      {/* Category Highlights */}
      <section className="categories-section">
        <div className="container">
           <div className="category-banners">
              <div className="category-banner banner-dark">
                 <h3>Smart Home</h3>
                 <p>Automate your living space</p>
                 <Link to="/catalog?category=Smart Home" className="banner-link">Explore</Link>
              </div>
              <div className="category-banner banner-accent">
                 <h3>Audio Setup</h3>
                 <p>Immersive soundscapes</p>
                 <Link to="/catalog?category=Electronics" className="banner-link">Explore</Link>
              </div>
           </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
