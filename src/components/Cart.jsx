import React from 'react';
import { Link } from 'react-router-dom';
import { X, Trash2, Plus, Minus } from 'lucide-react';
import Button from './Button';
import './Cart.css';

const Cart = ({ cart, onClose }) => {
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <>
      <div className="cart-overlay animate-fade-in" onClick={onClose}></div>
      <div className="cart-drawer">
        <div className="cart-header">
          <h2>Your Cart ({cart.reduce((acc, item) => acc + item.quantity, 0)})</h2>
          <button className="close-btn" onClick={onClose} aria-label="Close cart">
            <X size={24} />
          </button>
        </div>

        <div className="cart-body">
          {cart.length === 0 ? (
            <div className="cart-empty">
              <p>Your cart is empty.</p>
              <Button variant="primary" onClick={onClose}>Continue Shopping</Button>
            </div>
          ) : (
            <div className="cart-items">
              {cart.map(item => (
                <div key={item.id} className="cart-item">
                  <img src={item.image} alt={item.name} className="cart-item-image" />
                  <div className="cart-item-details">
                    <h4 className="cart-item-title">{item.name}</h4>
                    <p className="cart-item-price">${item.price.toFixed(2)}</p>
                    <div className="cart-item-controls">
                      <div className="qty-control">
                        <button className="qty-btn" disabled><Minus size={14} /></button>
                        <span className="qty-value">{item.quantity}</span>
                        <button className="qty-btn" disabled><Plus size={14} /></button>
                      </div>
                      <button className="remove-btn" title="Remove"><Trash2 size={16} /></button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <div className="cart-footer">
            <div className="cart-subtotal">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <p className="cart-taxes">Taxes and shipping calculated at checkout</p>
            <Link to="/checkout" onClick={onClose} style={{ width: '100%' }}>
              <Button variant="primary" size="lg" className="w-full">
                Proceed to Checkout
              </Button>
            </Link>
          </div>
        )}
      </div>
    </>
  );
};

export default Cart;
