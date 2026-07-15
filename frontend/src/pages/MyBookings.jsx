import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { CalendarIcon, ClockIcon, TrashIcon, InfoIcon, BuildingIcon } from '../components/Icons';

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const data = await api.getBookings();
      // Sort bookings: upcoming first, then past/cancelled
      const sorted = data.sort((a, b) => {
        // If one is confirmed and another is cancelled, confirmed comes first
        if (a.status === 'confirmed' && b.status === 'cancelled') return -1;
        if (a.status === 'cancelled' && b.status === 'confirmed') return 1;
        // Sort by date descending
        return new Date(`${b.date}T${b.startTime}`) - new Date(`${a.date}T${a.startTime}`);
      });
      setBookings(sorted);
    } catch (err) {
      setError('Failed to fetch your bookings.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleCancel = async (bookingId) => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      try {
        await api.cancelBooking(bookingId);
        fetchBookings();
      } catch (err) {
        alert(err.message || 'Failed to cancel booking');
      }
    }
  };

  const formatFriendlyDate = (dateStr) => {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateStr).toLocaleDateString(undefined, options);
  };

  return (
    <div className="animate-fade-in" style={{ paddingBottom: '60px' }}>
      <header style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '8px', color: '#fff' }}>
          My Bookings
        </h1>
        <p style={{ color: 'var(--text-muted)' }}>
          Review your reservation history, upcoming schedules, and cancel active bookings if needed.
        </p>
      </header>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-muted)' }}>
          <div style={{
            border: '4px solid rgba(139, 92, 246, 0.1)',
            borderLeftColor: 'var(--color-primary)',
            borderRadius: '50%',
            width: '40px',
            height: '40px',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 16px auto'
          }} />
          <p>Loading your booking logs...</p>
        </div>
      ) : error ? (
        <div className="glass-panel" style={{
          padding: '30px',
          textAlign: 'center',
          borderColor: 'rgba(244, 63, 94, 0.2)',
          color: 'var(--color-accent)'
        }}>
          <p>{error}</p>
        </div>
      ) : bookings.length === 0 ? (
        <div className="glass-panel" style={{
          padding: '60px 20px',
          textAlign: 'center',
          color: 'var(--text-muted)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '12px'
        }}>
          <CalendarIcon className="w-12 h-12" style={{ color: 'var(--text-dark)' }} />
          <p style={{ fontSize: '1.1rem', fontWeight: 600 }}>No Bookings Yet</p>
          <p style={{ fontSize: '0.9rem', maxWidth: '400px' }}>
            You haven't scheduled any room bookings yet. Explore our rooms catalog and make your first reservation.
          </p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {bookings.map(booking => {
            const isConfirmed = booking.status === 'confirmed';
            const roomImage = booking.room?.image || 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=600';
            
            return (
              <div
                key={booking._id}
                className="glass-panel"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  padding: '20px',
                  gap: '24px',
                  opacity: isConfirmed ? 1 : 0.65,
                  borderLeft: isConfirmed ? '4px solid var(--color-success)' : '4px solid var(--text-dark)'
                }}
              >
                {/* Room Image Thumb */}
                <div style={{
                  width: '120px',
                  height: '90px',
                  borderRadius: '8px',
                  overflow: 'hidden',
                  flexShrink: 0,
                  border: '1px solid var(--border-glass)'
                }}>
                  <img
                    src={roomImage}
                    alt={booking.room?.name || 'Deleted Room'}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>

                {/* Details */}
                <div style={{ flexGrow: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '6px' }}>
                    <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#fff' }}>
                      {booking.room?.name || <span style={{ color: 'var(--color-accent)' }}>Deleted Room</span>}
                    </h3>
                    <span className={`badge ${isConfirmed ? 'badge-green' : 'badge-rose'}`}>
                      {booking.status}
                    </span>
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <CalendarIcon className="w-4.5 h-4.5" />
                      <span>{formatFriendlyDate(booking.date)}</span>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <ClockIcon className="w-4.5 h-4.5" />
                      <span>{booking.startTime} - {booking.endTime}</span>
                    </div>

                    {booking.room?.location && (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <BuildingIcon className="w-4.5 h-4.5" />
                        <span>{booking.room.location}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Actions */}
                {isConfirmed && (
                  <button
                    className="btn btn-danger"
                    onClick={() => handleCancel(booking._id)}
                    style={{ display: 'flex', gap: '6px' }}
                  >
                    <TrashIcon className="w-4 h-4" />
                    Cancel Booking
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MyBookings;
