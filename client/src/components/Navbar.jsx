import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <span>🏥</span>
        MediConnect
      </div>

      <div className="navbar-links">
        <NavLink to="/" end className={({ isActive }) => isActive ? 'active' : ''}>Dashboard</NavLink>
        <NavLink to="/hospitals" className={({ isActive }) => isActive ? 'active' : ''}>Hospitals</NavLink>
        <NavLink to="/appointments" className={({ isActive }) => isActive ? 'active' : ''}>Appointments</NavLink>
        <NavLink to="/chat" className={({ isActive }) => isActive ? 'active' : ''}>Chat</NavLink>
        <NavLink to="/sos" className={({ isActive }) => isActive ? 'active' : ''}>🆘 SOS</NavLink>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '.75rem' }}>
        <span style={{ fontSize: '.8125rem', color: 'var(--text-muted)' }}>{user?.email}</span>
        <button className="btn btn-ghost btn-sm" onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  );
}
