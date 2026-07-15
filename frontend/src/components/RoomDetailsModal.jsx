import React from 'react';
import { XIcon, UsersIcon, MapPinIcon, DollarIcon, ShieldIcon, ClockIcon, InfoIcon } from './Icons';

const RoomDetailsModal = ({ room, onClose, onBook }) => {
  // Helper to fallback if image is empty
  const primaryImage = room.image || 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=600';

  // High-fidelity gallery mock based on category
  const getGalleryImages = (category) => {
    switch (category) {
      case 'Beach Vacations':
        return [
          'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=200',
          'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&q=80&w=200',
          'https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&q=80&w=200'
        ];
      case 'Stay Like Royals':
        return [
          'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=200',
          'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=200',
          'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&q=80&w=200'
        ];
      case 'Mountains Calling':
        return [
          'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=200',
          'https://images.unsplash.com/photo-1486873249359-2731bd6dafc7?auto=format&fit=crop&q=80&w=200',
          'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&q=80&w=200'
        ];
      case 'Weekend Getaways':
        return [
          'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&q=80&w=200',
          'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=200',
          'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&q=80&w=200'
        ];
      case 'Indian Pilgrimages':
        return [
          'https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&q=80&w=200',
          'https://images.unsplash.com/photo-1590050752117-238cb0612b1b?auto=format&fit=crop&q=80&w=200',
          'https://images.unsplash.com/photo-1542856391-010fb87dcfed?auto=format&fit=crop&q=80&w=200'
        ];
      default:
        return [
          'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&q=80&w=200',
          'https://images.unsplash.com/photo-1498503182468-3b51cbb6cb24?auto=format&fit=crop&q=80&w=200',
          'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=200'
        ];
    }
  };

  const gallery = getGalleryImages(room.category);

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
        maxWidth: '750px',
        maxHeight: '90vh',
        overflowY: 'auto',
        position: 'relative',
        backgroundColor: '#fff',
        borderRadius: '16px',
        boxShadow: '0 20px 50px rgba(0,0,0,0.15)'
      }}>
        {/* Close Button */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            background: 'rgba(255, 255, 255, 0.9)',
            border: 'none',
            color: '#1a1a1a',
            cursor: 'pointer',
            padding: '8px',
            borderRadius: '50%',
            boxShadow: '0 4px 10px rgba(0,0,0,0.15)',
            zIndex: 10,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <XIcon className="w-5 h-5" />
        </button>

        {/* Primary Image Cover */}
        <div style={{ position: 'relative', height: '300px', width: '100%', overflow: 'hidden' }}>
          <img
            src={primaryImage}
            alt={room.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 100%)',
            padding: '30px 24px 20px 24px',
            color: '#fff',
            textAlign: 'left'
          }}>
            <span className="badge badge-purple" style={{ marginBottom: '8px', background: 'var(--color-primary)', color: '#fff', border: 'none' }}>
              {room.category}
            </span>
            <h2 style={{ fontSize: '1.8rem', fontWeight: 900, marginBottom: '6px' }}>{room.name}</h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.9rem', color: 'rgba(255,255,255,0.85)' }}>
              <MapPinIcon className="w-4 h-4" />
              <span>{room.location}</span>
            </div>
          </div>
        </div>

        {/* Modal Details Grid */}
        <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '24px', textAlign: 'left' }}>
          
          {/* Gallery Thumbnails */}
          <div>
            <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#1a1a1a', marginBottom: '12px' }}>Property Photos</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px' }}>
              {gallery.map((imgUrl, index) => (
                <div key={index} style={{ height: '100px', borderRadius: '8px', overflow: 'hidden', border: '1px solid var(--border-color)' }}>
                  <img
                    src={imgUrl}
                    alt={`Gallery ${index}`}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '2.5fr 1.5fr', gap: '30px' }}>
            
            {/* Left Column: About & Facilities */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              
              <div>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#1a1a1a', marginBottom: '8px' }}>About This Property</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
                  {room.description}
                </p>
              </div>

              <div>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#1a1a1a', marginBottom: '10px' }}>Facilities & Amenities</h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {room.amenities.map((amenity, index) => (
                    <span
                      key={index}
                      className="badge badge-cyan"
                      style={{
                        padding: '6px 12px',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        backgroundColor: '#f0f7ff',
                        color: 'var(--color-secondary)'
                      }}
                    >
                      {amenity}
                    </span>
                  ))}
                </div>
              </div>

            </div>

            {/* Right Column: Reservation Details & Policies */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              
              {/* Price & Capacity Card */}
              <div style={{
                background: '#fcfcfc',
                border: '1px solid var(--border-color)',
                borderRadius: '12px',
                padding: '16px',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Price per Night:</span>
                  <span style={{ fontSize: '1.4rem', fontWeight: 900, color: 'var(--color-primary)', display: 'flex', alignItems: 'center' }}>
                    <DollarIcon className="w-5 h-5" />
                    {room.pricePerHour}
                  </span>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Capacity:</span>
                  <span style={{ fontSize: '0.9rem', fontWeight: 700, color: '#1a1a1a', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <UsersIcon className="w-4 h-4" />
                    {room.capacity} Guests Max
                  </span>
                </div>
              </div>

              {/* Policies Card */}
              <div>
                <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#1a1a1a', marginBottom: '10px' }}>Stays Policies</h3>
                <ul style={{
                  fontSize: '0.8rem',
                  color: 'var(--text-muted)',
                  listStyleType: 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px'
                }}>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <ClockIcon className="w-4 h-4" style={{ color: 'var(--color-primary)' }} />
                    <span>Check-in: 14:00 | Check-out: 12:00</span>
                  </li>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <ShieldIcon className="w-4 h-4" style={{ color: 'var(--color-success)' }} />
                    <span>Free Cancellation up to 24 hours</span>
                  </li>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <InfoIcon className="w-4 h-4" style={{ color: 'var(--color-secondary)' }} />
                    <span>Valid Govt ID required at check-in</span>
                  </li>
                </ul>
              </div>

            </div>

          </div>

          <div style={{
            height: '1px',
            backgroundColor: 'var(--border-color)',
            margin: '8px 0'
          }} />

          {/* Action Row */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
            <button
              onClick={onClose}
              className="btn btn-secondary"
              style={{ padding: '10px 24px' }}
            >
              Back to List
            </button>
            <button
              onClick={onBook}
              className="btn btn-primary"
              style={{ padding: '10px 32px' }}
            >
              Book This Stay
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};

export default RoomDetailsModal;
