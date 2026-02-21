import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [adding, setAdding] = useState(false);
  const [added, setAdded] = useState(false);

  const handleAddToCart = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    setAdding(true);
    const result = await addToCart(product._id);
    setAdding(false);
    if (result.success) {
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    }
  };

  const categoryColors = {
    gym: '#ff6b35',
    football: '#4caf50',
    essentials: '#2196f3',
  };

  const categoryIcons = {
    gym: '💪',
    football: '⚽',
    essentials: '🩲',
  };

  return (
    <div className="col-sm-6 col-md-4 col-lg-3 mb-4">
      <div className="card h-100 border-0 shadow-sm"
        style={{ background: '#16213e', borderRadius: '12px', overflow: 'hidden', transition: 'transform 0.2s' }}
        onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-4px)'}
        onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
      >
        {/* Product Image */}
        <div style={{ position: 'relative', height: '220px', overflow: 'hidden' }}>
          <img
            src={product.image}
            alt={product.name}
            className="w-100 h-100"
            style={{ objectFit: 'cover' }}
            onError={e => e.target.src = 'https://via.placeholder.com/300x220?text=Product'}
          />
          {/* Category badge */}
          <span className="badge position-absolute top-0 start-0 m-2"
            style={{ background: categoryColors[product.category] || '#888', fontSize: '0.75rem' }}>
            {categoryIcons[product.category]} {product.category}
          </span>
          {/* Stock badge */}
          {product.stock < 5 && (
            <span className="badge bg-danger position-absolute top-0 end-0 m-2">Low Stock</span>
          )}
        </div>

        <div className="card-body d-flex flex-column p-3">
          <h6 className="card-title text-white fw-semibold mb-1" style={{ fontSize: '0.95rem' }}>
            {product.name}
          </h6>

          {/* Rating */}
          <div className="mb-2">
            {[...Array(5)].map((_, i) => (
              <i key={i}
                className={`bi bi-star${i < Math.round(product.rating) ? '-fill' : ''} me-1`}
                style={{ color: '#ffd700', fontSize: '0.75rem' }}
              ></i>
            ))}
            <small className="text-secondary">({product.rating})</small>
          </div>

          <p className="text-secondary small mb-2" style={{ fontSize: '0.8rem', lineHeight: '1.4' }}>
            {product.description.substring(0, 60)}...
          </p>

          <div className="mt-auto">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <span className="fw-bold fs-5" style={{ color: '#e94560' }}>₹{product.price.toLocaleString()}</span>
              <small className="text-secondary">{product.stock} left</small>
            </div>

            <div className="d-flex gap-2">
              <Link to={`/products/${product._id}`} className="btn btn-outline-secondary btn-sm flex-shrink-0">
                <i className="bi bi-eye"></i>
              </Link>
              <button
                className="btn btn-sm w-100 text-white fw-semibold"
                style={{ background: added ? '#4caf50' : '#e94560', transition: 'background 0.3s' }}
                onClick={handleAddToCart}
                disabled={adding || product.stock === 0}
              >
                {adding ? (
                  <span className="spinner-border spinner-border-sm"></span>
                ) : added ? (
                  <><i className="bi bi-check-lg me-1"></i>Added!</>
                ) : (
                  <><i className="bi bi-cart-plus me-1"></i>Add to Cart</>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
