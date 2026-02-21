import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [added, setAdded] = useState(false);
  const { addToCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await axios.get(`/api/products/${id}`);
        setProduct(data);
      } catch {
        navigate('/products');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = async () => {
    if (!user) return navigate('/login');
    const result = await addToCart(product._id);
    if (result.success) {
      setAdded(true);
      setTimeout(() => setAdded(false), 2500);
    }
  };

  if (loading) return (
    <div style={{ background: '#1a1a2e', minHeight: '100vh' }} className="d-flex align-items-center justify-content-center">
      <div className="spinner-border" style={{ color: '#e94560', width: '3rem', height: '3rem' }}></div>
    </div>
  );

  if (!product) return null;

  return (
    <div style={{ background: '#1a1a2e', minHeight: '100vh', color: 'white' }}>
      <div className="container py-5">
        <button onClick={() => navigate(-1)} className="btn btn-outline-light btn-sm mb-4">
          <i className="bi bi-arrow-left me-2"></i>Back
        </button>

        <div className="row g-5">
          <div className="col-md-5">
            <img
              src={product.image}
              alt={product.name}
              className="w-100 rounded-3"
              style={{ maxHeight: '450px', objectFit: 'cover' }}
              onError={e => e.target.src = 'https://via.placeholder.com/450'}
            />
          </div>
          <div className="col-md-7">
            <span className="badge mb-2" style={{ background: '#e94560' }}>{product.category}</span>
            <h2 className="fw-bold text-white">{product.name}</h2>

            <div className="mb-3">
              {[...Array(5)].map((_, i) => (
                <i key={i} className={`bi bi-star${i < Math.round(product.rating) ? '-fill' : ''} me-1`}
                  style={{ color: '#ffd700' }}></i>
              ))}
              <span className="text-secondary ms-2">({product.rating} / 5)</span>
            </div>

            <h3 className="fw-black mb-3" style={{ color: '#e94560' }}>₹{product.price.toLocaleString()}</h3>

            <p className="text-secondary mb-4" style={{ lineHeight: '1.7' }}>{product.description}</p>

            <div className="d-flex gap-2 align-items-center mb-4">
              <i className="bi bi-box-seam text-success"></i>
              <span className="text-secondary">
                {product.stock > 0 ? (
                  <span><span className="text-success fw-semibold">{product.stock} in stock</span> — Ready to ship</span>
                ) : (
                  <span className="text-danger fw-semibold">Out of stock</span>
                )}
              </span>
            </div>

            <div className="d-flex gap-3 flex-wrap">
              <button
                className="btn px-5 py-2 text-white fw-bold"
                style={{ background: added ? '#4caf50' : '#e94560', borderRadius: '30px', minWidth: '200px' }}
                onClick={handleAddToCart}
                disabled={product.stock === 0}
              >
                {added ? (
                  <><i className="bi bi-check-circle me-2"></i>Added to Cart!</>
                ) : (
                  <><i className="bi bi-cart-plus me-2"></i>Add to Cart</>
                )}
              </button>

              <button
                className="btn btn-outline-light px-4 py-2 fw-semibold"
                style={{ borderRadius: '30px' }}
                onClick={() => navigate('/cart')}
              >
                <i className="bi bi-cart3 me-2"></i>View Cart
              </button>
            </div>

            <hr style={{ borderColor: '#333', marginTop: '2rem' }} />
            <div className="d-flex gap-4 text-secondary small">
              <span><i className="bi bi-truck me-1 text-success"></i>Free delivery on ₹999+</span>
              <span><i className="bi bi-arrow-counterclockwise me-1 text-info"></i>7-day returns</span>
              <span><i className="bi bi-shield-check me-1 text-warning"></i>Genuine product</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
