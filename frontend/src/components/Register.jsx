import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { register } from '../services/authService';

const Register = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', mobile: '' });
  const navigate = useNavigate();
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await register({ ...formData, mobile: Number(formData.mobile) });
      alert('Account created successfully! Please login.');
      navigate('/login');
    } catch (err) {
      const msg = err.response?.data?.message || err.response?.data?.error || 'Registration failed';
      setError(typeof msg === 'object' ? JSON.stringify(msg) : msg);
    }
  };

  return (
    <div className="auth-shell">
      <section className="auth-hero">
        <p className="eyebrow">Voter Registration</p>
        <h1>Create your election access profile.</h1>
        <p>
          Join the voting portal with a clean profile setup and continue to the
          secure dashboard once approved by the system.
        </p>
        <div className="auth-stats">
          <span>Fast setup</span>
          <span>Protected account</span>
          <span>Mobile ready</span>
        </div>
      </section>

      <section className="auth-card">
        <div className="form-header">
          <p className="eyebrow">Get started</p>
          <h2>Create Account</h2>
        </div>
        {error && <p className="error">{error}</p>}
        <form onSubmit={handleSubmit} className="form-stack">
          <label>
            Full name
            <input
              type="text"
              placeholder="Your name"
              required
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </label>
          <label>
            Email address
            <input
              type="email"
              placeholder="you@example.com"
              required
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </label>
          <label>
            Password
            <input
              type="password"
              placeholder="Create password"
              required
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            />
          </label>
          <label>
            Mobile number
            <input
              type="number"
              placeholder="Mobile number"
              required
              onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
            />
          </label>
          <button type="submit" className="btn-primary">Register Now</button>
        </form>
        <p className="form-link">
          Already have an account? <Link to="/login">Login Here</Link>
        </p>
      </section>
    </div>
  );
};

export default Register;
