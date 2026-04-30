import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const { requestOtp, verifyOtp, loading } = useAuth();
  const [step, setStep] = useState('email'); // 'email' | 'otp'
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');

  async function handleSendOtp(e) {
    e.preventDefault();
    setError('');
    const res = await requestOtp(email);
    if (res.success) {
      setStep('otp');
    } else {
      setError(res.error);
    }
  }

  async function handleVerify(e) {
    e.preventDefault();
    setError('');
    const res = await verifyOtp(email, otp);
    if (!res.success) {
      setError(res.error);
    }
  }

  return (
    <div className="login-page">
      <div className="card login-card">
        <h1>🏥 MediConnect</h1>
        <p className="subtitle">Hospital Appointment System</p>

        {step === 'email' ? (
          <form onSubmit={handleSendOtp}>
            <div className="input-group">
              <label htmlFor="email">Email address</label>
              <input
                id="email"
                className="input"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoFocus
              />
            </div>
            {error && <p className="error">{error}</p>}
            <button className="btn btn-primary btn-lg btn-full" type="submit" disabled={loading}>
              {loading ? 'Sending...' : 'Send OTP'}
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerify}>
            <p style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '.875rem' }}>
              OTP sent to <strong style={{ color: 'var(--text)' }}>{email}</strong>
            </p>
            <div className="input-group">
              <label htmlFor="otp">Enter 6-digit OTP</label>
              <input
                id="otp"
                className="input"
                type="text"
                placeholder="123456"
                maxLength={6}
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                required
                autoFocus
              />
            </div>
            {error && <p className="error">{error}</p>}
            <button className="btn btn-primary btn-lg btn-full" type="submit" disabled={loading}>
              {loading ? 'Verifying...' : 'Verify & Login'}
            </button>
            <button type="button" className="btn btn-ghost btn-full" onClick={() => { setStep('email'); setError(''); }}>
              ← Use a different email
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
