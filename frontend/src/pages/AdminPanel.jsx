import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { PlusIcon, TrashIcon, CalendarIcon, UsersIcon, ShieldIcon, MapPinIcon, DollarIcon, InfoIcon } from '../components/Icons';

const AdminPanel = () => {
  const [rooms, setRooms] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [activeSubTab, setActiveSubTab] = useState('rooms'); // 'rooms' | 'bookings'
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Form State
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [capacity, setCapacity] = useState('');
  const [location, setLocation] = useState('');
  const [pricePerHour, setPricePerHour] = useState('');
  const [image, setImage] = useState('');
  const [selectedAmenities, setSelectedAmenities] = useState([]);

  const amenitiesList = ['Projector', 'Whiteboard', 'AC', 'Video Conference', 'High-speed Wi-Fi', 'Presentation Screen'];

  const fetchData = async () => {
    setLoading(true);
    try {
      const roomsData = await api.getRooms();
      const bookingsData = await api.getBookings();
      setRooms(roomsData);
      setBookings(bookingsData.sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt)));
    } catch (err) {
      setError('Failed to fetch admin data logs.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleAmenityToggle = (amenity) => {
    setSelectedAmenities(prev =>
      prev.includes(amenity)
        ? prev.filter(a => a !== amenity)
        : [...prev, amenity]
    );
  };

  const handleAddRoom = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!name || !description || !capacity || !location) {
      setError('Please fill in all required room details.');
      return;
    }

    try {
      await api.createRoom({
        name,
        description,
        capacity: Number(capacity),
        location,
        pricePerHour: Number(pricePerHour) || 0,
        image,
        amenities: selectedAmenities
      });

      setSuccess(`Room "${name}" created successfully!`);
      // Reset Form
      setName('');
      setDescription('');
      setCapacity('');
      setLocation('');
      setPricePerHour('');
      setImage('');
      setSelectedAmenities([]);
      fetchData();

      setTimeout(() => setSuccess(''), 5000);
    } catch (err) {
      setError(err.message || 'Failed to create room.');
    }
  };

  const handleDeleteRoom = async (roomId) => {
    if (window.confirm('Are you sure you want to delete this room? This cannot be undone.')) {
      try {
        await api.deleteRoom(roomId);
        setSuccess('Room deleted successfully.');
        fetchData();
        setTimeout(() => setSuccess(''), 4000);
      } catch (err) {
        setError(err.message || 'Failed to delete room');
      }
    }
  };

  const handleCancelBooking = async (bookingId) => {
    if (window.confirm('Cancel this booking? The user will be notified.')) {
      try {
        await api.cancelBooking(bookingId);
        setSuccess('Booking cancelled successfully.');
        fetchData();
        setTimeout(() => setSuccess(''), 4000);
      } catch (err) {
        setError(err.message || 'Failed to cancel booking');
      }
    }
  };

  return (
    <div className="animate-fade-in" style={{ paddingBottom: '60px' }}>
      <header style={{ marginBottom: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '8px', color: '#fff', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <ShieldIcon className="w-8 h-8" style={{ color: 'var(--color-secondary)' }} />
            Admin Dashboard
          </h1>
          <p style={{ color: 'var(--text-muted)' }}>
            System configuration, active room catalog editing, and master reservation tracker.
          </p>
        </div>

        {/* Sub-tab Switches */}
        <div className="glass-panel" style={{ padding: '4px', borderRadius: '10px', display: 'flex', gap: '4px' }}>
          <button
            className={`btn ${activeSubTab === 'rooms' ? 'btn-primary' : 'btn-secondary'}`}
            style={{ padding: '8px 16px', borderRadius: '8px', fontSize: '0.85rem' }}
            onClick={() => setActiveSubTab('rooms')}
          >
            Manage Rooms
          </button>
          <button
            className={`btn ${activeSubTab === 'bookings' ? 'btn-primary' : 'btn-secondary'}`}
            style={{ padding: '8px 16px', borderRadius: '8px', fontSize: '0.85rem' }}
            onClick={() => setActiveSubTab('bookings')}
          >
            All Bookings ({bookings.length})
          </button>
        </div>
      </header>

      {success && (
        <div className="glass-panel" style={{
          background: 'rgba(16, 185, 129, 0.15)',
          border: '1px solid rgba(16, 185, 129, 0.3)',
          borderRadius: '12px',
          padding: '16px 20px',
          color: 'var(--color-success)',
          fontWeight: 600,
          marginBottom: '30px'
        }}>
          {success}
        </div>
      )}

      {error && (
        <div className="glass-panel" style={{
          background: 'rgba(244, 63, 94, 0.1)',
          border: '1px solid rgba(244, 63, 94, 0.3)',
          borderRadius: '12px',
          padding: '16px 20px',
          color: 'var(--color-accent)',
          fontWeight: 600,
          marginBottom: '30px'
        }}>
          {error}
        </div>
      )}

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
          <p>Loading dashboard records...</p>
        </div>
      ) : activeSubTab === 'rooms' ? (
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '30px' }}>
          {/* Create Room Form */}
          <div className="glass-panel" style={{ padding: '30px', alignSelf: 'start' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '24px', color: '#fff', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <PlusIcon className="w-5 h-5" style={{ color: 'var(--color-primary-light)' }} />
              Create New Room
            </h2>

            <form onSubmit={handleAddRoom}>
              <div className="form-group">
                <label className="form-label">Room Name *</label>
                <input
                  type="text"
                  placeholder="e.g. Executive Boardroom Alpha"
                  className="input-field"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Description *</label>
                <textarea
                  placeholder="Provide a detailed description of the layout, facilities..."
                  className="input-field"
                  required
                  rows="3"
                  style={{ resize: 'vertical', fontFamily: 'var(--font-sans)' }}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div className="form-group">
                  <label className="form-label">
                    <UsersIcon className="w-4 h-4" style={{ display: 'inline', verticalAlign: 'text-top', marginRight: '6px' }} />
                    Capacity *
                  </label>
                  <input
                    type="number"
                    min="1"
                    placeholder="e.g. 10"
                    className="input-field"
                    required
                    value={capacity}
                    onChange={(e) => setCapacity(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">
                    <DollarIcon className="w-4 h-4" style={{ display: 'inline', verticalAlign: 'text-top', marginRight: '6px' }} />
                    Hourly Price ($)
                  </label>
                  <input
                    type="number"
                    min="0"
                    placeholder="e.g. 45"
                    className="input-field"
                    value={pricePerHour}
                    onChange={(e) => setPricePerHour(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">
                  <MapPinIcon className="w-4 h-4" style={{ display: 'inline', verticalAlign: 'text-top', marginRight: '6px' }} />
                  Location / Floor *
                </label>
                <input
                  type="text"
                  placeholder="e.g. Floor 2, Suite B"
                  className="input-field"
                  required
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Image URL</label>
                <input
                  type="url"
                  placeholder="https://images.unsplash.com/..."
                  className="input-field"
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                />
              </div>

              {/* Amenities Checklist */}
              <div className="form-group" style={{ marginBottom: '28px' }}>
                <label className="form-label">Amenities</label>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                  {amenitiesList.map((amenity, index) => {
                    const checked = selectedAmenities.includes(amenity);
                    return (
                      <label key={index} style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        fontSize: '0.85rem',
                        cursor: 'pointer',
                        color: checked ? '#fff' : 'var(--text-muted)',
                        padding: '6px',
                        background: 'rgba(255,255,255,0.01)',
                        border: '1px solid var(--border-glass)',
                        borderRadius: '6px'
                      }}>
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => handleAmenityToggle(amenity)}
                          style={{ accentColor: 'var(--color-primary)' }}
                        />
                        {amenity}
                      </label>
                    );
                  })}
                </div>
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '12px' }}>
                <PlusIcon className="w-5 h-5" />
                Add Room to Catalog
              </button>
            </form>
          </div>

          {/* Quick List & Deletion */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#fff', paddingLeft: '8px' }}>
              Active Catalog ({rooms.length})
            </h2>

            {rooms.length === 0 ? (
              <div className="glass-panel" style={{ padding: '30px', textAlign: 'center', color: 'var(--text-muted)' }}>
                No rooms seeded. Use the form to add some!
              </div>
            ) : (
              rooms.map(room => (
                <div key={room._id} className="glass-panel" style={{
                  padding: '16px 20px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '12px'
                }}>
                  <div>
                    <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#fff', marginBottom: '2px' }}>{room.name}</h3>
                    <div style={{ display: 'flex', gap: '12px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      <span>Cap: {room.capacity}</span>
                      <span>•</span>
                      <span>{room.location}</span>
                      <span>•</span>
                      <span style={{ color: 'var(--color-secondary)' }}>${room.pricePerHour}/hr</span>
                    </div>
                  </div>

                  <button
                    className="btn btn-danger"
                    onClick={() => handleDeleteRoom(room._id)}
                    style={{ padding: '8px' }}
                    title="Delete Room"
                  >
                    <TrashIcon className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      ) : (
        /* Master Bookings List */
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#fff', paddingLeft: '8px' }}>
            All System Bookings ({bookings.length})
          </h2>

          {bookings.length === 0 ? (
            <div className="glass-panel" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
              No reservations have been recorded in the database.
            </div>
          ) : (
            <div className="glass-panel" style={{ overflowX: 'auto', border: '1px solid var(--border-glass)' }}>
              <table style={{
                width: '100%',
                borderCollapse: 'collapse',
                textAlign: 'left',
                fontSize: '0.9rem'
              }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border-glass)', background: 'rgba(255,255,255,0.02)' }}>
                    <th style={{ padding: '16px' }}>User</th>
                    <th style={{ padding: '16px' }}>Room</th>
                    <th style={{ padding: '16px' }}>Date</th>
                    <th style={{ padding: '16px' }}>Hours</th>
                    <th style={{ padding: '16px' }}>Status</th>
                    <th style={{ padding: '16px', textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.map(booking => {
                    const isConfirmed = booking.status === 'confirmed';
                    return (
                      <tr key={booking._id} style={{
                        borderBottom: '1px solid rgba(255,255,255,0.04)',
                        opacity: isConfirmed ? 1 : 0.6
                      }}>
                        <td style={{ padding: '16px' }}>
                          <strong style={{ color: '#fff', display: 'block' }}>{booking.user?.name || 'Deleted User'}</strong>
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{booking.user?.email || 'N/A'}</span>
                        </td>
                        <td style={{ padding: '16px', color: '#fff' }}>
                          {booking.room?.name || <span style={{ color: 'var(--color-accent)' }}>Deleted Room</span>}
                        </td>
                        <td style={{ padding: '16px' }}>{booking.date}</td>
                        <td style={{ padding: '16px' }}>{booking.startTime} - {booking.endTime}</td>
                        <td style={{ padding: '16px' }}>
                          <span className={`badge ${isConfirmed ? 'badge-green' : 'badge-rose'}`}>
                            {booking.status}
                          </span>
                        </td>
                        <td style={{ padding: '16px', textAlign: 'right' }}>
                          {isConfirmed && (
                            <button
                              className="btn btn-danger"
                              onClick={() => handleCancelBooking(booking._id)}
                              style={{ padding: '6px 12px', fontSize: '0.8rem' }}
                            >
                              Force Cancel
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AdminPanel;
