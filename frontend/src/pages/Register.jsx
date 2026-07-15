import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { MailIcon, LockIcon, InfoIcon, BuildingIcon, UsersIcon } from '../components/Icons';

const Register = ({ onNavigateToLogin }) => {
  const { register } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      setLoading(false);
      return;
    }

    try {
      await register(name, email, password, role);
    } catch (err) {
      setError(err.message || 'Registration failed.');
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
        maxWidth: '440px',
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
          Create Account
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '32px' }}>
          Join us to start reserving rooms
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
          {/* Full Name */}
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
          <div className="form-group">
            <label className="form-label">
              <LockIcon className="w-4 h-4" style={{ display: 'inline', verticalAlign: 'text-top', marginRight: '6px' }} />
              Password
            </label>
            <input
              type="password"
              className="input-field"
              placeholder="At least 6 characters"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {/* Role Choice (Convenient for seeding/testing local app) */}
          <div className="form-group" style={{ marginBottom: '28px' }}>
            <label className="form-label">Account Role</label>
            <select
              className="input-field"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              style={{ appearance: 'none', backgroundImage: 'none' }}
            >
              <option value="user" style={{ backgroundColor: 'var(--bg-secondary)', color: '#fff' }}>Standard User</option>
              <option value="admin" style={{ backgroundColor: 'var(--bg-secondary)', color: '#fff' }}>Administrator</option>
            </select>
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: '100%', padding: '12px', fontSize: '1rem', marginBottom: '24px' }}
            disabled={loading}
          >
            {loading ? 'Creating Account...' : 'Sign Up'}
          </button>
        </form>

        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          Already have an account?{' '}
          <span
            onClick={onNavigateToLogin}
            style={{ color: 'var(--color-primary-light)', cursor: 'pointer', fontWeight: 600 }}
          >
            Sign in
          </span>
        </p>
      </div>
    </div>
  );
};

export default Register;
