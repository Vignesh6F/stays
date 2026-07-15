import React, { useState } from 'react';
import { XIcon, MapPinIcon, DollarIcon, UsersIcon, ClockIcon, ShieldIcon, InfoIcon, CalendarIcon } from '../components/Icons';

const HotelInfoPage = ({ room, checkInDate, checkOutDate, guestsCount, onBack, onBook }) => {
  const [activeSubTab, setActiveSubTab] = useState('Room Options');
  
  // Custom mock data for hotel options
  const hotelRating = room.category === 'Stay Like Royals' ? '5 ★ Hotel' : '4 ★ Hotel';
  const reviewsRating = room.category === 'Stay Like Royals' ? '4.8/5' : '4.3/5';
  const reviewsCount = room.category === 'Stay Like Royals' ? 'View 124 Reviews' : 'View 84 Reviews';
  const taxPrice = Math.round(room.pricePerHour * 0.15);
  const totalWithTax = room.pricePerHour + taxPrice;

  // Curated images for hotel photos layout
  const primaryImage = room.image || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=600';
  
  const getSubPhotos = (category) => {
    switch (category) {
      case 'Beach Vacations':
        return [
          'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=400',
          'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&q=80&w=400'
        ];
      case 'Stay Like Royals':
        return [
          'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=400',
          'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=400'
        ];
      case 'Mountains Calling':
        return [
          'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=400',
          'https://images.unsplash.com/photo-1486873249359-2731bd6dafc7?auto=format&fit=crop&q=80&w=400'
        ];
      case 'Weekend Getaways':
        return [
          'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&q=80&w=400',
          'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=400'
        ];
      default:
        return [
          'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&q=80&w=400',
          'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=400'
        ];
    }
  };

  const [sidePhoto1, sidePhoto2] = getSubPhotos(room.category);

  return (
    <div className="animate-fade-in" style={{ backgroundColor: '#f2f4f9', minHeight: '100vh', paddingBottom: '80px', margin: '0 -24px' }}>
      
      {/* Goibibo Search Update Header Bar */}
      <div style={{
        background: 'linear-gradient(90deg, #094cb5 0%, #1562df 100%)',
        padding: '16px 24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '12px',
        flexWrap: 'wrap',
        boxShadow: '0 4px 10px rgba(0,0,0,0.1)'
      }}>
        {/* Search Input Mock */}
        <div style={{ display: 'flex', flexDirection: 'column', minWidth: '220px', background: '#fff', padding: '6px 12px', borderRadius: '6px', textAlign: 'left' }}>
          <label style={{ fontSize: '0.65rem', fontWeight: 800, color: 'var(--text-light)', textTransform: 'uppercase' }}>Area, Landmark or Property Name</label>
          <input type="text" readOnly value={room.name} style={{ border: 'none', outline: 'none', fontWeight: 700, fontSize: '0.85rem' }} />
        </div>

        {/* Check-in Input Mock */}
        <div style={{ display: 'flex', flexDirection: 'column', minWidth: '130px', background: '#fff', padding: '6px 12px', borderRadius: '6px', textAlign: 'left' }}>
          <label style={{ fontSize: '0.65rem', fontWeight: 800, color: 'var(--text-light)', textTransform: 'uppercase' }}>Checkin</label>
          <input type="text" readOnly value={checkInDate} style={{ border: 'none', outline: 'none', fontWeight: 700, fontSize: '0.85rem' }} />
        </div>

        {/* Check-out Input Mock */}
        <div style={{ display: 'flex', flexDirection: 'column', minWidth: '130px', background: '#fff', padding: '6px 12px', borderRadius: '6px', textAlign: 'left' }}>
          <label style={{ fontSize: '0.65rem', fontWeight: 800, color: 'var(--text-light)', textTransform: 'uppercase' }}>Checkout</label>
          <input type="text" readOnly value={checkOutDate} style={{ border: 'none', outline: 'none', fontWeight: 700, fontSize: '0.85rem' }} />
        </div>

        {/* Guest Input Mock */}
        <div style={{ display: 'flex', flexDirection: 'column', minWidth: '160px', background: '#fff', padding: '6px 12px', borderRadius: '6px', textAlign: 'left' }}>
          <label style={{ fontSize: '0.65rem', fontWeight: 800, color: 'var(--text-light)', textTransform: 'uppercase' }}>Guest & Rooms</label>
          <input type="text" readOnly value={`${guestsCount} Adults · 1 Room`} style={{ border: 'none', outline: 'none', fontWeight: 700, fontSize: '0.85rem' }} />
        </div>

        <button 
          onClick={onBack}
          className="btn" 
          style={{
            backgroundColor: '#ffffff',
            color: 'var(--color-primary)',
            padding: '10px 24px',
            borderRadius: '6px',
            fontSize: '0.85rem',
            fontWeight: 800,
            border: 'none',
            cursor: 'pointer',
            boxShadow: '0 2px 6px rgba(0,0,0,0.1)'
          }}
        >
          Back to Search
        </button>
      </div>

      <div className="container" style={{ marginTop: '24px', maxWidth: '1200px' }}>
        
        {/* Title Info Row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px', textAlign: 'left' }}>
          <div>
            <div style={{ display: 'flex', gap: '6px', marginBottom: '8px' }}>
              <span className="badge badge-rose" style={{ padding: '2px 6px', fontSize: '0.65rem' }}>{hotelRating}</span>
              <span className="badge badge-purple" style={{ padding: '2px 6px', fontSize: '0.65rem' }}>{room.category}</span>
            </div>
            <h1 style={{ fontSize: '1.8rem', fontWeight: 900, color: '#0d1e3d', marginBottom: '6px' }}>{room.name}</h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              <MapPinIcon className="w-4 h-4" />
              <span>{room.location} | Nearby scenic spots</span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            {/* View Map Box */}
            <div className="glass-panel" style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 12px', cursor: 'pointer', borderRadius: '8px' }}>
              <span style={{ fontSize: '1.2rem' }}>📍</span>
              <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-secondary)' }}>View Map</span>
            </div>
            
            {/* Rating Box */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{
                backgroundColor: 'var(--color-success)',
                color: '#fff',
                fontWeight: 900,
                fontSize: '1rem',
                padding: '6px 12px',
                borderRadius: '8px'
              }}>
                {reviewsRating}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                <span style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--color-secondary)', cursor: 'pointer' }}>{reviewsCount}</span>
                <span style={{ fontSize: '0.7rem', color: 'var(--text-light)' }}>Recommended by guests</span>
              </div>
            </div>
          </div>
        </div>

        {/* Photos Grid Container */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '2fr 1fr',
          gap: '12px',
          height: '380px',
          borderRadius: '12px',
          overflow: 'hidden',
          marginBottom: '28px'
        }}>
          {/* Main Large Photo */}
          <div style={{ height: '100%', position: 'relative' }}>
            <img src={primaryImage} alt="Main" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            <div style={{
              position: 'absolute',
              bottom: '16px',
              left: '16px',
              backgroundColor: 'rgba(0,0,0,0.6)',
              color: '#fff',
              padding: '6px 12px',
              borderRadius: '20px',
              fontSize: '0.75rem',
              fontWeight: 600
            }}>
              Property Photos (92) · View All
            </div>
          </div>

          {/* Staked Side Photos */}
          <div style={{ display: 'grid', gridTemplateRows: '1fr 1fr', gap: '12px', height: '100%' }}>
            <div style={{ position: 'relative', overflow: 'hidden' }}>
              <img src={sidePhoto1} alt="Street view" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div style={{ position: 'absolute', bottom: '10px', left: '10px', color: '#fff', backgroundColor: 'rgba(0,0,0,0.5)', padding: '2px 8px', borderRadius: '4px', fontSize: '0.7rem' }}>Street View(1)</div>
            </div>
            <div style={{ position: 'relative', overflow: 'hidden' }}>
              <img src={sidePhoto2} alt="Room view" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div style={{ position: 'absolute', bottom: '10px', left: '10px', color: '#fff', backgroundColor: 'rgba(0,0,0,0.5)', padding: '2px 8px', borderRadius: '4px', fontSize: '0.7rem' }}>Room(29)</div>
            </div>
          </div>
        </div>

        {/* Outer Split Layout */}
        <div style={{ display: 'grid', gridTemplateColumns: '2.3fr 1.2fr', gap: '28px' }}>
          
          {/* LEFT SECTION */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            
            {/* Horizontal Sub-nav tabs */}
            <div className="glass-panel" style={{
              display: 'flex',
              padding: '2px',
              borderRadius: '8px',
              backgroundColor: '#fff',
              border: '1px solid var(--border-color)',
              overflowX: 'auto',
              scrollbarWidth: 'none'
            }}>
              {['Room Options', 'Amenities', 'Guest Reviews', 'Property Policies', 'Location'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveSubTab(tab)}
                  style={{
                    background: 'none',
                    border: 'none',
                    padding: '12px 20px',
                    fontFamily: 'var(--font-sans)',
                    fontWeight: 700,
                    fontSize: '0.85rem',
                    color: activeSubTab === tab ? 'var(--color-primary)' : 'var(--text-muted)',
                    cursor: 'pointer',
                    borderBottom: activeSubTab === tab ? '2px solid var(--color-primary)' : '2px solid transparent',
                    whiteSpace: 'nowrap'
                  }}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Render Tab Contents */}
            {activeSubTab === 'Room Options' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', textAlign: 'left' }}>
                
                {/* Elite Package banner */}
                <div style={{
                  background: 'linear-gradient(to right, #fff9f0, #fff)',
                  border: '1px solid #ffe8c5',
                  borderRadius: '10px',
                  padding: '14px 20px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px'
                }}>
                  <span className="badge" style={{ backgroundColor: '#ff9800', color: '#fff', border: 'none', fontSize: '0.65rem' }}>ELITE PACKAGE</span>
                  <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#8c5800' }}>
                    Enjoy benefits worth ${Math.round(room.pricePerHour * 0.8)} at just ${Math.round(room.pricePerHour * 0.3)} extra only
                  </span>
                </div>

                {/* Main Option Card */}
                <div className="glass-panel" style={{
                  backgroundColor: '#fff',
                  border: '1px solid var(--border-color)',
                  borderRadius: '12px',
                  padding: '24px',
                  display: 'grid',
                  gridTemplateColumns: '1.2fr 2fr 1.3fr',
                  gap: '20px'
                }}>
                  {/* Option Left (Specs) */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#1a1a1a' }}>Superior Room</h4>
                    <div style={{ height: '100px', borderRadius: '6px', overflow: 'hidden' }}>
                      <img src={sidePhoto2} alt="Superior Room" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    <ul style={{ fontSize: '0.75rem', color: 'var(--text-muted)', listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      <li>📐 225 sq.ft (21 sq.mt)</li>
                      <li>🏊 Swimming Pool / Garden View</li>
                      <li>🛏️ 1 Double Bed</li>
                      <li>🚿 1 Bathroom</li>
                    </ul>
                  </div>

                  {/* Option Middle (Inclusions) */}
                  <div style={{ borderLeft: '1px solid var(--border-color)', paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <h5 style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--color-success)' }}>
                      Free Cancellation | Breakfast only
                    </h5>
                    <ul style={{
                      fontSize: '0.8rem',
                      color: 'var(--text-muted)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '8px',
                      listStyleType: 'square',
                      paddingLeft: '16px'
                    }}>
                      <li>Book @ $0 available for check-in</li>
                      <li>Complimentary High-Tea in the evening</li>
                      <li>20% off on 1 session of 60 mins Spa</li>
                      <li>Enjoy Happy Hours with 2+1 offer at bar</li>
                    </ul>
                    <span style={{ fontSize: '0.75rem', color: 'var(--color-secondary)', cursor: 'pointer', fontWeight: 700 }}>View Details</span>
                  </div>

                  {/* Option Right (Price & Select) */}
                  <div style={{ borderLeft: '1px solid var(--border-color)', paddingLeft: '20px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-end', gap: '12px' }}>
                    <div style={{ textAlign: 'right' }}>
                      <span style={{ fontSize: '1.45rem', fontWeight: 900, color: '#1a1a1a', display: 'block' }}>
                        ${room.pricePerHour}
                      </span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>
                        + ${taxPrice} taxes & fees / Night
                      </span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--color-success)', display: 'block', fontWeight: 700, marginTop: '4px' }}>
                        Book @ $0 available
                      </span>
                    </div>

                    <button
                      onClick={onBook}
                      className="btn btn-primary"
                      style={{ padding: '8px 24px', borderRadius: '4px', width: '100%', fontSize: '0.85rem' }}
                    >
                      SELECT
                    </button>
                  </div>

                </div>

              </div>
            )}

            {activeSubTab === 'Amenities' && (
              <div className="glass-panel" style={{ backgroundColor: '#fff', padding: '24px', textAlign: 'left' }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '16px', color: '#1a1a1a' }}>Property Amenities</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }}>
                  {room.amenities.map((amenity, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                      <span style={{ color: 'var(--color-primary)' }}>✔</span>
                      <span>{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeSubTab === 'Property Policies' && (
              <div className="glass-panel" style={{ backgroundColor: '#fff', padding: '24px', textAlign: 'left' }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '16px', color: '#1a1a1a' }}>Hotel Rules & Policies</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  <p>• <strong>Check-in:</strong> Check-in time is 2:00 PM. Early check-in is subject to availability and may incur extra charges.</p>
                  <p>• <strong>Check-out:</strong> Check-out time is 12:00 PM. Guest extension options are available upon request.</p>
                  <p>• <strong>Cancellation:</strong> Free cancellation is allowed up to 24 hours prior to check-in time slot.</p>
                  <p>• <strong>ID Proof:</strong> All guests must present a valid government-issued photo ID (Aadhar card, Passport) at check-in.</p>
                </div>
              </div>
            )}

            {activeSubTab === 'Location' && (
              <div className="glass-panel" style={{ backgroundColor: '#fff', padding: '24px', textAlign: 'left' }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '8px', color: '#1a1a1a' }}>Location Details</h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '12px' }}>
                  Conveniently situated in the {room.location} region. Easy accessibility to key transit terminals.
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', color: 'var(--color-secondary)', fontWeight: 700 }}>
                  <span>🚗 2.3 km drive to nearby landmarks</span>
                  <span>|</span>
                  <span>✈ 14.5 km from local airport terminal</span>
                </div>
              </div>
            )}

            {activeSubTab === 'Guest Reviews' && (
              <div className="glass-panel" style={{ backgroundColor: '#fff', padding: '24px', textAlign: 'left' }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '16px', color: '#1a1a1a' }}>Guest Reviews</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '12px' }}>
                    <div style={{ display: 'flex', justify: 'space-between', marginBottom: '6px' }}>
                      <strong>Vignesh R.</strong>
                      <span style={{ color: 'var(--color-success)', fontWeight: 800 }}>5/5 Excellent</span>
                    </div>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>"Fabulous stay! The hospitality was top-notch, check-in was swift, and the swimming pool was immaculate."</p>
                  </div>
                  <div>
                    <div style={{ display: 'flex', justify: 'space-between', marginBottom: '6px' }}>
                      <strong>John Doe</strong>
                      <span style={{ color: 'var(--color-success)', fontWeight: 800 }}>4/5 Very Good</span>
                    </div>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>"Very comfortable rooms and convenient location. The complimentary breakfast had a wide range of options."</p>
                  </div>
                </div>
              </div>
            )}

          </div>

          {/* RIGHT SIDEBAR COLUMN */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', textAlign: 'left' }}>
            
            {/* Sidebar Pricing & CTA Card */}
            <div className="glass-panel" style={{ backgroundColor: '#fff', padding: '24px', border: '1px solid var(--border-color)', borderRadius: '12px' }}>
              <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '16px', marginBottom: '16px' }}>
                <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#1a1a1a', marginBottom: '4px' }}>Double Bed Room</h4>
                <div style={{ display: 'flex', gap: '8px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  <span>👤 {guestsCount} Guests</span>
                  <span>|</span>
                  <span>🚪 1 Room</span>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <span style={{ fontSize: '1.6rem', fontWeight: 900, color: '#1a1a1a' }}>
                    ${room.pricePerHour}
                  </span>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-light)', fontWeight: 500 }}>
                    Per Night
                  </span>
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  + ${taxPrice} taxes & fees
                </div>
                
                <div style={{ fontSize: '0.75rem', color: 'var(--color-success)', fontWeight: 700, marginTop: '4px' }}>
                  ✔ Free Cancellation Till Tomorrow
                </div>
                <div style={{ fontSize: '0.75rem', color: '#ff3f1a', fontWeight: 700 }}>
                  ❤ Couple Friendly Stays
                </div>
              </div>

              <button
                onClick={onBook}
                className="search-btn"
                style={{
                  width: '100%',
                  padding: '12px',
                  borderRadius: '6px',
                  fontSize: '1rem',
                  fontWeight: 800,
                  boxShadow: '0 4px 15px rgba(239, 63, 25, 0.2)'
                }}
              >
                Book This Stay Option
              </button>
            </div>

            {/* ICICI Bank Offer Card */}
            <div className="glass-panel" style={{
              backgroundColor: '#fff',
              border: '1px solid var(--border-color)',
              borderRadius: '12px',
              padding: '16px',
              display: 'flex',
              gap: '12px',
              alignItems: 'flex-start'
            }}>
              <div style={{
                background: '#f2f4f8',
                borderRadius: '50%',
                padding: '8px',
                color: 'var(--color-secondary)',
                fontWeight: 900,
                fontSize: '1rem',
                flexShrink: 0
              }}>
                %
              </div>
              <div>
                <strong style={{ fontSize: '0.8rem', color: '#1a1a1a', display: 'block', marginBottom: '2px' }}>Use ICICIEMI Code</strong>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', lineHeight: '1.3' }}>
                  Get 10% Instant Discount paying with ICICI Bank Credit Cards EMI transactions.
                </p>
                <span style={{ fontSize: '0.7rem', color: 'var(--color-secondary)', fontWeight: 700, cursor: 'pointer', marginTop: '6px', display: 'block' }}>
                  + 2 more offers
                </span>
              </div>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default HotelInfoPage;
