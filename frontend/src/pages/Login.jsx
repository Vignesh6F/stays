import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { MailIcon, LockIcon, InfoIcon, BuildingIcon } from '../components/Icons';

const Login = ({ onNavigateToRegister }) => {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(email, password);
    } catch (err) {
      setError(err.message || 'Invalid email or password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      display: 'flex',
      minHeight: '80vh',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }}>
      <div className="glass-panel animate-fade-in" style={{
        width: '100%',
        maxWidth: '420px',
        padding: '40px 30px',
        textAlign: 'center'
      }}>
        {/* Brand Logo */}
        <div style={{
          background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%)',
          width: '56px',
          height: '56px',
          borderRadius: '16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 20px auto',
          boxShadow: '0 8px 24px rgba(139, 92, 246, 0.4)'
        }}>
          <BuildingIcon className="w-8 h-8" style={{ color: '#fff' }} />
        </div>

        <h1 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '6px', color: '#fff' }}>
          Welcome Back
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '32px' }}>
          Sign in to manage and book workspace rooms
        </p>

        {error && (
          <div style={{
            background: 'rgba(244, 63, 94, 0.1)',
            border: '1px solid rgba(244, 63, 94, 0.3)',
            borderRadius: '8px',
            padding: '12px 16px',
            color: 'var(--color-accent)',
            fontSize: '0.85rem',
            marginBottom: '24px',
            textAlign: 'left',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            <InfoIcon className="w-5 h-5" style={{ flexShrink: 0 }} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ textAlign: 'left' }}>
          {/* Email */}
          <div className="form-group">
            <label className="form-label">
              <MailIcon className="w-4 h-4" style={{ display: 'inline', verticalAlign: 'text-top', marginRight: '6px' }} />
              Email Address
            </label>
            <input
              type="email"
              className="input-field"
              placeholder="name@company.com"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {/* Password */}
          <div className="form-group" style={{ marginBottom: '28px' }}>
            <label className="form-label">
              <LockIcon className="w-4 h-4" style={{ display: 'inline', verticalAlign: 'text-top', marginRight: '6px' }} />
              Password
            </label>
            <input
              type="password"
              className="input-field"
              placeholder="••••••••"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: '100%', padding: '12px', fontSize: '1rem', marginBottom: '24px' }}
            disabled={loading}
          >
            {loading ? 'Signing In...' : 'Sign In'}
          </button>
        </form>

        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          Don't have an account?{' '}
          <span
            onClick={onNavigateToRegister}
            style={{ color: 'var(--color-primary-light)', cursor: 'pointer', fontWeight: 600 }}
          >
            Create one
          </span>
        </p>

        {/* Demo Credentials Hint */}
        <div style={{
          marginTop: '32px',
          padding: '16px',
          background: 'rgba(255, 255, 255, 0.02)',
          border: '1px solid var(--border-glass)',
          borderRadius: '8px',
          fontSize: '0.8rem',
          textAlign: 'left',
          color: 'var(--text-muted)'
        }}>
          <span style={{ color: 'var(--text-main)', fontWeight: 600, display: 'block', marginBottom: '6px' }}>Quick Demo Accounts:</span>
          <div>• User: <code style={{ color: 'var(--color-secondary)' }}>user@booking.com</code> / <code style={{ color: 'var(--color-secondary)' }}>user123</code></div>
          <div style={{ marginTop: '4px' }}>• Admin: <code style={{ color: 'var(--color-primary-light)' }}>admin@booking.com</code> / <code style={{ color: 'var(--color-primary-light)' }}>admin123</code></div>
        </div>
      </div>
    </div>
  );
};

export default Login;
