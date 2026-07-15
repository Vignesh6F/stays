import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { MailIcon, LockIcon, InfoIcon, XIcon, UsersIcon } from './Icons';

const AuthModal = ({ onClose }) => {
  const { login, register } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState('user');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isLogin) {
        await login(email, password);
      } else {
        if (password.length < 6) {
          setError('Password must be at least 6 characters.');
          setLoading(false);
          return;
        }
        await register(name, email, password, role);
      }
      onClose(); // Close modal on success
    } catch (err) {
      setError(err.message || 'Authentication failed. Please check your inputs.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(5, 5, 8, 0.75)',
      backdropFilter: 'blur(6px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      padding: '20px'
    }}>
      <div className="glass-panel animate-fade-in" style={{
        width: '100%',
        maxWidth: '420px',
        padding: '36px 30px',
        position: 'relative',
        textAlign: 'center'
      }}>
        {/* Close */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '16px',
            right: '16px',
            background: 'none',
            border: 'none',
            color: 'var(--text-light)',
            cursor: 'pointer',
            padding: '4px'
          }}
        >
          <XIcon className="w-6 h-6" />
        </button>

        <h2 style={{ fontSize: '1.6rem', fontWeight: 800, marginBottom: '24px', color: '#1a1a1a' }}>
          {isLogin ? 'Sign In' : 'Create Account'}
        </h2>

        {error && (
          <div style={{
            background: 'rgba(255, 63, 26, 0.08)',
            border: '1px solid rgba(255, 63, 26, 0.2)',
            borderRadius: '8px',
            padding: '12px 16px',
            color: 'var(--color-accent)',
            fontSize: '0.85rem',
            marginBottom: '20px',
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
          {!isLogin && (
            <div className="form-group">
              <label className="form-label">
                <UsersIcon className="w-4 h-4" style={{ display: 'inline', verticalAlign: 'text-top', marginRight: '6px' }} />
                Full Name
              </label>
              <input
                type="text"
                className="input-field"
                placeholder="John Doe"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
          )}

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

          <div className="form-group" style={{ marginBottom: isLogin ? '24px' : '20px' }}>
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

          {!isLogin && (
            <div className="form-group" style={{ marginBottom: '24px' }}>
              <label className="form-label">Account Role</label>
              <select
                className="input-field"
                value={role}
                onChange={(e) => setRole(e.target.value)}
              >
                <option value="user">Standard User</option>
                <option value="admin">Administrator</option>
              </select>
            </div>
          )}

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: '100%', padding: '12px', fontSize: '1rem', marginBottom: '20px' }}
            disabled={loading}
          >
            {loading ? 'Processing...' : isLogin ? 'Login' : 'Sign Up'}
          </button>
        </form>

        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          {isLogin ? "Don't have an account?" : 'Already have an account?'}{' '}
          <span
            onClick={() => {
              setIsLogin(!isLogin);
              setError('');
            }}
            style={{ color: 'var(--color-primary)', cursor: 'pointer', fontWeight: 700 }}
          >
            {isLogin ? 'Register now' : 'Sign in'}
          </span>
        </p>

        {isLogin && (
          <div style={{
            marginTop: '24px',
            padding: '12px 16px',
            background: '#f7f9fc',
            border: '1px solid var(--border-color)',
            borderRadius: '8px',
            fontSize: '0.8rem',
            textAlign: 'left',
            color: 'var(--text-muted)'
          }}>
            <strong style={{ color: '#1a1a1a', display: 'block', marginBottom: '4px' }}>Demo Credentials:</strong>
            <div>• User: <code style={{ color: 'var(--color-primary)' }}>user@booking.com</code> / <code style={{ color: 'var(--text-muted)' }}>user123</code></div>
            <div>• Admin: <code style={{ color: 'var(--color-primary)' }}>admin@booking.com</code> / <code style={{ color: 'var(--text-muted)' }}>admin123</code></div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AuthModal;
