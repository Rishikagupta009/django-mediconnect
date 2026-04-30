import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';

export default function HospitalsPage() {
  const [hospitals, setHospitals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    async function fetchHospitals() {
      try {
        const res = await api.get('/hospitals/');
        setHospitals(res.data.results || []);
      } catch (err) {
        console.error('Failed to fetch hospitals:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchHospitals();
  }, []);

  const filtered = hospitals.filter((h) =>
    h.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="page">
      <div className="page-header">
        <h1>🏥 Find a Hospital</h1>
        <p>Browse nearby hospitals and book appointments with specialists</p>
      </div>

      <div style={{ marginBottom: '1.5rem' }}>
        <input
          className="input"
          type="text"
          placeholder="Search hospitals by name..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{ width: '100%', maxWidth: '480px' }}
        />
      </div>

      {loading ? (
        <div className="loading-page"><div className="spinner" /></div>
      ) : filtered.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
          <p style={{ fontSize: '2rem', marginBottom: '.5rem' }}>🔍</p>
          <p style={{ color: 'var(--text-muted)' }}>No hospitals found. Try a different search term.</p>
        </div>
      ) : (
        <div className="grid grid-2">
          {filtered.map((hospital) => (
            <div key={hospital.id} className="card hospital-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <h3>{hospital.name}</h3>
                <span className={`badge ${hospital.open_status ? 'badge-success' : 'badge-danger'}`}>
                  {hospital.open_status ? 'Open' : 'Closed'}
                </span>
              </div>

              <div className="hospital-meta">
                <span className="badge badge-info">⭐ {hospital.average_rating ?? hospital.rating ?? 0}</span>
              </div>

              {hospital.specialties?.length > 0 && (
                <div className="hospital-specialties">
                  {hospital.specialties.map((spec, i) => (
                    <span key={i} className="badge badge-info">{spec}</span>
                  ))}
                </div>
              )}

              <Link to={`/book/${hospital.id}`} className="btn btn-primary btn-sm" style={{ alignSelf: 'flex-start', marginTop: '.5rem' }}>
                Book Appointment →
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
