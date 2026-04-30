import { useState } from 'react';
import api from '../api';

export default function SOSPage() {
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [error, setError] = useState('');
  const [location, setLocation] = useState(null);

  async function handleSOS() {
    setStatus('sending');
    setError('');

    // Get current location
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.');
      setStatus('error');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        setLocation({ latitude, longitude });

        try {
          // GeoJSON point format for PostGIS
          await api.post('/sos/', {
            location: {
              type: 'Point',
              coordinates: [longitude, latitude],
            },
          });
          setStatus('sent');
        } catch (err) {
          setError(err.response?.data?.detail || 'Failed to send SOS alert. Please try again.');
          setStatus('error');
        }
      },
      (geoErr) => {
        setError('Location access denied. Please enable location services.');
        setStatus('error');
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }

  return (
    <div className="page" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: 'calc(100vh - 80px)' }}>
      <div style={{ textAlign: 'center', maxWidth: '400px' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '.5rem' }}>🆘 Emergency SOS</h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: '3rem' }}>
          Press the button below to alert the nearest hospital and your emergency contacts.
        </p>

        {status === 'idle' && (
          <button className="sos-btn" onClick={handleSOS}>
            SOS
          </button>
        )}

        {status === 'sending' && (
          <div>
            <div className="spinner" style={{ width: 48, height: 48, borderWidth: 4 }} />
            <p style={{ marginTop: '1.5rem', color: 'var(--text-muted)' }}>Getting your location & sending alert...</p>
          </div>
        )}

        {status === 'sent' && (
          <div className="card" style={{ textAlign: 'center' }}>
            <p style={{ fontSize: '3rem', marginBottom: '.5rem' }}>✅</p>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '.5rem' }}>SOS Alert Sent!</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>
              Emergency services have been notified.
              {location && (
                <span> Your location: {location.latitude.toFixed(4)}, {location.longitude.toFixed(4)}</span>
              )}
            </p>
            <button className="btn btn-outline" onClick={() => setStatus('idle')}>
              Dismiss
            </button>
          </div>
        )}

        {status === 'error' && (
          <div className="card" style={{ textAlign: 'center' }}>
            <p style={{ fontSize: '3rem', marginBottom: '.5rem' }}>⚠️</p>
            <p style={{ color: 'var(--danger-500)', marginBottom: '1rem' }}>{error}</p>
            <button className="btn btn-danger" onClick={handleSOS}>
              Retry SOS
            </button>
          </div>
        )}

        <p style={{ marginTop: '3rem', fontSize: '.75rem', color: 'var(--gray-600)' }}>
          This will share your location with emergency responders.
        </p>
      </div>
    </div>
  );
}
