import { Users, UserRound, Activity, Calendar } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Dashboard() {
  const [stats, setStats] = useState({ patients: 0, doctors: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = localStorage.getItem('token');
        const headers = { 'Authorization': `Bearer ${token}` };
        
        const [pRes, dRes] = await Promise.all([
          fetch('http://localhost:5000/api/patients', { headers }),
          fetch('http://localhost:5000/api/doctors', { headers })
        ]);
        
        if (pRes.ok && dRes.ok) {
          const pData = await pRes.json();
          const dData = await dRes.json();
          setStats({ patients: pData.length, doctors: dData.length });
        }
      } catch (e) {
        console.error("Dashboard fetch error", e);
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="page-transition">
      <div className="header">
        <div>
          <h2>Overview Dashboard</h2>
          <p>Welcome back! Here's what's happening today.</p>
        </div>
      </div>
      
      <div className="grid-cards" style={{ marginBottom: '3rem' }}>
        <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <div style={{ padding: '1rem', background: '#e0e7ff', borderRadius: 'var(--radius-md)' }}>
            <Users size={28} color="var(--primary)" />
          </div>
          <div>
            <p style={{ margin: 0, fontWeight: 500 }}>Total Patients</p>
            <h2 style={{ margin: 0, fontSize: '2rem' }}>{stats.patients}</h2>
          </div>
        </div>
        
        <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <div style={{ padding: '1rem', background: '#dcfce7', borderRadius: 'var(--radius-md)' }}>
            <UserRound size={28} color="var(--secondary)" />
          </div>
          <div>
            <p style={{ margin: 0, fontWeight: 500 }}>Active Doctors</p>
            <h2 style={{ margin: 0, fontSize: '2rem' }}>{stats.doctors}</h2>
          </div>
        </div>
        
        <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <div style={{ padding: '1rem', background: '#fef3c7', borderRadius: 'var(--radius-md)' }}>
            <Activity size={28} color="#d97706" />
          </div>
          <div>
            <p style={{ margin: 0, fontWeight: 500 }}>System Status</p>
            <h2 style={{ margin: 0, fontSize: '1.5rem', marginTop: '0.2rem' }}>Online & Secure</h2>
          </div>
        </div>
      </div>
      
      <div className="glass-panel" style={{ padding: '2rem' }}>
        <h3 style={{ marginBottom: '1.5rem' }}>Recent Hospital Activity</h3>
        <p>Your systems are running perfectly. Use the sidebar to navigate to Patients or Doctors and manage your hospital's records.</p>
      </div>
    </div>
  );
}
