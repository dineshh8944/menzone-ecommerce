import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const { data } = await axios.get('/api/products');
        setFeaturedProducts(data.slice(0, 8));
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  return (
    <div style={{ background: '#1a1a2e', minHeight: '100vh', color: 'white' }}>
      {/* HERO */}
      <section style={{
        background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
        padding: '80px 0',
        borderBottom: '3px solid #e94560'
      }}>
        <div className="container text-center">
          <span className="badge mb-3 px-3 py-2" style={{ background: '#e94560', fontSize: '0.9rem' }}>
            🔥 New Collection 2024
          </span>
          <h1 className="display-3 fw-black mb-3">
            Train Hard.<br />
            <span style={{ color: '#e94560' }}>Look Sharp.</span>
          </h1>
          <p className="lead text-secondary mb-4 mx-auto" style={{ maxWidth: '500px' }}>
            Premium gym wear, football gear & men's essentials — all in one place.
          </p>
          <div className="d-flex justify-content-center gap-3 flex-wrap">
            <Link to="/products" className="btn btn-lg text-white fw-bold px-5" style={{ background: '#e94560', borderRadius: '30px' }}>
              Shop Now <i className="bi bi-arrow-right ms-2"></i>
            </Link>
            <Link to="/products?category=gym" className="btn btn-lg btn-outline-light px-5 fw-bold" style={{ borderRadius: '30px' }}>
              Browse Gym Gear
            </Link>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="py-5">
        <div className="container">
          <h2 className="fw-bold text-center mb-4">Shop by Category</h2>
          <div className="row g-4">
            {[
              { label: 'Gym Wear & Equipment', icon: '💪', cat: 'gym', color: '#ff6b35', desc: 'Tank tops, shorts, dumbbells & more' },
              { label: 'Football Gear', icon: '⚽', cat: 'football', color: '#4caf50', desc: 'Jerseys, boots, balls & accessories' },
              { label: "Men's Essentials", icon: '🩲', cat: 'essentials', color: '#2196f3', desc: 'Boxers, tees & daily essentials' },
            ].map((cat) => (
              <div className="col-md-4" key={cat.cat}>
                <Link to={`/products?category=${cat.cat}`} className="text-decoration-none">
                  <div className="card border-0 text-center p-4 h-100"
                    style={{ background: '#16213e', borderRadius: '16px', borderLeft: `4px solid ${cat.color}`, transition: 'transform 0.2s' }}
                    onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.03)'}
                    onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                  >
                    <div style={{ fontSize: '3rem' }}>{cat.icon}</div>
                    <h5 className="text-white fw-bold mt-2">{cat.label}</h5>
                    <p className="text-secondary small">{cat.desc}</p>
                    <span className="badge" style={{ background: cat.color }}>Shop Now →</span>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="py-5" style={{ background: '#16213e' }}>
        <div className="container">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2 className="fw-bold mb-0">Featured Products</h2>
            <Link to="/products" className="btn btn-sm btn-outline-light">View All →</Link>
          </div>

          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border" style={{ color: '#e94560' }}></div>
              <p className="text-secondary mt-2">Loading products...</p>
            </div>
          ) : (
            <div className="row">
              {featuredProducts.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* WHY US */}
      <section className="py-5">
        <div className="container">
          <h2 className="fw-bold text-center mb-4">Why MenZone?</h2>
          <div className="row g-4 text-center">
            {[
              { icon: 'bi-truck', title: 'Free Delivery', desc: 'On orders above ₹999', color: '#e94560' },
              { icon: 'bi-shield-check', title: 'Genuine Products', desc: '100% authentic brands', color: '#4caf50' },
              { icon: 'bi-arrow-counterclockwise', title: 'Easy Returns', desc: '7-day return policy', color: '#2196f3' },
              { icon: 'bi-headset', title: '24/7 Support', desc: 'Always here to help', color: '#ff6b35' },
            ].map((f) => (
              <div className="col-sm-6 col-md-3" key={f.title}>
                <div className="p-4 rounded-3" style={{ background: '#16213e' }}>
                  <i className={`bi ${f.icon} fs-1`} style={{ color: f.color }}></i>
                  <h6 className="text-white fw-bold mt-2">{f.title}</h6>
                  <p className="text-secondary small mb-0">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
