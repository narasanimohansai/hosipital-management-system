import { useState, useEffect } from 'react';

export default function Doctors() {
  const [doctors, setDoctors] = useState([]);
  const [formData, setFormData] = useState({ name: '', specialization: '', experience: '', contact: '' });

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/doctors', {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      if (res.ok) setDoctors(await res.json());
    } catch (e) {}
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetch('http://localhost:5000/api/doctors', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      },
      body: JSON.stringify(formData)
    });
    setFormData({ name: '', specialization: '', experience: '', contact: '' });
    fetchDoctors();
  };

  const deleteDoctor = async (id) => {
    await fetch(`http://localhost:5000/api/doctors/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
    });
    fetchDoctors();
  };

  return (
    <div className="page-transition">
      <div className="header">
        <h2>Doctor Management</h2>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
        <div className="glass-panel" style={{ padding: '2rem', height: 'fit-content' }}>
          <h3 style={{ marginBottom: '1.5rem' }}>Add New Doctor</h3>
          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <label className="input-label">Dr. Name</label>
              <input type="text" required className="input-field" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
            </div>
            <div className="input-group">
              <label className="input-label">Specialization</label>
              <input type="text" required className="input-field" value={formData.specialization} onChange={e => setFormData({...formData, specialization: e.target.value})} />
            </div>
            <div className="input-group">
              <label className="input-label">Experience (Years)</label>
              <input type="number" required className="input-field" value={formData.experience} onChange={e => setFormData({...formData, experience: e.target.value})} />
            </div>
            <div className="input-group">
              <label className="input-label">Contact Number</label>
              <input type="text" required className="input-field" value={formData.contact} onChange={e => setFormData({...formData, contact: e.target.value})} />
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>Register Doctor</button>
          </form>
        </div>

        <div className="glass-panel" style={{ padding: '2rem' }}>
          <h3 style={{ marginBottom: '1.5rem' }}>Doctor Roster</h3>
          <table className="data-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Specialization</th>
                <th>Experience</th>
                <th>Contact</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {doctors.map(d => (
                <tr key={d._id}>
                  <td>{d.name}</td>
                  <td>{d.specialization}</td>
                  <td>{d.experience} Yrs</td>
                  <td>{d.contact}</td>
                  <td>
                    <span className="badge badge-success">Available</span>
                  </td>
                  <td>
                    <button className="btn" style={{ padding: '0.4rem 0.8rem', background: '#fee2e2', color: '#991b1b', fontSize: '0.8rem' }} onClick={() => deleteDoctor(d._id)}>
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
              {doctors.length === 0 && (
                <tr>
                  <td colSpan="6" style={{ textAlign: 'center', padding: '2rem' }}>No doctors found in directory.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
