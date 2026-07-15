import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import RoomsCatalog from './pages/RoomsCatalog';
import MyBookings from './pages/MyBookings';
import AdminPanel from './pages/AdminPanel';
import AuthModal from './components/AuthModal';

const AppContent = () => {
  const { user, loading } = useAuth();
  const [activeTab, setActiveTab] = useState('rooms'); // 'rooms' | 'bookings' | 'admin'
  const [showAuthModal, setShowAuthModal] = useState(false);

  // If the user logs out, make sure we revert to rooms catalog
  React.useEffect(() => {
    if (!user && activeTab !== 'rooms') {
      setActiveTab('rooms');
    }
  }, [user]);

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        height: '100vh',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#f2f4f9',
        color: 'var(--text-muted)'
      }}>
        <div style={{
          border: '4px solid rgba(255, 90, 34, 0.1)',
          borderLeftColor: 'var(--color-primary)',
          borderRadius: '50%',
          width: '32px',
          height: '32px',
          animation: 'spin 1s linear infinite',
          marginRight: '12px'
        }} />
        <span>Loading travel inventory...</span>
        <style>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  const handleTabChange = (tab) => {
    if (!user && (tab === 'bookings' || tab === 'admin')) {
      setShowAuthModal(true);
    } else {
      setActiveTab(tab);
    }
  };

  const handleBookTrigger = (onSuccessTrigger) => {
    if (!user) {
      setShowAuthModal(true);
      return false;
    }
    return true;
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: '#f2f4f9' }}>
      <div className="container" style={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <Navbar activeTab={activeTab} setActiveTab={handleTabChange} onLoginClick={() => setShowAuthModal(true)} />
        
        <main style={{ flexGrow: 1 }}>
          {activeTab === 'rooms' && (
            <RoomsCatalog 
              onBookTrigger={handleBookTrigger} 
              onLoginTrigger={() => setShowAuthModal(true)} 
            />
          )}
          {activeTab === 'bookings' && user && <MyBookings />}
          {activeTab === 'admin' && user?.role === 'admin' && <AdminPanel />}
        </main>
      </div>

      {showAuthModal && (
        <AuthModal onClose={() => setShowAuthModal(false)} />
      )}
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
