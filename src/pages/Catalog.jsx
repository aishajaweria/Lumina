import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products } from '../data/mockProducts';
import './Catalog.css';

const Catalog = ({ onAddToCart }) => {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const initialCategory = searchParams.get('category') || 'All';

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [sortBy, setSortBy] = useState('featured');

  const categories = ['All', ...new Set(products.map(p => p.category))];

  let filteredProducts = selectedCategory === 'All' 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  if (sortBy === 'price-low') {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-high') {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (sortBy === 'featured') {
    filteredProducts.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
  }

  return (
    <div className="catalog-page animate-fade-in">
      <div className="catalog-header glass-panel">
        <div className="container">
          <h1 className="catalog-title">Our Collection</h1>
          <p className="catalog-subtitle">Explore our premium selection of devices and accessories.</p>
        </div>
      </div>

      <div className="container catalog-container">
        <aside className="catalog-sidebar">
          <div className="filter-group">
            <h3 className="filter-title">Categories</h3>
            <ul className="category-list">
              {categories.map(cat => (
                <li key={cat}>
                  <button 
                    className={`category-btn ${selectedCategory === cat ? 'active' : ''}`}
                    onClick={() => setSelectedCategory(cat)}
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <main className="catalog-main">
          <div className="catalog-controls">
            <span className="results-count">Showing {filteredProducts.length} products</span>
            <div className="sort-control">
              <label htmlFor="sort">Sort by:</label>
              <select 
                id="sort" 
                className="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="products-grid">
              {filteredProducts.map((product, index) => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onAddToCart={onAddToCart} 
                  className={`animate-slide-up delay-${(index % 5 + 1) * 100}`}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h3>No products found</h3>
              <p>Try selecting a different category.</p>
              <button className="btn btn-secondary" onClick={() => setSelectedCategory('All')}>Clear Filters</button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Catalog;
