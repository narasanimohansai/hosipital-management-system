import { useState, useEffect } from 'react';

export default function Patients() {
  const [patients, setPatients] = useState([]);
  const [formData, setFormData] = useState({ name: '', age: '', gender: 'Male', contact: '', disease: '' });

  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/patients', {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      if (res.ok) setPatients(await res.json());
    } catch (e) {
      console.error(e);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetch('http://localhost:5000/api/patients', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      },
      body: JSON.stringify(formData)
    });
    setFormData({ name: '', age: '', gender: 'Male', contact: '', disease: '' });
    fetchPatients();
  };

  const deletePatient = async (id) => {
    await fetch(`http://localhost:5000/api/patients/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
    });
    fetchPatients();
  };

  return (
    <div className="page-transition">
      <div className="header">
        <h2>Patient Management</h2>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
        <div className="glass-panel" style={{ padding: '2rem', height: 'fit-content' }}>
          <h3 style={{ marginBottom: '1.5rem' }}>Add New Patient</h3>
          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <label className="input-label">FullName</label>
              <input type="text" required className="input-field" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
            </div>
            <div className="input-group" style={{ flexDirection: 'row', gap: '1rem' }}>
              <div style={{ flex: 1 }}>
                <label className="input-label">Age</label>
                <input type="number" required className="input-field" value={formData.age} onChange={e => setFormData({...formData, age: e.target.value})} />
              </div>
              <div style={{ flex: 1 }}>
                <label className="input-label">Gender</label>
                <select className="input-field" value={formData.gender} onChange={e => setFormData({...formData, gender: e.target.value})}>
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>
              </div>
            </div>
            <div className="input-group">
              <label className="input-label">Contact Number</label>
              <input type="text" required className="input-field" value={formData.contact} onChange={e => setFormData({...formData, contact: e.target.value})} />
            </div>
            <div className="input-group">
              <label className="input-label">Disease / Condition</label>
              <input type="text" required className="input-field" value={formData.disease} onChange={e => setFormData({...formData, disease: e.target.value})} />
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>Save Patient</button>
          </form>
        </div>

        <div className="glass-panel" style={{ padding: '2rem' }}>
          <h3 style={{ marginBottom: '1.5rem' }}>Patient Directory</h3>
          <table className="data-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Age/Gender</th>
                <th>Disease</th>
                <th>Contact</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {patients.map(p => (
                <tr key={p._id}>
                  <td>{p.name}</td>
                  <td>{p.age} / {p.gender}</td>
                  <td>
                    <span className="badge badge-warning">{p.disease}</span>
                  </td>
                  <td>{p.contact}</td>
                  <td>
                    <button className="btn" style={{ padding: '0.4rem 0.8rem', background: '#fee2e2', color: '#991b1b', fontSize: '0.8rem' }} onClick={() => deletePatient(p._id)}>
                      Discharge
                    </button>
                  </td>
                </tr>
              ))}
              {patients.length === 0 && (
                <tr>
                  <td colSpan="5" style={{ textAlign: 'center', padding: '2rem' }}>No patients found in records.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
