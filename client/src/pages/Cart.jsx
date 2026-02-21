import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Cart = () => {
  const { cartItems, cartTotal, updateQuantity, removeFromCart, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  if (!user) {
    return (
      <div style={{ background: '#1a1a2e', minHeight: '100vh', color: 'white' }}
        className="d-flex align-items-center justify-content-center">
        <div className="text-center">
          <div style={{ fontSize: '5rem' }}>🔐</div>
          <h3 className="mt-3">Please Login to view your cart</h3>
          <Link to="/login" className="btn mt-3 text-white px-5" style={{ background: '#e94560', borderRadius: '30px' }}>
            Login Now
          </Link>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div style={{ background: '#1a1a2e', minHeight: '100vh', color: 'white' }}
        className="d-flex align-items-center justify-content-center">
        <div className="text-center">
          <div style={{ fontSize: '5rem' }}>🛒</div>
          <h3 className="mt-3">Your cart is empty</h3>
          <p className="text-secondary">Add some products to get started!</p>
          <Link to="/products" className="btn mt-3 text-white px-5" style={{ background: '#e94560', borderRadius: '30px' }}>
            Shop Now
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div style={{ background: '#1a1a2e', minHeight: '100vh', color: 'white' }}>
      <div className="container py-5">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="fw-bold mb-0">🛒 My Cart ({cartItems.length} items)</h2>
          <button onClick={clearCart} className="btn btn-outline-danger btn-sm">
            <i className="bi bi-trash3 me-1"></i>Clear Cart
          </button>
        </div>

        <div className="row g-4">
          {/* Cart Items */}
          <div className="col-lg-8">
            {cartItems.map(({ product, quantity }) => (
              <div key={product._id} className="card border-0 mb-3 p-3"
                style={{ background: '#16213e', borderRadius: '12px' }}>
                <div className="d-flex align-items-center gap-3">
                  <img
                    src={product.image}
                    alt={product.name}
                    style={{ width: '90px', height: '90px', objectFit: 'cover', borderRadius: '8px' }}
                    onError={e => e.target.src = 'https://via.placeholder.com/90'}
                  />
                  <div className="flex-grow-1">
                    <h6 className="text-white fw-semibold mb-1">{product.name}</h6>
                    <span className="badge" style={{ background: '#e94560', fontSize: '0.7rem' }}>
                      {product.category}
                    </span>
                    <div className="fw-bold mt-1" style={{ color: '#e94560' }}>
                      ₹{product.price.toLocaleString()}
                    </div>
                  </div>

                  {/* Quantity Controls */}
                  <div className="d-flex align-items-center gap-2">
                    <button
                      className="btn btn-sm btn-outline-secondary"
                      onClick={() => updateQuantity(product._id, quantity - 1)}
                      style={{ width: '32px', height: '32px', padding: '0' }}
                    >−</button>
                    <span className="text-white fw-bold" style={{ minWidth: '24px', textAlign: 'center' }}>
                      {quantity}
                    </span>
                    <button
                      className="btn btn-sm btn-outline-secondary"
                      onClick={() => updateQuantity(product._id, quantity + 1)}
                      style={{ width: '32px', height: '32px', padding: '0' }}
                    >+</button>
                  </div>

                  {/* Item Total */}
                  <div className="text-end" style={{ minWidth: '90px' }}>
                    <div className="text-white fw-bold">₹{(product.price * quantity).toLocaleString()}</div>
                    <button
                      className="btn btn-sm btn-link text-danger p-0 mt-1"
                      onClick={() => removeFromCart(product._id)}
                    >
                      <i className="bi bi-trash3-fill"></i> Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="col-lg-4">
            <div className="card border-0 p-4 sticky-top" style={{ background: '#16213e', borderRadius: '12px', top: '80px' }}>
              <h5 className="text-white fw-bold mb-3">Order Summary</h5>
              <hr style={{ borderColor: '#333' }} />
              <div className="d-flex justify-content-between mb-2">
                <span className="text-secondary">Subtotal</span>
                <span className="text-white">₹{cartTotal.toLocaleString()}</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span className="text-secondary">Delivery</span>
                <span style={{ color: '#4caf50' }}>
                  {cartTotal >= 999 ? 'FREE' : '₹99'}
                </span>
              </div>
              <hr style={{ borderColor: '#333' }} />
              <div className="d-flex justify-content-between mb-4">
                <span className="text-white fw-bold fs-5">Total</span>
                <span className="fw-bold fs-5" style={{ color: '#e94560' }}>
                  ₹{(cartTotal + (cartTotal >= 999 ? 0 : 99)).toLocaleString()}
                </span>
              </div>

              {cartTotal < 999 && (
                <div className="alert alert-info p-2 text-center small mb-3"
                  style={{ background: '#0d3353', border: 'none', color: '#7ecfff', borderRadius: '8px' }}>
                  Add ₹{(999 - cartTotal).toLocaleString()} more for FREE delivery!
                </div>
              )}

              <button
                className="btn w-100 text-white fw-bold py-2"
                style={{ background: '#e94560', borderRadius: '30px', fontSize: '1.05rem' }}
                onClick={() => alert('🚧 Payment gateway coming soon!')}
              >
                <i className="bi bi-lock-fill me-2"></i>Checkout Securely
              </button>
              <Link to="/products" className="btn btn-outline-light w-100 mt-2" style={{ borderRadius: '30px' }}>
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
