import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Clock, Stethoscope } from 'lucide-react';

export default function Home() {
  return (
    <div className="page-transition">
      <section style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center', minHeight: '600px' }}>
        <div>
          <h1 style={{ fontSize: '3.5rem', marginBottom: '1.5rem', color: '#0f172a' }}>
            Advanced Healthcare <br/>
            <span style={{ color: 'var(--primary)' }}>Made Simple.</span>
          </h1>
          <p style={{ fontSize: '1.125rem', marginBottom: '2.5rem', maxWidth: '500px' }}>
            Manage your hospital's daily operations seamlessly. CoreHealth brings doctors, patients, and staff under one unified digital platform with cutting-edge UI.
          </p>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <Link to="/login" className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.05rem' }}>
              Access Dashboard <ArrowRight size={20} />
            </Link>
            <Link to="/about" className="btn btn-secondary" style={{ padding: '1rem 2rem', fontSize: '1.05rem' }}>
              Learn More
            </Link>
          </div>
        </div>
        <div className="glass-panel" style={{ height: '500px', display: 'flex', justifyContent: 'center', alignItems: 'center', overflow: 'hidden', padding: '1rem', background: '#e0e7ff' }}>
           <img 
             src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
             alt="Modern Hospital Building"
             style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 'var(--radius-md)' }} 
           />
        </div>
      </section>

      <section style={{ marginTop: '5rem', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem' }}>
        <div className="glass-card" style={{ padding: '2rem' }}>
          <Shield size={40} color="var(--primary)" style={{ marginBottom: '1rem' }} />
          <h3 style={{ marginBottom: '0.5rem' }}>Secure Records</h3>
          <p>Top-tier encryption ensures all patient and doctor details are safely stored.</p>
        </div>
        <div className="glass-card" style={{ padding: '2rem' }}>
          <Clock size={40} color="var(--primary)" style={{ marginBottom: '1rem' }} />
          <h3 style={{ marginBottom: '0.5rem' }}>Real-time Updates</h3>
          <p>Instant synchronization across the entire hospital network for better care.</p>
        </div>
        <div className="glass-card" style={{ padding: '2rem' }}>
          <Stethoscope size={40} color="var(--primary)" style={{ marginBottom: '1rem' }} />
          <h3 style={{ marginBottom: '0.5rem' }}>Doctor Management</h3>
          <p>Easily track physician availability, scheduling, and specializations.</p>
        </div>
      </section>
    </div>
  );
}
