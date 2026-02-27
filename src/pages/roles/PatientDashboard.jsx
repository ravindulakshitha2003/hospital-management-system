import React, { useState } from 'react';
import { FileText, Pill, Calendar, CreditCard, LogOut } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import '../../styles/RoleDashboards.css';

function PatientDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('appointments');

  const appointments = [
    { id: 1, doctor: 'Dr. Smith', date: '2024-02-15', time: '10:00 AM', status: 'Confirmed' },
    { id: 2, doctor: 'Dr. Johnson', date: '2024-02-20', time: '2:00 PM', status: 'Upcoming' },
  ];

  const prescriptions = [
    { id: 1, medicine: 'Lisinopril 10mg', dosage: '1 tablet daily', duration: '30 days', date: '2024-02-10' },
    { id: 2, medicine: 'Aspirin 500mg', dosage: '2 tablets daily', duration: '14 days', date: '2024-02-08' },
  ];

  const labResults = [
    { id: 1, test: 'Blood Test', date: '2024-02-08', result: 'Normal', doctor: 'Dr. Lee' },
    { id: 2, test: 'CT Scan', date: '2024-02-05', result: 'No abnormalities', doctor: 'Dr. Lee' },
  ];

  const bills = [
    { id: 1, date: '2024-02-10', amount: '$250.00', status: 'Paid' },
    { id: 2, date: '2024-02-15', amount: '$180.00', status: 'Pending' },
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div>
          <h1>👤 Patient Dashboard</h1>
          <p>Welcome, {user?.name}</p>
        </div>
        <button className="logout-btn" onClick={handleLogout}>
          <LogOut size={20} /> Logout
        </button>
      </div>

      <div className="patient-info">
        <div className="info-item">
          <span>Patient ID:</span>
          <strong>{user?.patientId}</strong>
        </div>
        <div className="info-item">
          <span>Email:</span>
          <strong>{user?.email}</strong>
        </div>
      </div>

      <div className="quick-stats">
        <div className="quick-stat">
          <Calendar size={32} />
          <div>
            <p>Upcoming Appointments</p>
            <h3>{appointments.length}</h3>
          </div>
        </div>
        <div className="quick-stat">
          <Pill size={32} />
          <div>
            <p>Active Prescriptions</p>
            <h3>{prescriptions.length}</h3>
          </div>
        </div>
        <div className="quick-stat">
          <FileText size={32} />
          <div>
            <p>Lab Results</p>
            <h3>{labResults.length}</h3>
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
          className={`tab-btn ${activeTab === 'prescriptions' ? 'active' : ''}`}
          onClick={() => setActiveTab('prescriptions')}
        >
          💊 Prescriptions
        </button>
        <button
          className={`tab-btn ${activeTab === 'labs' ? 'active' : ''}`}
          onClick={() => setActiveTab('labs')}
        >
          🧪 Lab Results
        </button>
        <button
          className={`tab-btn ${activeTab === 'billing' ? 'active' : ''}`}
          onClick={() => setActiveTab('billing')}
        >
          💳 Billing
        </button>
      </div>

      {activeTab === 'appointments' && (
        <div className="tab-content">
          <h3>My Appointments</h3>
          <button className="btn-create">+ Book New Appointment</button>
          <table className="data-table">
            <thead>
              <tr>
                <th>Doctor</th>
                <th>Date</th>
                <th>Time</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map((a) => (
                <tr key={a.id}>
                  <td>{a.doctor}</td>
                  <td>{a.date}</td>
                  <td>{a.time}</td>
                  <td>
                    <span className={`status-badge status-${a.status.toLowerCase()}`}>
                      {a.status}
                    </span>
                  </td>
                  <td>
                    <button className="action-btn">Reschedule</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'prescriptions' && (
        <div className="tab-content">
          <h3>My Prescriptions</h3>
          <table className="data-table">
            <thead>
              <tr>
                <th>Medicine</th>
                <th>Dosage</th>
                <th>Duration</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {prescriptions.map((p) => (
                <tr key={p.id}>
                  <td>{p.medicine}</td>
                  <td>{p.dosage}</td>
                  <td>{p.duration}</td>
                  <td>{p.date}</td>
                  <td>
                    <button className="action-btn">Download</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'labs' && (
        <div className="tab-content">
          <h3>Lab Test Results</h3>
          <table className="data-table">
            <thead>
              <tr>
                <th>Test Name</th>
                <th>Date</th>
                <th>Result</th>
                <th>Doctor</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {labResults.map((l) => (
                <tr key={l.id}>
                  <td>{l.test}</td>
                  <td>{l.date}</td>
                  <td>{l.result}</td>
                  <td>{l.doctor}</td>
                  <td>
                    <button className="action-btn">Download PDF</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'billing' && (
        <div className="tab-content">
          <h3>Billing & Payments</h3>
          <table className="data-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {bills.map((b) => (
                <tr key={b.id}>
                  <td>{b.date}</td>
                  <td>{b.amount}</td>
                  <td>
                    <span className={`status-badge status-${b.status.toLowerCase()}`}>
                      {b.status}
                    </span>
                  </td>
                  <td>
                    {b.status === 'Pending' && <button className="action-btn">Pay Now</button>}
                    <button className="action-btn">Download</button>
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

export default PatientDashboard;
