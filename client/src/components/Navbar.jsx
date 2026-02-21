import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar navbar-expand-lg sticky-top" style={{ background: '#1a1a2e', borderBottom: '2px solid #e94560' }}>
      <div className="container">
        {/* Brand */}
        <Link className="navbar-brand fw-bold fs-4" to="/" style={{ color: '#e94560' }}>
          <i className="bi bi-bag-heart-fill me-2"></i>MenZone
        </Link>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navMenu"
          style={{ borderColor: '#e94560' }}>
          <span className="navbar-toggler-icon" style={{ filter: 'invert(1)' }}></span>
        </button>

        <div className="collapse navbar-collapse" id="navMenu">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link text-white" to="/">Home</Link>
            </li>
            <li className="nav-item dropdown">
              <a className="nav-link dropdown-toggle text-white" href="#" role="button" data-bs-toggle="dropdown">
                Products
              </a>
              <ul className="dropdown-menu" style={{ background: '#16213e', border: '1px solid #e94560' }}>
                <li><Link className="dropdown-item text-white" to="/products">All Products</Link></li>
                <li><Link className="dropdown-item text-white" to="/products?category=gym">💪 Gym</Link></li>
                <li><Link className="dropdown-item text-white" to="/products?category=football">⚽ Football</Link></li>
                <li><Link className="dropdown-item text-white" to="/products?category=essentials">🩲 Essentials</Link></li>
              </ul>
            </li>
          </ul>

          <div className="d-flex align-items-center gap-3">
            {/* Cart */}
            <Link to="/cart" className="btn btn-outline-light position-relative">
              <i className="bi bi-cart3 fs-5"></i>
              {cartCount > 0 && (
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill"
                  style={{ background: '#e94560' }}>
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Auth */}
            {user ? (
              <div className="dropdown">
                <button className="btn text-white dropdown-toggle" data-bs-toggle="dropdown">
                  <i className="bi bi-person-circle me-1"></i>{user.name}
                </button>
                <ul className="dropdown-menu dropdown-menu-end" style={{ background: '#16213e', border: '1px solid #e94560' }}>
                  <li><span className="dropdown-item text-secondary small">{user.email}</span></li>
                  <li><hr className="dropdown-divider border-secondary" /></li>
                  <li>
                    <button className="dropdown-item text-danger" onClick={handleLogout}>
                      <i className="bi bi-box-arrow-right me-2"></i>Logout
                    </button>
                  </li>
                </ul>
              </div>
            ) : (
              <div className="d-flex gap-2">
                <Link to="/login" className="btn btn-outline-light btn-sm">Login</Link>
                <Link to="/register" className="btn btn-sm text-white" style={{ background: '#e94560' }}>Register</Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
