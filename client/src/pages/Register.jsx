import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (form.password !== form.confirmPassword) {
      return setError('Passwords do not match!');
    }
    if (form.password.length < 6) {
      return setError('Password must be at least 6 characters');
    }

    setLoading(true);
    try {
      const { data } = await axios.post('/api/auth/register', {
        name: form.name,
        email: form.email,
        password: form.password,
      });
      login(data);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Try again.');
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
          <h4 className="text-white fw-bold">Create Account</h4>
          <p className="text-secondary">Join MenZone today — it's free!</p>
        </div>

        <div className="card border-0 p-4" style={{ background: '#16213e', borderRadius: '16px' }}>
          {error && (
            <div className="alert alert-danger py-2 text-center">
              <i className="bi bi-exclamation-circle me-2"></i>{error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            {[
              { label: 'Full Name', name: 'name', type: 'text', icon: 'bi-person', placeholder: 'John Doe' },
              { label: 'Email Address', name: 'email', type: 'email', icon: 'bi-envelope', placeholder: 'you@example.com' },
              { label: 'Password', name: 'password', type: 'password', icon: 'bi-lock', placeholder: 'Min. 6 characters' },
              { label: 'Confirm Password', name: 'confirmPassword', type: 'password', icon: 'bi-lock-fill', placeholder: 'Repeat password' },
            ].map((field) => (
              <div className="mb-3" key={field.name}>
                <label className="form-label text-secondary">{field.label}</label>
                <div className="input-group">
                  <span className="input-group-text" style={{ background: '#0f3460', border: '1px solid #333', color: '#aaa' }}>
                    <i className={`bi ${field.icon}`}></i>
                  </span>
                  <input
                    type={field.type}
                    name={field.name}
                    className="form-control"
                    placeholder={field.placeholder}
                    value={form[field.name]}
                    onChange={handleChange}
                    required
                    style={{ background: '#0f3460', border: '1px solid #333', color: 'white' }}
                  />
                </div>
              </div>
            ))}

            <button
              type="submit"
              className="btn w-100 text-white fw-bold py-2 mt-2"
              style={{ background: '#e94560', borderRadius: '30px' }}
              disabled={loading}
            >
              {loading ? (
                <><span className="spinner-border spinner-border-sm me-2"></span>Creating account...</>
              ) : (
                <><i className="bi bi-person-plus me-2"></i>Create Account</>
              )}
            </button>
          </form>

          <p className="text-center text-secondary mt-3 mb-0">
            Already have an account?{' '}
            <Link to="/login" style={{ color: '#e94560' }}>Login here</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
