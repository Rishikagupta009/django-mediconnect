import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api';

const STEPS = ['Select Doctor', 'Pick Slot', 'Confirm'];

export default function BookingPage() {
  const { hospitalId } = useParams();
  const navigate = useNavigate();

  const [step, setStep] = useState(0);
  const [doctors, setDoctors] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [slots, setSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState(false);
  const [error, setError] = useState('');

  // Fetch doctors for this hospital
  useEffect(() => {
    async function fetchDoctors() {
      try {
        const res = await api.get('/doctors/');
        const hospitalDoctors = (res.data.results || []).filter(
          (d) => String(d.hospital) === String(hospitalId)
        );
        setDoctors(hospitalDoctors);
      } catch (err) {
        console.error('Failed to fetch doctors:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchDoctors();
  }, [hospitalId]);

  // Fetch available slots for the selected doctor
  useEffect(() => {
    if (!selectedDoctor) return;
    async function fetchSlots() {
      try {
        const res = await api.get('/slots/');
        const doctorSlots = (res.data.results || []).filter(
          (s) => String(s.doctor) === String(selectedDoctor.id) && s.status === 'available'
        );
        setSlots(doctorSlots);
      } catch (err) {
        console.error('Failed to fetch slots:', err);
      }
    }
    fetchSlots();
  }, [selectedDoctor]);

  async function handleBook() {
    setBooking(true);
    setError('');
    try {
      await api.post('/appointments/', { slot: selectedSlot.id });
      navigate('/appointments');
    } catch (err) {
      setError(err.response?.data?.detail || err.response?.data?.[0] || 'Booking failed. Try again.');
    } finally {
      setBooking(false);
    }
  }

  if (loading) {
    return <div className="loading-page"><div className="spinner" /></div>;
  }

  return (
    <div className="page">
      <div className="page-header">
        <h1>📅 Book an Appointment</h1>
        <p>Follow the steps to schedule your visit</p>
      </div>

      {/* Wizard steps */}
      <div className="wizard-steps">
        {STEPS.map((label, i) => (
          <div key={label} className={`wizard-step ${i === step ? 'active' : ''} ${i < step ? 'done' : ''}`}>
            {label}
          </div>
        ))}
      </div>

      {/* Step 0 — Select Doctor */}
      {step === 0 && (
        <div>
          {doctors.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
              <p style={{ color: 'var(--text-muted)' }}>No doctors available at this hospital yet.</p>
            </div>
          ) : (
            <div className="grid grid-2">
              {doctors.map((doc) => (
                <div
                  key={doc.id}
                  className="card"
                  onClick={() => { setSelectedDoctor(doc); setStep(1); }}
                  style={{ cursor: 'pointer', border: selectedDoctor?.id === doc.id ? '1px solid var(--primary-500)' : undefined }}
                >
                  <h3 style={{ fontWeight: 600 }}>{doc.name}</h3>
                  <p style={{ fontSize: '.875rem', color: 'var(--text-muted)' }}>{doc.qualification}</p>
                  <div style={{ display: 'flex', gap: '.5rem', marginTop: '.5rem', flexWrap: 'wrap' }}>
                    <span className="badge badge-info">⭐ {doc.average_rating ?? doc.rating ?? 0}</span>
                    <span className="badge badge-success">{doc.experience_years}y exp</span>
                  </div>
                  {doc.specialties?.length > 0 && (
                    <div style={{ display: 'flex', gap: '.375rem', marginTop: '.5rem', flexWrap: 'wrap' }}>
                      {doc.specialties.map((s, i) => (
                        <span key={i} className="badge badge-warning">{s}</span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Step 1 — Pick Slot */}
      {step === 1 && (
        <div>
          <p style={{ marginBottom: '1rem', color: 'var(--text-muted)' }}>
            Available slots for <strong style={{ color: 'var(--text)' }}>{selectedDoctor?.name}</strong>
          </p>
          {slots.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
              <p style={{ color: 'var(--text-muted)' }}>No available slots. Check back later.</p>
            </div>
          ) : (
            <div className="grid grid-3">
              {slots.map((slot) => (
                <div
                  key={slot.id}
                  className="card"
                  onClick={() => { setSelectedSlot(slot); setStep(2); }}
                  style={{ cursor: 'pointer', textAlign: 'center', border: selectedSlot?.id === slot.id ? '1px solid var(--primary-500)' : undefined }}
                >
                  <p style={{ fontWeight: 600 }}>{slot.date}</p>
                  <p style={{ color: 'var(--accent-400)', fontSize: '1.125rem', fontWeight: 700 }}>{slot.start_time}</p>
                  <p style={{ fontSize: '.8125rem', color: 'var(--text-muted)' }}>{slot.duration} min</p>
                </div>
              ))}
            </div>
          )}
          <button className="btn btn-ghost" onClick={() => setStep(0)} style={{ marginTop: '1rem' }}>
            ← Back to Doctors
          </button>
        </div>
      )}

      {/* Step 2 — Confirm */}
      {step === 2 && (
        <div className="card" style={{ maxWidth: '500px' }}>
          <h2 style={{ fontSize: '1.125rem', fontWeight: 700, marginBottom: '1.5rem' }}>Confirm Booking</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '.75rem', marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)' }}>Doctor</span>
              <strong>{selectedDoctor?.name}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)' }}>Date</span>
              <strong>{selectedSlot?.date}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)' }}>Time</span>
              <strong>{selectedSlot?.start_time}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)' }}>Duration</span>
              <strong>{selectedSlot?.duration} min</strong>
            </div>
          </div>
          {error && <p className="error" style={{ marginBottom: '1rem', color: 'var(--danger-500)', fontSize: '.875rem' }}>{error}</p>}
          <div style={{ display: 'flex', gap: '.75rem' }}>
            <button className="btn btn-ghost" onClick={() => setStep(1)}>← Back</button>
            <button className="btn btn-primary btn-lg" onClick={handleBook} disabled={booking} style={{ flex: 1 }}>
              {booking ? 'Booking...' : '✓ Confirm Appointment'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
