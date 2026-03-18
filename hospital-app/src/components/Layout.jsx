import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Users, UserRound, LogOut, HeartPulse } from 'lucide-react';

export default function Layout() {
  const navigate = useNavigate();
  
  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div className="dashboard-layout page-transition">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <HeartPulse size={32} />
          <span>CoreHealth</span>
        </div>
        
        <nav className="nav-links">
          <NavLink to="/dashboard" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <LayoutDashboard /> Dashboard
          </NavLink>
          <NavLink to="/patients" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <Users /> Patients
          </NavLink>
          <NavLink to="/doctors" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <UserRound /> Doctors
          </NavLink>
        </nav>

        <button onClick={handleLogout} className="btn nav-item" style={{ background: 'transparent', width: '100%', justifyContent: 'flex-start', padding: '0.875rem 1rem' }}>
          <LogOut /> Logout
        </button>
      </aside>
      
      <main className="dashboard-content">
        <Outlet />
      </main>
    </div>
  );
}
