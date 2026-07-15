import React from 'react';
import { useAuth } from '../context/AuthContext';
import { LogOutIcon, ShieldIcon, CalendarIcon, BuildingIcon } from './Icons';

const Navbar = ({ activeTab, setActiveTab, onLoginClick }) => {
  const { user, logout } = useAuth();

  return (
    <nav className="glass-panel" style={{
      borderRadius: '0 0 var(--radius-lg) var(--radius-lg)',
      borderTop: 'none',
      borderLeft: 'none',
      borderRight: 'none',
      marginBottom: '0px', 
      padding: '16px 0px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      backgroundColor: 'transparent',
      boxShadow: 'none',
      borderBottom: '1px solid rgba(255,255,255,0.15)',
      position: 'relative',
      zIndex: 110,
    }}>
      {/* Logo resembling Stayrelax */}
      <div style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }} onClick={() => setActiveTab('rooms')}>
        <span style={{ fontSize: '1.6rem', fontWeight: 900, color: '#fff', display: 'flex', alignItems: 'center', letterSpacing: '-0.02em' }}>
          <span style={{
            backgroundColor: 'var(--color-secondary)',
            color: '#fff',
            borderRadius: '10px',
            width: '34px',
            height: '34px',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.2rem',
            fontWeight: 900,
            marginRight: '6px',
            boxShadow: '0 2px 6px rgba(0, 0, 0, 0.15)'
          }}>SR</span>
          <span>Stay<span style={{ color: '#ffb366', fontWeight: 500 }}>relax</span></span>
        </span>
      </div>

      {/* Nav Buttons */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <button
          className="btn"
          onClick={() => setActiveTab('rooms')}
          style={{
            background: 'transparent',
            color: activeTab === 'rooms' ? '#fff' : 'rgba(255,255,255,0.75)',
            borderBottom: activeTab === 'rooms' ? '3px solid var(--color-secondary)' : '3px solid transparent',
            borderRadius: 0,
            padding: '8px 4px'
          }}
        >
          Hotels & Stays
        </button>

        <button
          className="btn"
          onClick={() => setActiveTab('bookings')}
          style={{
            background: 'transparent',
            color: activeTab === 'bookings' ? '#fff' : 'rgba(255,255,255,0.75)',
            borderBottom: activeTab === 'bookings' ? '3px solid var(--color-secondary)' : '3px solid transparent',
            borderRadius: 0,
            padding: '8px 4px'
          }}
        >
          My Bookings
        </button>

        {user && user.role === 'admin' && (
          <button
            className="btn"
            onClick={() => setActiveTab('admin')}
            style={{
              background: 'transparent',
              color: activeTab === 'admin' ? '#fff' : 'rgba(255,255,255,0.75)',
              borderBottom: activeTab === 'admin' ? '3px solid var(--color-secondary)' : '3px solid transparent',
              borderRadius: 0,
              padding: '8px 4px'
            }}
          >
            Admin Panel
          </button>
        )}

        <div style={{
          height: '20px',
          width: '1px',
          backgroundColor: 'rgba(255, 255, 255, 0.25)',
          margin: '0 8px'
        }} />

        {user ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', color: '#fff' }}>
              <span style={{ fontSize: '0.85rem', fontWeight: 700 }}>{user.name}</span>
              <span style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.75)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                {user.role}
              </span>
            </div>

            <button
              onClick={logout}
              style={{
                background: 'rgba(255, 255, 255, 0.15)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                borderRadius: '8px',
                padding: '8px 10px',
                color: '#fff',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                transition: 'var(--transition-smooth)'
              }}
              onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.25)'}
              onMouseOut={(e) => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)'}
              title="Log Out"
            >
              <LogOutIcon className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <button
            className="btn"
            onClick={onLoginClick}
            style={{
              background: 'var(--color-secondary)',
              color: '#ffffff',
              padding: '8px 20px',
              borderRadius: '20px',
              fontSize: '0.85rem',
              fontWeight: 800,
              boxShadow: '0 4px 10px rgba(0,0,0,0.08)'
            }}
          >
            LOGIN / SIGNUP
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
