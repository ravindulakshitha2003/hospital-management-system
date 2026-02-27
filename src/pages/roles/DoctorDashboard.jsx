import React, { useState } from 'react';
import { Stethoscope, Users, FileText, Beaker, LogOut } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import '../../styles/RoleDashboards.css';

function DoctorDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('patients');

  const patients = [
    { id: 1, name: 'John Doe', age: 45, condition: 'Hypertension', appointment: '2024-02-15 10:00 AM' },
    { id: 2, name: 'Jane Smith', age: 32, condition: 'Diabetes', appointment: '2024-02-16 2:00 PM' },
    { id: 3, name: 'Robert Johnson', age: 58, condition: 'Heart Disease', appointment: '2024-02-17 11:30 AM' },
  ];

  const prescriptions = [
    { id: 1, patient: 'John Doe', medicine: 'Lisinopril 10mg', dosage: '1 tablet daily', duration: '30 days' },
    { id: 2, patient: 'Jane Smith', medicine: 'Metformin 500mg', dosage: '2 tablets twice daily', duration: '90 days' },
  ];

  const labRequests = [
    { id: 1, patient: 'John Doe', test: 'Blood Test', status: 'Pending', date: '2024-02-10' },
    { id: 2, patient: 'Jane Smith', test: 'CT Scan', status: 'Completed', date: '2024-02-08' },
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div>
          <h1>👨‍⚕️ Doctor Dashboard</h1>
          <p>Welcome, Dr. {user?.name?.split(' ')[1]}</p>
        </div>
        <button className="logout-btn" onClick={handleLogout}>
          <LogOut size={20} /> Logout
        </button>
      </div>

      <div className="quick-stats">
        <div className="quick-stat">
          <Users size={32} />
          <div>
            <p>My Patients</p>
            <h3>{patients.length}</h3>
          </div>
        </div>
        <div className="quick-stat">
          <FileText size={32} />
          <div>
            <p>Prescriptions</p>
            <h3>{prescriptions.length}</h3>
          </div>
        </div>
        <div className="quick-stat">
          <Beaker size={32} />
          <div>
            <p>Lab Requests</p>
            <h3>{labRequests.length}</h3>
          </div>
        </div>
      </div>

      <div className="dashboard-tabs">
        <button
          className={`tab-btn ${activeTab === 'patients' ? 'active' : ''}`}
          onClick={() => setActiveTab('patients')}
        >
          👥 My Patients
        </button>
        <button
          className={`tab-btn ${activeTab === 'prescriptions' ? 'active' : ''}`}
          onClick={() => setActiveTab('prescriptions')}
        >
          💊 Prescriptions
        </button>
        <button
          className={`tab-btn ${activeTab === 'labs' ? 'active' : ''}`}
          onClick={() => setActiveTab('labs')}
        >
          🧪 Lab Requests
        </button>
      </div>

      {activeTab === 'patients' && (
        <div className="tab-content">
          <h3>Assigned Patients</h3>
          <table className="data-table">
            <thead>
              <tr>
                <th>Patient Name</th>
                <th>Age</th>
                <th>Condition</th>
                <th>Next Appointment</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {patients.map((p) => (
                <tr key={p.id}>
                  <td>{p.name}</td>
                  <td>{p.age}</td>
                  <td>{p.condition}</td>
                  <td>{p.appointment}</td>
                  <td>
                    <button className="action-btn">View Records</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'prescriptions' && (
        <div className="tab-content">
          <h3>Prescriptions Issued</h3>
          <button className="btn-create">+ Create New Prescription</button>
          <table className="data-table">
            <thead>
              <tr>
                <th>Patient</th>
                <th>Medicine</th>
                <th>Dosage</th>
                <th>Duration</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {prescriptions.map((p) => (
                <tr key={p.id}>
                  <td>{p.patient}</td>
                  <td>{p.medicine}</td>
                  <td>{p.dosage}</td>
                  <td>{p.duration}</td>
                  <td>
                    <button className="action-btn">Edit</button>
                    <button className="action-btn delete">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'labs' && (
        <div className="tab-content">
          <h3>Lab Test Requests</h3>
          <button className="btn-create">+ Request Lab Test</button>
          <table className="data-table">
            <thead>
              <tr>
                <th>Patient</th>
                <th>Test Type</th>
                <th>Status</th>
                <th>Date Requested</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {labRequests.map((l) => (
                <tr key={l.id}>
                  <td>{l.patient}</td>
                  <td>{l.test}</td>
                  <td>
                    <span className={`status-badge status-${l.status.toLowerCase()}`}>
                      {l.status}
                    </span>
                  </td>
                  <td>{l.date}</td>
                  <td>
                    <button className="action-btn">View Results</button>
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

export default DoctorDashboard;
