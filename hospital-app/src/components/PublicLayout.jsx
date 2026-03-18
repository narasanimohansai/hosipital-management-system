import { Outlet, Link } from 'react-router-dom';
import { HeartPulse } from 'lucide-react';

export default function PublicLayout() {
  return (
    <div className="container page-transition">
      <nav className="public-nav">
        <Link to="/" className="sidebar-brand" style={{ textDecoration: 'none' }}>
          <HeartPulse size={32} /> CoreHealth
        </Link>
        <div className="public-nav-links">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/login" className="btn btn-primary" style={{ padding: '0.5rem 1.25rem', marginLeft: '1rem', color: 'white' }}>Login</Link>
        </div>
      </nav>
      <main style={{ padding: '2rem 0' }}>
        <Outlet />
      </main>
    </div>
  );
}
