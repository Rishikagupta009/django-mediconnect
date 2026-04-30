import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';
import { useAuth } from '../context/AuthContext';

export default function DashboardPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState({ hospitals: 0, appointments: 0, doctors: 0 });
  const [upcoming, setUpcoming] = useState([]);

  useEffect(() => {
    async function fetchData() {
      try {
        const [hospRes, apptRes, docRes] = await Promise.all([
          api.get('/hospitals/'),
          api.get('/appointments/'),
          api.get('/doctors/'),
        ]);
        setStats({
          hospitals: hospRes.data.count ?? hospRes.data.results?.length ?? 0,
          appointments: apptRes.data.count ?? apptRes.data.results?.length ?? 0,
          doctors: docRes.data.count ?? docRes.data.results?.length ?? 0,
        });
        setUpcoming((apptRes.data.results || []).slice(0, 5));
      } catch (err) {
        console.error('Dashboard fetch error:', err);
      }
    }
    fetchData();
  }, []);

  return (
    <div className="page">
      <div className="page-header">
        <h1>Welcome back{user?.email ? `, ${user.email.split('@')[0]}` : ''} 👋</h1>
        <p>Here's an overview of your medical dashboard</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-3" style={{ marginBottom: '2rem' }}>
        <div className="card stat-card">
          <div className="stat-icon stat-icon-blue">🏥</div>
          <div className="stat-info">
            <h3>{stats.hospitals}</h3>
            <p>Hospitals</p>
          </div>
        </div>
        <div className="card stat-card">
          <div className="stat-icon stat-icon-green">👨‍⚕️</div>
          <div className="stat-info">
            <h3>{stats.doctors}</h3>
            <p>Doctors</p>
          </div>
        </div>
        <div className="card stat-card">
          <div className="stat-icon stat-icon-orange">📋</div>
          <div className="stat-info">
            <h3>{stats.appointments}</h3>
            <p>My Appointments</p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-4" style={{ marginBottom: '2rem' }}>
        <Link to="/hospitals" className="card" style={{ textAlign: 'center', textDecoration: 'none', color: 'var(--text)' }}>
          <div style={{ fontSize: '2rem', marginBottom: '.5rem' }}>🔍</div>
          <p style={{ fontWeight: 600 }}>Find Hospital</p>
        </Link>
        <Link to="/appointments" className="card" style={{ textAlign: 'center', textDecoration: 'none', color: 'var(--text)' }}>
          <div style={{ fontSize: '2rem', marginBottom: '.5rem' }}>📅</div>
          <p style={{ fontWeight: 600 }}>My Appointments</p>
        </Link>
        <Link to="/chat" className="card" style={{ textAlign: 'center', textDecoration: 'none', color: 'var(--text)' }}>
          <div style={{ fontSize: '2rem', marginBottom: '.5rem' }}>💬</div>
          <p style={{ fontWeight: 600 }}>Chat</p>
        </Link>
        <Link to="/sos" className="card" style={{ textAlign: 'center', textDecoration: 'none', color: 'var(--text)' }}>
          <div style={{ fontSize: '2rem', marginBottom: '.5rem' }}>🆘</div>
          <p style={{ fontWeight: 600 }}>Emergency SOS</p>
        </Link>
      </div>

      {/* Upcoming Appointments */}
      <div className="card">
        <h2 style={{ fontSize: '1.125rem', fontWeight: 700, marginBottom: '1rem' }}>Upcoming Appointments</h2>
        {upcoming.length === 0 ? (
          <p style={{ color: 'var(--text-muted)' }}>No upcoming appointments. <Link to="/hospitals">Book one now →</Link></p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '.75rem' }}>
            {upcoming.map((apt) => (
              <div key={apt.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '.75rem', background: 'var(--bg-glass)', borderRadius: 'var(--radius-md)' }}>
                <div>
                  <p style={{ fontWeight: 600 }}>{apt.doctor_name || 'Doctor'}</p>
                  <p style={{ fontSize: '.8125rem', color: 'var(--text-muted)' }}>Slot #{apt.slot}</p>
                </div>
                <span className={`badge ${apt.status === 'scheduled' ? 'badge-info' : apt.status === 'completed' ? 'badge-success' : 'badge-warning'}`}>
                  {apt.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
