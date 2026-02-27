import React, { useState } from 'react';
import { Calendar, Users, FileCheck, Phone, LogOut } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import '../../styles/RoleDashboards.css';

function ReceptionistDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('appointments');

  const appointments = [
    { id: 1, patient: 'John Doe', doctor: 'Dr. Smith', time: '10:00 AM', status: 'Confirmed' },
    { id: 2, patient: 'Jane Smith', doctor: 'Dr. Johnson', time: '2:00 PM', status: 'Pending' },
    { id: 3, patient: 'Robert Johnson', doctor: 'Dr. Lee', time: '3:30 PM', status: 'Confirmed' },
  ];

  const newPatients = [
    { id: 1, name: 'Alexander Brown', age: 42, contact: '555-0101', registeredDate: '2024-02-10' },
    { id: 2, name: 'Maria Garcia', age: 38, contact: '555-0102', registeredDate: '2024-02-11' },
  ];

  const checkInOut = [
    { id: 1, patient: 'John Doe', checkIn: '9:45 AM', checkOut: '-', status: 'Checked In' },
    { id: 2, patient: 'Jane Smith', checkIn: '1:50 PM', checkOut: '-', status: 'Checked In' },
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div>
          <h1>👩‍💼 Receptionist Dashboard</h1>
          <p>Welcome, {user?.name}</p>
        </div>
        <button className="logout-btn" onClick={handleLogout}>
          <LogOut size={20} /> Logout
        </button>
      </div>

      <div className="quick-stats">
        <div className="quick-stat">
          <Calendar size={32} />
          <div>
            <p>Today's Appointments</p>
            <h3>{appointments.length}</h3>
          </div>
        </div>
        <div className="quick-stat">
          <Users size={32} />
          <div>
            <p>Checked In</p>
            <h3>{checkInOut.filter(c => c.status === 'Checked In').length}</h3>
          </div>
        </div>
        <div className="quick-stat">
          <FileCheck size={32} />
          <div>
            <p>New Registrations</p>
            <h3>{newPatients.length}</h3>
          </div>
        </div>
      </div>

      <div className="dashboard-tabs">
        <button
          className={`tab-btn ${activeTab === 'appointments' ? 'active' : ''}`}
          onClick={() => setActiveTab('appointments')}
        >
          📅 Appointments
        </button>
        <button
          className={`tab-btn ${activeTab === 'checkin' ? 'active' : ''}`}
          onClick={() => setActiveTab('checkin')}
        >
          ✓ Check In/Out
        </button>
        <button
          className={`tab-btn ${activeTab === 'registration' ? 'active' : ''}`}
          onClick={() => setActiveTab('registration')}
        >
          👤 New Patients
        </button>
      </div>

      {activeTab === 'appointments' && (
        <div className="tab-content">
          <h3>Today's Appointments</h3>
          <button className="btn-create">+ Book Appointment</button>
          <table className="data-table">
            <thead>
              <tr>
                <th>Patient</th>
                <th>Doctor</th>
                <th>Time</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map((a) => (
                <tr key={a.id}>
                  <td>{a.patient}</td>
                  <td>{a.doctor}</td>
                  <td>{a.time}</td>
                  <td>
                    <span className={`status-badge status-${a.status.toLowerCase()}`}>
                      {a.status}
                    </span>
                  </td>
                  <td>
                    <button className="action-btn">View Slip</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'checkin' && (
        <div className="tab-content">
          <h3>Patient Check-In/Out</h3>
          <table className="data-table">
            <thead>
              <tr>
                <th>Patient Name</th>
                <th>Check In</th>
                <th>Check Out</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {checkInOut.map((c) => (
                <tr key={c.id}>
                  <td>{c.patient}</td>
                  <td>{c.checkIn}</td>
                  <td>{c.checkOut}</td>
                  <td>
                    <span className={`status-badge status-${c.status.toLowerCase().replace(' ', '-')}`}>
                      {c.status}
                    </span>
                  </td>
                  <td>
                    {c.checkOut === '-' && <button className="action-btn">Check Out</button>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'registration' && (
        <div className="tab-content">
          <h3>New Patient Registrations</h3>
          <button className="btn-create">+ Register New Patient</button>
          <table className="data-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Age</th>
                <th>Contact</th>
                <th>Registered Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {newPatients.map((p) => (
                <tr key={p.id}>
                  <td>{p.name}</td>
                  <td>{p.age}</td>
                  <td>{p.contact}</td>
                  <td>{p.registeredDate}</td>
                  <td>
                    <button className="action-btn">View Profile</button>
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

export default ReceptionistDashboard;
