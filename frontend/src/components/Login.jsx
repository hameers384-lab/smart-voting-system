import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { login } from '../services/authService';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const { login: authLogin } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await login(formData.email, formData.password);
      const token = res.data.accessToken.replace('Bearer ', ''); 
      authLogin(token, res.data.refreshToken);
      navigate('/dashboard');
    } catch {
      setError('Invalid credentials. Please try again.');
    }
  };

  return (
    <div className="auth-shell">
      <section className="auth-hero">
        <p className="eyebrow">Digital Ballot</p>
        <h1>Vote with clarity, confidence, and control.</h1>
        <p>
          A redesigned election portal for secure access, live candidate
          standings, and simple voter actions.
        </p>
        <div className="auth-stats">
          <span>Secure session</span>
          <span>Live totals</span>
          <span>Admin tools</span>
        </div>
      </section>

      <section className="auth-card">
        <div className="form-header">
          <p className="eyebrow">Welcome back</p>
          <h2>Sign in</h2>
        </div>
        {error && <p className="error">{error}</p>}
        <form onSubmit={handleSubmit} className="form-stack">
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
              placeholder="Enter password"
              required
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            />
          </label>
          <button type="submit" className="btn-primary">Secure Login</button>
        </form>
        <p className="form-link">
          New user? <Link to="/register">Create Account</Link>
        </p>
      </section>
    </div>
  );
};

export default Login;
