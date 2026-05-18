import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';
import Button from '../components/Button';
import './Checkout.css';

const Checkout = ({ cart, onClearCart }) => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = subtotal > 100 ? 0 : 15;
  const taxes = subtotal * 0.08;
  const total = subtotal + shipping + taxes;

  if (cart.length === 0 && !isSuccess) {
    return (
      <div className="checkout-empty animate-fade-in">
        <div className="container" style={{ textAlign: 'center', paddingTop: '120px' }}>
          <h2>Your cart is empty</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '20px' }}>Add some items before checking out.</p>
          <Link to="/catalog">
            <Button variant="primary">Return to Shop</Button>
          </Link>
        </div>
      </div>
    );
  }

  if (isSuccess) {
    return (
      <div className="checkout-success animate-fade-in">
        <div className="container" style={{ textAlign: 'center', paddingTop: '120px' }}>
          <CheckCircle size={80} color="var(--success)" style={{ marginBottom: '20px' }} />
          <h2>Order Confirmed!</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '30px' }}>
            Thank you for your purchase. Your order number is #{Math.floor(Math.random() * 1000000)}.
          </p>
          <Link to="/catalog">
            <Button variant="primary">Continue Shopping</Button>
          </Link>
        </div>
      </div>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
    } else {
      setIsSubmitting(true);
      // Simulate API call
      setTimeout(() => {
        setIsSubmitting(false);
        setIsSuccess(true);
        onClearCart();
      }, 1500);
    }
  };

  return (
    <div className="checkout-page animate-fade-in">
      <div className="container checkout-container">
        <div className="checkout-form-section">
          <h1 className="checkout-title">Checkout</h1>
          
          <div className="checkout-steps">
            <div className={`step ${step >= 1 ? 'active' : ''}`}>1. Shipping</div>
            <div className="step-divider"></div>
            <div className={`step ${step >= 2 ? 'active' : ''}`}>2. Payment</div>
            <div className="step-divider"></div>
            <div className={`step ${step >= 3 ? 'active' : ''}`}>3. Review</div>
          </div>

          <form className="checkout-form glass-panel" onSubmit={handleSubmit}>
            {step === 1 && (
              <div className="form-step animate-fade-in">
                <h3>Shipping Information</h3>
                <div className="form-grid">
                  <div className="form-group">
                    <label>First Name</label>
                    <input type="text" required placeholder="John" />
                  </div>
                  <div className="form-group">
                    <label>Last Name</label>
                    <input type="text" required placeholder="Doe" />
                  </div>
                  <div className="form-group full-width">
                    <label>Address</label>
                    <input type="text" required placeholder="123 Main St" />
                  </div>
                  <div className="form-group">
                    <label>City</label>
                    <input type="text" required placeholder="New York" />
                  </div>
                  <div className="form-group">
                    <label>Zip Code</label>
                    <input type="text" required placeholder="10001" />
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="form-step animate-fade-in">
                <h3>Payment Details</h3>
                <div className="form-grid">
                  <div className="form-group full-width">
                    <label>Name on Card</label>
                    <input type="text" required placeholder="John Doe" />
                  </div>
                  <div className="form-group full-width">
                    <label>Card Number</label>
                    <input type="text" required placeholder="0000 0000 0000 0000" />
                  </div>
                  <div className="form-group">
                    <label>Expiry Date</label>
                    <input type="text" required placeholder="MM/YY" />
                  </div>
                  <div className="form-group">
                    <label>CVC</label>
                    <input type="text" required placeholder="123" />
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="form-step animate-fade-in">
                <h3>Review Order</h3>
                <p>Please review your items and total before placing the order.</p>
                <div className="review-items">
                  {cart.map(item => (
                    <div key={item.id} className="review-item">
                      <span>{item.quantity}x {item.name}</span>
                      <span>${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="form-actions">
              {step > 1 && (
                <Button type="button" variant="secondary" onClick={() => setStep(step - 1)}>
                  Back
                </Button>
              )}
              <Button type="submit" variant="primary" disabled={isSubmitting}>
                {isSubmitting ? 'Processing...' : step === 3 ? 'Place Order' : 'Continue'}
              </Button>
            </div>
          </form>
        </div>

        <aside className="checkout-summary glass-panel">
          <h3>Order Summary</h3>
          <div className="summary-items">
            {cart.map(item => (
              <div key={item.id} className="summary-item">
                <img src={item.image} alt={item.name} className="summary-img" />
                <div className="summary-info">
                  <h4>{item.name}</h4>
                  <p>Qty: {item.quantity}</p>
                </div>
                <span className="summary-price">${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          
          <div className="summary-totals">
            <div className="total-row">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="total-row">
              <span>Shipping</span>
              <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
            </div>
            <div className="total-row">
              <span>Estimated Tax</span>
              <span>${taxes.toFixed(2)}</span>
            </div>
            <div className="total-row grand-total">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Checkout;
