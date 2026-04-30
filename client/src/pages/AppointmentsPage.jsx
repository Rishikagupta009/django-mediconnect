import { useState, useEffect } from 'react';
import api from '../api';

export default function AppointmentsPage() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchAppointments() {
      try {
        const res = await api.get('/appointments/');
        setAppointments(res.data.results || []);
      } catch (err) {
        console.error('Failed to fetch appointments:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchAppointments();
  }, []);

  async function handleCancel(id) {
    if (!confirm('Cancel this appointment?')) return;
    try {
      await api.patch(`/appointments/${id}/`, { status: 'cancelled' });
      setAppointments((prev) =>
        prev.map((a) => (a.id === id ? { ...a, status: 'cancelled' } : a))
      );
    } catch (err) {
      alert('Failed to cancel appointment');
    }
  }

  if (loading) {
    return <div className="loading-page"><div className="spinner" /></div>;
  }

  return (
    <div className="page">
      <div className="page-header">
        <h1>📋 My Appointments</h1>
        <p>View and manage your scheduled appointments</p>
      </div>

      {appointments.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
          <p style={{ fontSize: '2rem', marginBottom: '.5rem' }}>📅</p>
          <p style={{ color: 'var(--text-muted)' }}>No appointments yet. Find a hospital to book one.</p>
        </div>
      ) : (
        <div className="grid grid-2">
          {appointments.map((apt) => (
            <div key={apt.id} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '.75rem' }}>
                <div>
                  <h3 style={{ fontWeight: 600, fontSize: '1rem' }}>{apt.doctor_name || `Doctor #${apt.slot}`}</h3>
                  <p style={{ fontSize: '.8125rem', color: 'var(--text-muted)' }}>Slot #{apt.slot}</p>
                </div>
                <span className={`badge ${
                  apt.status === 'scheduled' ? 'badge-info' :
                  apt.status === 'completed' ? 'badge-success' :
                  apt.status === 'cancelled' ? 'badge-danger' :
                  'badge-warning'
                }`}>
                  {apt.status}
                </span>
              </div>

              {apt.problem_categories?.length > 0 && (
                <div style={{ display: 'flex', gap: '.375rem', flexWrap: 'wrap', marginBottom: '.75rem' }}>
                  {apt.problem_categories.map((cat, i) => (
                    <span key={i} className="badge badge-warning">{cat}</span>
                  ))}
                </div>
              )}

              {apt.status === 'scheduled' && (
                <button className="btn btn-danger btn-sm" onClick={() => handleCancel(apt.id)}>
                  Cancel
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
