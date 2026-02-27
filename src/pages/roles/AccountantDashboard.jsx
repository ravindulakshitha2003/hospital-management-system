import React, { useState } from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { DollarSign, TrendingUp, CreditCard, Download, LogOut } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import '../../styles/RoleDashboards.css';

function AccountantDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');

  const revenueData = [
    { name: 'Jan', revenue: 45000, expenses: 32000 },
    { name: 'Feb', revenue: 52000, expenses: 38000 },
    { name: 'Mar', revenue: 58000, expenses: 40000 },
    { name: 'Apr', revenue: 61000, expenses: 42000 },
  ];

  const bills = [
    { id: 1, patient: 'John Doe', amount: 250.00, date: '2024-02-10', status: 'Paid' },
    { id: 2, patient: 'Jane Smith', amount: 180.00, date: '2024-02-15', status: 'Pending' },
    { id: 3, patient: 'Robert Johnson', amount: 420.50, date: '2024-02-12', status: 'Overdue' },
  ];

  const payments = [
    { id: 1, paymentId: 'PAY001', amount: 5000.00, method: 'Credit Card', date: '2024-02-10', status: 'Completed' },
    { id: 2, paymentId: 'PAY002', amount: 3200.00, method: 'Bank Transfer', date: '2024-02-12', status: 'Completed' },
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div>
          <h1>💰 Accountant Dashboard</h1>
          <p>Welcome, {user?.name}</p>
        </div>
        <button className="logout-btn" onClick={handleLogout}>
          <LogOut size={20} /> Logout
        </button>
      </div>

      <div className="quick-stats">
        <div className="quick-stat">
          <DollarSign size={32} />
          <div>
            <p>Total Revenue</p>
            <h3>$216,000</h3>
          </div>
        </div>
        <div className="quick-stat">
          <TrendingUp size={32} />
          <div>
            <p>This Month Revenue</p>
            <h3>$61,000</h3>
          </div>
        </div>
        <div className="quick-stat">
          <CreditCard size={32} />
          <div>
            <p>Pending Payments</p>
            <h3>{bills.filter(b => b.status === 'Pending').length}</h3>
          </div>
        </div>
      </div>

      <div className="dashboard-tabs">
        <button
          className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
          onClick={() => setActiveTab('overview')}
        >
          📊 Overview
        </button>
        <button
          className={`tab-btn ${activeTab === 'bills' ? 'active' : ''}`}
          onClick={() => setActiveTab('bills')}
        >
          📄 Bills
        </button>
        <button
          className={`tab-btn ${activeTab === 'payments' ? 'active' : ''}`}
          onClick={() => setActiveTab('payments')}
        >
          💳 Payments
        </button>
        <button
          className={`tab-btn ${activeTab === 'reports' ? 'active' : ''}`}
          onClick={() => setActiveTab('reports')}
        >
          📈 Reports
        </button>
      </div>

      {activeTab === 'overview' && (
        <div className="tab-content">
          <h3>Revenue & Expenses Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="revenue" stroke="#43e97b" name="Revenue" />
              <Line type="monotone" dataKey="expenses" stroke="#f5576c" name="Expenses" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {activeTab === 'bills' && (
        <div className="tab-content">
          <h3>Patient Billing</h3>
          <table className="data-table">
            <thead>
              <tr>
                <th>Patient</th>
                <th>Amount</th>
                <th>Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {bills.map((b) => (
                <tr key={b.id}>
                  <td>{b.patient}</td>
                  <td>${b.amount.toFixed(2)}</td>
                  <td>{b.date}</td>
                  <td>
                    <span className={`status-badge status-${b.status.toLowerCase()}`}>
                      {b.status}
                    </span>
                  </td>
                  <td>
                    <button className="action-btn">View Invoice</button>
                    {b.status === 'Pending' && <button className="action-btn">Send Reminder</button>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'payments' && (
        <div className="tab-content">
          <h3>Payment Records</h3>
          <table className="data-table">
            <thead>
              <tr>
                <th>Payment ID</th>
                <th>Amount</th>
                <th>Payment Method</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((p) => (
                <tr key={p.id}>
                  <td>{p.paymentId}</td>
                  <td>${p.amount.toFixed(2)}</td>
                  <td>{p.method}</td>
                  <td>{p.date}</td>
                  <td>
                    <span className={`status-badge status-${p.status.toLowerCase()}`}>
                      {p.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'reports' && (
        <div className="tab-content">
          <h3>Financial Reports</h3>
          <div className="report-section">
            <h4>Available Reports</h4>
            <div className="report-buttons">
              <button className="report-btn">
                <Download size={20} /> Monthly Revenue Report
              </button>
              <button className="report-btn">
                <Download size={20} /> Expense Report
              </button>
              <button className="report-btn">
                <Download size={20} /> Outstanding Payments Report
              </button>
              <button className="report-btn">
                <Download size={20} /> Patient Billing Report
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AccountantDashboard;
