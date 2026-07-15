import React from 'react';
import { useAuth } from '../context/AuthContext';
import { UsersIcon, MapPinIcon, DollarIcon, TrashIcon, EditIcon, CalendarIcon } from './Icons';

const RoomCard = ({ room, onBook, onEdit, onDelete, onShowDetails }) => {
  const { user } = useAuth();

  // Helper to fallback if image is empty or invalid
  const imageUrl = room.image || 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=600';

  return (
    <div className="glass-panel animate-fade-in" style={{
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
      height: '100%',
      backgroundColor: '#fff',
      border: '1px solid var(--border-color)'
    }}>
      {/* Clickable Card Body for details view */}
      <div 
        onClick={() => onShowDetails && onShowDetails(room)} 
        style={{ cursor: 'pointer', flexGrow: 1, display: 'flex', flexDirection: 'column' }}
      >
        {/* Room Image */}
        <div style={{
          position: 'relative',
          height: '200px',
          width: '100%',
          overflow: 'hidden',
          borderBottom: '1px solid var(--border-color)'
        }}>
          <img
            src={imageUrl}
            alt={room.name}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transition: 'transform 0.5s ease'
            }}
            onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.08)'}
            onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1.0)'}
          />
          <div style={{
            position: 'absolute',
            top: '12px',
            right: '12px',
            display: 'flex',
            gap: '6px'
          }}>
            <span className="badge badge-purple" style={{ background: 'var(--color-primary)', color: '#fff', border: 'none' }}>
              <UsersIcon className="w-3.5 h-3.5" style={{ marginRight: '4px' }} />
              Cap: {room.capacity}
            </span>
          </div>
        </div>

        {/* Content */}
        <div style={{ padding: '20px 20px 0 20px', display: 'flex', flexDirection: 'column', flexGrow: 1, textAlign: 'left' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '6px', color: '#1a1a1a' }}>{room.name}</h3>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '12px' }}>
            <MapPinIcon className="w-4 h-4" />
            <span>{room.location}</span>
          </div>

          <p style={{
            fontSize: '0.9rem',
            color: 'var(--text-muted)',
            marginBottom: '16px',
            lineHeight: '1.45',
            flexGrow: 1
          }}>
            {room.description}
          </p>

          {/* Amenities */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '16px' }}>
            {room.amenities.slice(0, 3).map((amenity, index) => (
              <span key={index} className="badge badge-cyan" style={{ fontSize: '0.65rem' }}>
                {amenity}
              </span>
            ))}
            {room.amenities.length > 3 && (
              <span className="badge badge-cyan" style={{ fontSize: '0.65rem', backgroundColor: '#eef2f6', color: '#555' }}>
                +{room.amenities.length - 3} more
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Non-clickable Action Footer */}
      <div style={{ padding: '0 20px 20px 20px' }}>
        <div style={{
          height: '1px',
          backgroundColor: 'var(--border-color)',
          margin: '0 0 16px 0'
        }} />

        {/* Actions & Price */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', textTransform: 'uppercase' }}>Price/Night</span>
            <span style={{ fontSize: '1.3rem', fontWeight: 900, color: 'var(--color-primary)', display: 'flex', alignItems: 'center' }}>
              <DollarIcon className="w-5 h-5" />
              {room.pricePerHour}
            </span>
          </div>

          <div style={{ display: 'flex', gap: '8px' }}>
            {user && user.role === 'admin' && (
              <>
                <button
                  className="btn btn-secondary"
                  onClick={(e) => {
                    e.stopPropagation();
                    onEdit(room);
                  }}
                  style={{ padding: '8px' }}
                  title="Edit Room"
                >
                  <EditIcon className="w-4 h-4" />
                </button>
                <button
                  className="btn btn-danger"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDelete(room._id);
                  }}
                  style={{ padding: '8px' }}
                  title="Delete Room"
                >
                  <TrashIcon className="w-4 h-4" />
                </button>
              </>
            )}

            <button
              className="btn btn-primary"
              onClick={(e) => {
                e.stopPropagation();
                onBook(room);
              }}
            >
              <CalendarIcon className="w-4 h-4" />
              Book Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoomCard;
