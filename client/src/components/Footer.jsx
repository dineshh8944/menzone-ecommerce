import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer style={{ background: '#0f0f1a', borderTop: '2px solid #e94560', color: '#ccc' }} className="py-4 mt-auto">
      <div className="container">
        <div className="row">
          <div className="col-md-4 mb-3">
            <h5 className="fw-bold" style={{ color: '#e94560' }}>
              <i className="bi bi-bag-heart-fill me-2"></i>MenZone
            </h5>
            <p className="small">Your one-stop shop for gym gear, football equipment, and men's essentials.</p>
          </div>
          <div className="col-md-4 mb-3">
            <h6 className="text-white fw-semibold">Quick Links</h6>
            <ul className="list-unstyled small">
              <li><Link to="/products?category=gym" className="text-secondary text-decoration-none">💪 Gym Wear</Link></li>
              <li><Link to="/products?category=football" className="text-secondary text-decoration-none">⚽ Football</Link></li>
              <li><Link to="/products?category=essentials" className="text-secondary text-decoration-none">🩲 Essentials</Link></li>
            </ul>
          </div>
          <div className="col-md-4 mb-3">
            <h6 className="text-white fw-semibold">Account</h6>
            <ul className="list-unstyled small">
              <li><Link to="/login" className="text-secondary text-decoration-none">Login</Link></li>
              <li><Link to="/register" className="text-secondary text-decoration-none">Register</Link></li>
              <li><Link to="/cart" className="text-secondary text-decoration-none">My Cart</Link></li>
            </ul>
          </div>
        </div>
        <hr style={{ borderColor: '#333' }} />
        <p className="text-center small text-secondary mb-0">
          © 2024 MenZone. Built with ❤️ using React, Node.js & MongoDB
        </p>
      </div>
    </footer>
  );
};

export default Footer;
