import React from 'react';
import { Link } from 'react-router-dom';
import { Globe, MessageCircle, Share2, Video, Mail, MapPin, Phone } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section brand-section">
          <h2>Antigravity</h2>
          <p>Experience the pinnacle of premium shopping. Elevating your lifestyle with curated collections and unparalleled design aesthetics.</p>
          <div className="social-links">
            <a href="#" className="social-icon" aria-label="Website"><Globe size={20} /></a>
            <a href="#" className="social-icon" aria-label="Chat"><MessageCircle size={20} /></a>
            <a href="#" className="social-icon" aria-label="Share"><Share2 size={20} /></a>
            <a href="#" className="social-icon" aria-label="Video"><Video size={20} /></a>
          </div>
        </div>

        <div className="footer-section links-section">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/catalog">Catalog</Link></li>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </div>

        <div className="footer-section links-section">
          <h3>Customer Care</h3>
          <ul>
            <li><a href="#">FAQ</a></li>
            <li><a href="#">Shipping & Returns</a></li>
            <li><a href="#">Terms & Conditions</a></li>
            <li><a href="#">Privacy Policy</a></li>
          </ul>
        </div>

        <div className="footer-section contact-section">
          <h3>Contact Us</h3>
          <div className="contact-info">
            <p><MapPin size={18} /> 123 Premium Avenue, NY 10001</p>
            <p><Phone size={18} /> +1 (800) 123-4567</p>
            <p><Mail size={18} /> support@antigravity.com</p>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <div className="footer-bottom-links">
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
          <a href="#">Sitemap</a>
        </div>
        <p>&copy; {new Date().getFullYear()} Antigravity. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
