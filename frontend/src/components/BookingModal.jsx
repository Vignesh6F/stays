import React, { useState } from 'react';
import { api } from '../services/api';
import { XIcon, CalendarIcon, ClockIcon, InfoIcon } from './Icons';

const BookingModal = ({ room, onClose, onSuccess }) => {
  const [date, setDate] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  });
  const [startTime, setStartTime] = useState('09:00');
  const [endTime, setEndTime] = useState('10:00');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (startTime >= endTime) {
      setError('Start time must be before end time.');
      setLoading(false);
      return;
    }

    try {
      await api.createBooking({
        room: room._id,
        date,
        startTime,
        endTime
      });
      onSuccess();
    } catch (err) {
      setError(err.message || 'Failed to complete booking. There might be a schedule conflict.');
    } finally {
      setLoading(false);
    }
  };

  // Get minimum date (today)
  const minDateStr = new Date().toISOString().split('T')[0];

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(5, 5, 8, 0.8)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      padding: '20px'
    }}>
      <div className="glass-panel animate-fade-in" style={{
        width: '100%',
        maxWidth: '500px',
        padding: '30px',
        position: 'relative'
      }}>
        {/* Close Button */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            background: 'none',
            border: 'none',
            color: 'var(--text-muted)',
            cursor: 'pointer',
            padding: '4px'
          }}
        >
          <XIcon className="w-6 h-6" />
        </button>

        <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '8px', color: '#fff' }}>
          Book Room
        </h2>
        <p style={{ color: 'var(--color-primary-light)', fontWeight: 600, fontSize: '1rem', marginBottom: '24px' }}>
          {room.name}
        </p>

        {error && (
          <div style={{
            background: 'rgba(244, 63, 94, 0.1)',
            border: '1px solid rgba(244, 63, 94, 0.3)',
            borderRadius: '8px',
            padding: '12px 16px',
            color: 'var(--color-accent)',
            fontSize: '0.9rem',
            marginBottom: '20px',
            display: 'flex',
            alignItems: 'flex-start',
            gap: '8px'
          }}>
            <InfoIcon className="w-5 h-5" style={{ flexShrink: 0, marginTop: '2px' }} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Date Selector */}
          <div className="form-group">
            <label className="form-label">
              <CalendarIcon className="w-4 h-4" style={{ display: 'inline', verticalAlign: 'text-top', marginRight: '6px' }} />
              Date
            </label>
            <input
              type="date"
              className="input-field"
              required
              min={minDateStr}
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>

          {/* Time Fields */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px' }}>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">
                <ClockIcon className="w-4 h-4" style={{ display: 'inline', verticalAlign: 'text-top', marginRight: '6px' }} />
                Start Time
              </label>
              <input
                type="time"
                className="input-field"
                required
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
              />
            </div>

            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">
                <ClockIcon className="w-4 h-4" style={{ display: 'inline', verticalAlign: 'text-top', marginRight: '6px' }} />
                End Time
              </label>
              <input
                type="time"
                className="input-field"
                required
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
              />
            </div>
          </div>

          <div style={{
            background: 'rgba(255, 255, 255, 0.02)',
            border: '1px solid var(--border-glass)',
            borderRadius: '8px',
            padding: '16px',
            marginBottom: '28px',
            fontSize: '0.85rem',
            color: 'var(--text-muted)'
          }}>
            <strong style={{ color: 'var(--text-main)', display: 'block', marginBottom: '4px' }}>Collision Protection Policy</strong>
            Once confirmed, your booking blocks other users from scheduling slots that overlap with yours on {date} between {startTime} and {endTime}.
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
              style={{ minWidth: '140px' }}
            >
              {loading ? 'Booking...' : 'Confirm Booking'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookingModal;
