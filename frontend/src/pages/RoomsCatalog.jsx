import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import RoomCard from '../components/RoomCard';
import BookingModal from '../components/BookingModal';
import HotelInfoPage from './HotelInfoPage';
import { SearchIcon, UsersIcon, InfoIcon, CalendarIcon } from '../components/Icons';

const RoomsCatalog = ({ onBookTrigger, onLoginTrigger }) => {
  const [rooms, setRooms] = useState([]);
  const [search, setSearch] = useState('');
  const [capacity, setCapacity] = useState('2');
  const [checkIn, setCheckIn] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  });
  const [checkOut, setCheckOut] = useState(() => {
    const dayAfter = new Date();
    dayAfter.setDate(dayAfter.getDate() + 2);
    return dayAfter.toISOString().split('T')[0];
  });
  const [activeCategory, setActiveCategory] = useState('Beach Vacations');
  const [selectedRoomForBooking, setSelectedRoomForBooking] = useState(null);
  const [selectedRoomForDetails, setSelectedRoomForDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isDomestic, setIsDomestic] = useState(true);

  const categories = [
    'Beach Vacations',
    'Weekend Getaways',
    'Mountains Calling',
    'Stay Like Royals',
    'Indian Pilgrimages',
    'Party Destinations'
  ];

  const fetchRooms = async () => {
    setLoading(true);
    try {
      const data = await api.getRooms({
        search,
        capacity,
        category: activeCategory
      });
      setRooms(data);
    } catch (err) {
      setError('Failed to load properties.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRooms();
  }, [activeCategory]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchRooms();
  };

  const handleBookClick = (room) => {
    const isAllowed = onBookTrigger();
    if (isAllowed) {
      setSelectedRoomForBooking(room);
    }
  };

  const handleBookingSuccess = () => {
    setSelectedRoomForBooking(null);
    setSuccessMessage('Reservation completed successfully! Check details in "My Bookings" tab.');
    setTimeout(() => setSuccessMessage(''), 5000);
  };

  if (selectedRoomForDetails) {
    return (
      <HotelInfoPage
        room={selectedRoomForDetails}
        checkInDate={checkIn}
        checkOutDate={checkOut}
        guestsCount={capacity}
        onBack={() => setSelectedRoomForDetails(null)}
        onBook={() => {
          const room = selectedRoomForDetails;
          setSelectedRoomForDetails(null);
          handleBookClick(room);
        }}
      />
    );
  }

  return (
    <div className="animate-fade-in" style={{ paddingBottom: '80px', marginTop: '-16px' }}>
      
      {/* Curved Blue Header Section */}
      <div className="blue-header-bg" style={{ margin: '0 -24px', paddingLeft: '24px', paddingRight: '24px' }}>
        <h1 style={{
          fontSize: '2.5rem',
          fontWeight: 900,
          marginTop: '40px',
          marginBottom: '50px',
          textShadow: '0 2px 10px rgba(0,0,0,0.15)'
        }}>
          Book Hotels and Homestays
        </h1>
      </div>

      {/* Floating Search Container Card */}
      <div className="floating-search-card" style={{ maxWidth: '1100px', margin: '-85px auto 40px auto' }}>
        
        {/* goCash Reward Promo Box floating above on right */}
        <div style={{
          position: 'absolute',
          top: '-42px',
          right: '0',
          background: 'rgba(255, 255, 255, 0.95)',
          border: '1px solid rgba(255,255,255,0.4)',
          backdropFilter: 'blur(8px)',
          borderRadius: '10px',
          padding: '8px 16px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)',
          fontSize: '0.8rem',
          fontWeight: 700,
          color: '#1a1a1a',
          zIndex: 10
        }}>
          <span style={{ fontSize: '1.2rem' }}>💰</span>
          <span>
            Get <span style={{ color: 'var(--color-secondary)' }}>100 Stayrelax Cash*</span> on your first booking
          </span>
        </div>

        <form onSubmit={handleSearchSubmit}>
          {/* Goibibo Radio Toggles */}
          <div style={{ display: 'flex', gap: '20px', marginBottom: '14px', textAlign: 'left', borderBottom: '1px solid #eee', paddingBottom: '12px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', fontWeight: 800, cursor: 'pointer', color: isDomestic ? 'var(--color-primary)' : 'var(--text-muted)' }}>
              <input type="radio" checked={isDomestic} onChange={() => setIsDomestic(true)} style={{ accentColor: 'var(--color-primary)', width: '16px', height: '16px' }} />
              Domestic Hotels
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', fontWeight: 800, cursor: 'pointer', color: !isDomestic ? 'var(--color-primary)' : 'var(--text-muted)' }}>
              <input type="radio" checked={!isDomestic} onChange={() => setIsDomestic(false)} style={{ accentColor: 'var(--color-primary)', width: '16px', height: '16px' }} />
              International Hotels
            </label>
          </div>

          <div className="search-grid">
            
            {/* WHERE TO */}
            <div className="search-cell">
              <label>Where to</label>
              <input
                type="text"
                placeholder="e.g. Goa, Kashmir, Jodhpur..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <span style={{ fontSize: '0.75rem', color: 'var(--text-light)', marginTop: '4px' }}>
                Area, Landmark or Property
              </span>
            </div>

            {/* CHECK-IN */}
            <div className="search-cell">
              <label>Check-in</label>
              <input
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
              />
            </div>

            {/* CHECK-OUT */}
            <div className="search-cell">
              <label>Check-out</label>
              <input
                type="date"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
              />
            </div>

            {/* GUESTS */}
            <div className="search-cell">
              <label>Guests & Rooms</label>
              <select
                value={capacity}
                onChange={(e) => setCapacity(e.target.value)}
                style={{
                  border: 'none',
                  background: 'transparent',
                  fontWeight: 700,
                  fontSize: '1.05rem',
                  outline: 'none',
                  cursor: 'pointer'
                }}
              >
                <option value="1">1 Adult | 1 Room</option>
                <option value="2">2 Adults | 1 Room</option>
                <option value="3">3 Adults | 1 Room</option>
                <option value="4">4 Adults | 1 Room</option>
                <option value="6">6 Adults | 2 Rooms</option>
                <option value="10">Group Stays (10+)</option>
              </select>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-light)', marginTop: '4px' }}>
                Capacity requirements
              </span>
            </div>

          </div>

          {/* Centered SEARCH Button */}
          <div className="search-button-container">
            <button type="submit" className="search-btn">
              SEARCH
            </button>
          </div>
        </form>
      </div>

      {successMessage && (
        <div className="glass-panel" style={{
          background: 'rgba(0, 166, 90, 0.1)',
          border: '1px solid rgba(0, 166, 90, 0.2)',
          borderRadius: '12px',
          padding: '16px 20px',
          color: 'var(--color-success)',
          fontWeight: 700,
          marginBottom: '30px',
          boxShadow: '0 4px 15px rgba(0,166,90,0.05)'
        }}>
          {successMessage}
        </div>
      )}

      {/* Offers for you Section */}
      <section className="offers-section">
        <h2 className="section-title">Offers for you</h2>
        <div className="offers-grid">
          
          {/* Card 1 */}
          <div className="offer-card">
            <img
              src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=150"
              alt="Sterling Resorts"
              className="offer-image"
            />
            <div className="offer-details">
              <h3 className="offer-title">Flat 25% OFF on Sterling Holiday Resorts.</h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Experience luxury sea bays & premium dining.</p>
              <span className="offer-validity">Valid till: 16th July'26</span>
            </div>
          </div>

          {/* Card 2 */}
          <div className="offer-card">
            <img
              src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=150"
              alt="Lalit Palace"
              className="offer-image"
            />
            <div className="offer-details">
              <h3 className="offer-title">Upto 30% off* at Lalit Group of Hotels Booking!</h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Historical grandeur, gardens & royal service.</p>
              <span className="offer-validity">Valid till: 18th July'26</span>
            </div>
          </div>

          {/* Card 3 */}
          <div className="offer-card">
            <img
              src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=150"
              alt="SBI Offers"
              className="offer-image"
            />
            <div className="offer-details">
              <h3 className="offer-title">15% Instant Savings with credit card tokens</h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Applicable on domestic homestays & cottages.</p>
              <span className="offer-validity">Valid till: 25th July'26</span>
            </div>
          </div>

        </div>
      </section>

      {/* Category Tab Selector Card */}
      <div className="categories-card">
        <div className="categories-tabs">
          {categories.map((cat, index) => (
            <button
              key={index}
              className={`category-tab-btn ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Dynamic Hotels/Resorts Grid under active tab */}
        <div style={{ padding: '24px' }}>
          {loading ? (
            <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-muted)' }}>
              <div style={{
                border: '4px solid rgba(255, 90, 34, 0.1)',
                borderLeftColor: 'var(--color-primary)',
                borderRadius: '50%',
                width: '40px',
                height: '40px',
                animation: 'spin 1s linear infinite',
                margin: '0 auto 16px auto'
              }} />
              <p>Fetching stays under {activeCategory}...</p>
            </div>
          ) : error ? (
            <div style={{ textAlign: 'center', padding: '30px', color: 'var(--color-accent)' }}>{error}</div>
          ) : rooms.length === 0 ? (
            <div style={{
              padding: '60px 20px',
              textAlign: 'center',
              color: 'var(--text-muted)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '12px'
            }}>
              <InfoIcon className="w-12 h-12" style={{ color: 'var(--text-light)' }} />
              <p style={{ fontSize: '1.1rem', fontWeight: 700, color: '#1a1a1a' }}>No Stays Seeded Yet</p>
              <p style={{ fontSize: '0.9rem', maxWidth: '400px' }}>
                We don't have properties seeded in this region/category. Try checking other tabs!
              </p>
            </div>
          ) : (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(330px, 1fr))',
              gap: '28px'
            }}>
              {rooms.map(room => (
                <RoomCard
                  key={room._id}
                  room={room}
                  onBook={handleBookClick}
                  onShowDetails={setSelectedRoomForDetails}
                  onDelete={() => {}}
                  onEdit={() => {}}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Booking Modal */}
      {selectedRoomForBooking && (
        <BookingModal
          room={selectedRoomForBooking}
          onClose={() => setSelectedRoomForBooking(null)}
          onSuccess={handleBookingSuccess}
        />
      )}

      {/* Details Modal removed, transitioned to HotelInfoPage */}
      
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default RoomsCatalog;
