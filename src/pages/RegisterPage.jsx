import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import './AuthPages.css';

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: '',
    email: '',
    password: '',
    password_confirm: '',
  });
  const [errors, setErrors] = useState({});
  const [generalError, setGeneralError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    // Clear field-specific error when user types
    if (errors[e.target.name]) {
      setErrors((prev) => ({ ...prev, [e.target.name]: null }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setGeneralError('');

    // Client-side validation
    if (form.password !== form.password_confirm) {
      setErrors({ password_confirm: 'Passwords do not match.' });
      return;
    }

    setLoading(true);

    try {
      await register(form);
      navigate('/onboarding', { replace: true });
    } catch (err) {
      const data = err.response?.data;
      if (data && typeof data === 'object') {
        // DRF returns field-specific errors
        const fieldErrors = {};
        let hasFieldErrors = false;
        for (const [key, value] of Object.entries(data)) {
          if (Array.isArray(value)) {
            fieldErrors[key] = value.join(' ');
            hasFieldErrors = true;
          }
        }
        if (hasFieldErrors) {
          setErrors(fieldErrors);
        } else {
          setGeneralError(data.detail || data.error || 'Registration failed.');
        }
      } else {
        setGeneralError('Something went wrong. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card animate-scale-in">
        {/* Logo */}
        <div className="auth-logo">
          <div className="auth-logo-icon">W</div>
          <h1 className="auth-logo-text">WhatToWatch</h1>
        </div>

        <p className="auth-tagline">Create your account</p>

        {generalError && <div className="auth-error">{generalError}</div>}

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="auth-field">
            <label htmlFor="reg-username" className="auth-label">
              Username
            </label>
            <input
              id="reg-username"
              type="text"
              name="username"
              className="input-pill"
              placeholder="cinephile42"
              value={form.username}
              onChange={handleChange}
              required
              autoComplete="username"
            />
            {errors.username && (
              <span className="auth-field-error">{errors.username}</span>
            )}
          </div>

          <div className="auth-field">
            <label htmlFor="reg-email" className="auth-label">
              Email
            </label>
            <input
              id="reg-email"
              type="email"
              name="email"
              className="input-pill"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
              required
              autoComplete="email"
            />
            {errors.email && (
              <span className="auth-field-error">{errors.email}</span>
            )}
          </div>

          <div className="auth-field">
            <label htmlFor="reg-password" className="auth-label">
              Password
            </label>
            <input
              id="reg-password"
              type="password"
              name="password"
              className="input-pill"
              placeholder="••••••••"
              value={form.password}
              onChange={handleChange}
              required
              minLength={8}
              autoComplete="new-password"
            />
            {errors.password && (
              <span className="auth-field-error">{errors.password}</span>
            )}
          </div>

          <div className="auth-field">
            <label htmlFor="reg-confirm" className="auth-label">
              Confirm Password
            </label>
            <input
              id="reg-confirm"
              type="password"
              name="password_confirm"
              className="input-pill"
              placeholder="••••••••"
              value={form.password_confirm}
              onChange={handleChange}
              required
              minLength={8}
              autoComplete="new-password"
            />
            {errors.password_confirm && (
              <span className="auth-field-error">
                {errors.password_confirm}
              </span>
            )}
          </div>

          <button
            type="submit"
            className="btn btn-primary auth-submit"
            disabled={loading}
            id="register-submit"
          >
            {loading ? 'Creating account…' : 'Create Account'}
          </button>
        </form>

        <p className="auth-switch">
          Already have an account?{' '}
          <Link to="/login" className="auth-switch-link">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}
