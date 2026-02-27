import React, { useState } from 'react';
import { Activity, Heart, Pill, AlertCircle, LogOut } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import '../../styles/RoleDashboards.css';

function NurseDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('vitals');

  const assignedPatients = [
    { id: 1, name: 'John Doe', room: '101', ward: 'ICU', status: 'Critical' },
    { id: 2, name: 'Jane Smith', room: '205', ward: 'General', status: 'Stable' },
    { id: 3, name: 'Robert Johnson', room: '110', ward: 'ICU', status: 'Improving' },
  ];

  const vitalsSigns = [
    { id: 1, patient: 'John Doe', time: '2024-02-15 10:30 AM', bp: '120/80', temp: '98.6°F', pulse: '72' },
    { id: 2, patient: 'Jane Smith', time: '2024-02-15 11:00 AM', bp: '110/70', temp: '98.4°F', pulse: '68' },
  ];

  const medications = [
    { id: 1, patient: 'John Doe', medicine: 'Lisinopril', time: '10:00 AM', status: 'Administered' },
    { id: 2, patient: 'Jane Smith', medicine: 'Metformin', time: '2:00 PM', status: 'Pending' },
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div>
          <h1>👩‍⚕️ Nurse Dashboard</h1>
          <p>Welcome, {user?.name}</p>
        </div>
        <button className="logout-btn" onClick={handleLogout}>
          <LogOut size={20} /> Logout
        </button>
      </div>

      <div className="quick-stats">
        <div className="quick-stat">
          <AlertCircle size={32} style={{ color: '#f5576c' }} />
          <div>
            <p>Assigned Patients</p>
            <h3>{assignedPatients.length}</h3>
          </div>
        </div>
        <div className="quick-stat">
          <Heart size={32} style={{ color: '#667eea' }} />
          <div>
            <p>Vitals Updated</p>
            <h3>{vitalsSigns.length}</h3>
          </div>
        </div>
        <div className="quick-stat">
          <Pill size={32} style={{ color: '#43e97b' }} />
          <div>
            <p>Medications</p>
            <h3>{medications.length}</h3>
          </div>
        </div>
      </div>

      <div className="dashboard-tabs">
        <button
          className={`tab-btn ${activeTab === 'vitals' ? 'active' : ''}`}
          onClick={() => setActiveTab('vitals')}
        >
          💓 Vitals
        </button>
        <button
          className={`tab-btn ${activeTab === 'patients' ? 'active' : ''}`}
          onClick={() => setActiveTab('patients')}
        >
          👥 Patients
        </button>
        <button
          className={`tab-btn ${activeTab === 'meds' ? 'active' : ''}`}
          onClick={() => setActiveTab('meds')}
        >
          💊 Medications
        </button>
      </div>

      {activeTab === 'vitals' && (
        <div className="tab-content">
          <h3>Patient Vitals</h3>
          <button className="btn-create">+ Log Vital Signs</button>
          <table className="data-table">
            <thead>
              <tr>
                <th>Patient</th>
                <th>Time</th>
                <th>Blood Pressure</th>
                <th>Temperature</th>
                <th>Pulse</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {vitalsSigns.map((v) => (
                <tr key={v.id}>
                  <td>{v.patient}</td>
                  <td>{v.time}</td>
                  <td>{v.bp}</td>
                  <td>{v.temp}</td>
                  <td>{v.pulse}</td>
                  <td>
                    <button className="action-btn">Edit</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'patients' && (
        <div className="tab-content">
          <h3>My Assigned Patients</h3>
          <table className="data-table">
            <thead>
              <tr>
                <th>Patient Name</th>
                <th>Room</th>
                <th>Ward</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {assignedPatients.map((p) => (
                <tr key={p.id}>
                  <td>{p.name}</td>
                  <td>{p.room}</td>
                  <td>{p.ward}</td>
                  <td>
                    <span className={`status-badge status-${p.status.toLowerCase()}`}>
                      {p.status}
                    </span>
                  </td>
                  <td>
                    <button className="action-btn">View Details</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'meds' && (
        <div className="tab-content">
          <h3>Medication Administration</h3>
          <table className="data-table">
            <thead>
              <tr>
                <th>Patient</th>
                <th>Medicine</th>
                <th>Scheduled Time</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {medications.map((m) => (
                <tr key={m.id}>
                  <td>{m.patient}</td>
                  <td>{m.medicine}</td>
                  <td>{m.time}</td>
                  <td>
                    <span className={`status-badge status-${m.status.toLowerCase()}`}>
                      {m.status}
                    </span>
                  </td>
                  <td>
                    {m.status === 'Pending' && <button className="action-btn">Mark Done</button>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default NurseDashboard;
