import React, { useState } from 'react';
import { Beaker, FileText, AlertCircle, CheckCircle, LogOut } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import '../../styles/RoleDashboards.css';

function LabTechnicianDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('requests');

  const testRequests = [
    { id: 1, patient: 'John Doe', test: 'Blood Test', status: 'Pending', doctor: 'Dr. Smith', date: '2024-02-10' },
    { id: 2, patient: 'Jane Smith', test: 'CT Scan', status: 'In Progress', doctor: 'Dr. Johnson', date: '2024-02-11' },
    { id: 3, patient: 'Robert Johnson', test: 'X-Ray', status: 'Completed', doctor: 'Dr. Lee', date: '2024-02-08' },
  ];

  const completedTests = [
    { id: 1, patient: 'Michael Brown', test: 'Blood Test', result: 'Normal', date: '2024-02-07', action: 'Send Report' },
    { id: 2, patient: 'Lisa Wilson', test: 'ECG', result: 'Abnormal', date: '2024-02-06', action: 'Send Report' },
  ];

  const quality = [
    { id: 1, metric: 'Tests Completed Today', value: '12', status: 'Good' },
    { id: 2, metric: 'Accuracy Rate', value: '99.2%', status: 'Excellent' },
    { id: 3, metric: 'Pending Tests', value: '3', status: 'Attention' },
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div>
          <h1>🧪 Lab Technician Dashboard</h1>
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
            <p>Pending Tests</p>
            <h3>3</h3>
          </div>
        </div>
        <div className="quick-stat">
          <CheckCircle size={32} style={{ color: '#43e97b' }} />
          <div>
            <p>Completed Today</p>
            <h3>12</h3>
          </div>
        </div>
        <div className="quick-stat">
          <Beaker size={32} style={{ color: '#667eea' }} />
          <div>
            <p>In Progress</p>
            <h3>5</h3>
          </div>
        </div>
      </div>

      <div className="dashboard-tabs">
        <button
          className={`tab-btn ${activeTab === 'requests' ? 'active' : ''}`}
          onClick={() => setActiveTab('requests')}
        >
          📋 Test Requests
        </button>
        <button
          className={`tab-btn ${activeTab === 'completed' ? 'active' : ''}`}
          onClick={() => setActiveTab('completed')}
        >
          ✓ Completed Tests
        </button>
        <button
          className={`tab-btn ${activeTab === 'quality' ? 'active' : ''}`}
          onClick={() => setActiveTab('quality')}
        >
          📊 Quality Metrics
        </button>
      </div>

      {activeTab === 'requests' && (
        <div className="tab-content">
          <h3>Lab Test Requests</h3>
          <table className="data-table">
            <thead>
              <tr>
                <th>Patient</th>
                <th>Test Type</th>
                <th>Status</th>
                <th>Doctor</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {testRequests.map((t) => (
                <tr key={t.id}>
                  <td>{t.patient}</td>
                  <td>{t.test}</td>
                  <td>
                    <span className={`status-badge status-${t.status.toLowerCase().replace(' ', '-')}`}>
                      {t.status}
                    </span>
                  </td>
                  <td>{t.doctor}</td>
                  <td>{t.date}</td>
                  <td>
                    {t.status === 'Pending' && <button className="action-btn">Start Test</button>}
                    {t.status === 'In Progress' && <button className="action-btn">Complete</button>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'completed' && (
        <div className="tab-content">
          <h3>Completed Tests</h3>
          <table className="data-table">
            <thead>
              <tr>
                <th>Patient</th>
                <th>Test Type</th>
                <th>Result</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {completedTests.map((t) => (
                <tr key={t.id}>
                  <td>{t.patient}</td>
                  <td>{t.test}</td>
                  <td>
                    <span className={`status-badge status-${t.result.toLowerCase()}`}>
                      {t.result}
                    </span>
                  </td>
                  <td>{t.date}</td>
                  <td>
                    <button className="action-btn">View Report</button>
                    <button className="action-btn">{t.action}</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'quality' && (
        <div className="tab-content">
          <h3>Quality Metrics & Performance</h3>
          <div className="metrics-grid">
            {quality.map((q) => (
              <div key={q.id} className="metric-card">
                <h4>{q.metric}</h4>
                <p className="metric-value">{q.value}</p>
                <span className={`metric-status status-${q.status.toLowerCase()}`}>{q.status}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default LabTechnicianDashboard;
