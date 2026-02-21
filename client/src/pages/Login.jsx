import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { data } = await axios.post('/api/auth/login', form);
      login(data);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ background: '#1a1a2e', minHeight: '100vh', color: 'white' }}
      className="d-flex align-items-center justify-content-center py-5">
      <div className="w-100" style={{ maxWidth: '420px', padding: '0 16px' }}>
        <div className="text-center mb-4">
          <h2 className="fw-black" style={{ color: '#e94560' }}>
            <i className="bi bi-bag-heart-fill me-2"></i>MenZone
          </h2>
          <h4 className="text-white fw-bold">Welcome Back!</h4>
          <p className="text-secondary">Login to your account</p>
        </div>

        <div className="card border-0 p-4" style={{ background: '#16213e', borderRadius: '16px' }}>
          {error && (
            <div className="alert alert-danger py-2 text-center" role="alert">
              <i className="bi bi-exclamation-circle me-2"></i>{error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label text-secondary">Email Address</label>
              <div className="input-group">
                <span className="input-group-text" style={{ background: '#0f3460', border: '1px solid #333', color: '#aaa' }}>
                  <i className="bi bi-envelope"></i>
                </span>
                <input
                  type="email"
                  name="email"
                  className="form-control"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                  style={{ background: '#0f3460', border: '1px solid #333', color: 'white' }}
                />
              </div>
            </div>

            <div className="mb-4">
              <label className="form-label text-secondary">Password</label>
              <div className="input-group">
                <span className="input-group-text" style={{ background: '#0f3460', border: '1px solid #333', color: '#aaa' }}>
                  <i className="bi bi-lock"></i>
                </span>
                <input
                  type="password"
                  name="password"
                  className="form-control"
                  placeholder="Enter your password"
                  value={form.password}
                  onChange={handleChange}
                  required
                  style={{ background: '#0f3460', border: '1px solid #333', color: 'white' }}
                />
              </div>
            </div>

            <button
              type="submit"
              className="btn w-100 text-white fw-bold py-2"
              style={{ background: '#e94560', borderRadius: '30px' }}
              disabled={loading}
            >
              {loading ? (
                <><span className="spinner-border spinner-border-sm me-2"></span>Logging in...</>
              ) : (
                <><i className="bi bi-box-arrow-in-right me-2"></i>Login</>
              )}
            </button>
          </form>

          <p className="text-center text-secondary mt-3 mb-0">
            Don't have an account?{' '}
            <Link to="/register" style={{ color: '#e94560' }}>Register here</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
