import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Pill, TrendingDown, AlertTriangle, LogOut } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import '../../styles/RoleDashboards.css';

function PharmacistDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('inventory');

  const inventory = [
    { id: 1, medicine: 'Ibuprofen 400mg', stock: 450, reorderLevel: 100, status: 'In Stock' },
    { id: 2, medicine: 'Amoxicillin 500mg', stock: 45, reorderLevel: 100, status: 'Low Stock' },
    { id: 3, medicine: 'Aspirin 500mg', stock: 320, reorderLevel: 100, status: 'In Stock' },
    { id: 4, medicine: 'Paracetamol 500mg', stock: 12, reorderLevel: 100, status: 'Critical' },
  ];

  const prescriptions = [
    { id: 1, patient: 'John Doe', medicine: 'Lisinopril 10mg', quantity: 30, status: 'Dispensed', doctor: 'Dr. Smith' },
    { id: 2, patient: 'Jane Smith', medicine: 'Metformin 500mg', quantity: 60, status: 'Pending', doctor: 'Dr. Johnson' },
  ];

  const stockData = [
    { name: 'Ibuprofen', stock: 450 },
    { name: 'Amoxicillin', stock: 45 },
    { name: 'Aspirin', stock: 320 },
    { name: 'Paracetamol', stock: 12 },
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div>
          <h1>💊 Pharmacist Dashboard</h1>
          <p>Welcome, {user?.name}</p>
        </div>
        <button className="logout-btn" onClick={handleLogout}>
          <LogOut size={20} /> Logout
        </button>
      </div>

      <div className="quick-stats">
        <div className="quick-stat">
          <Pill size={32} />
          <div>
            <p>Total Stock Items</p>
            <h3>{inventory.length}</h3>
          </div>
        </div>
        <div className="quick-stat">
          <AlertTriangle size={32} style={{ color: '#f5576c' }} />
          <div>
            <p>Low Stock Alerts</p>
            <h3>{inventory.filter(i => i.status !== 'In Stock').length}</h3>
          </div>
        </div>
        <div className="quick-stat">
          <TrendingDown size={32} />
          <div>
            <p>Pending Prescriptions</p>
            <h3>{prescriptions.filter(p => p.status === 'Pending').length}</h3>
          </div>
        </div>
      </div>

      <div className="dashboard-tabs">
        <button
          className={`tab-btn ${activeTab === 'inventory' ? 'active' : ''}`}
          onClick={() => setActiveTab('inventory')}
        >
          📦 Inventory
        </button>
        <button
          className={`tab-btn ${activeTab === 'prescriptions' ? 'active' : ''}`}
          onClick={() => setActiveTab('prescriptions')}
        >
          💳 Prescriptions
        </button>
        <button
          className={`tab-btn ${activeTab === 'stock' ? 'active' : ''}`}
          onClick={() => setActiveTab('stock')}
        >
          📊 Stock Chart
        </button>
      </div>

      {activeTab === 'inventory' && (
        <div className="tab-content">
          <h3>Medicine Inventory</h3>
          <table className="data-table">
            <thead>
              <tr>
                <th>Medicine</th>
                <th>Current Stock</th>
                <th>Reorder Level</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {inventory.map((item) => (
                <tr key={item.id}>
                  <td>{item.medicine}</td>
                  <td>{item.stock}</td>
                  <td>{item.reorderLevel}</td>
                  <td>
                    <span className={`status-badge status-${item.status.toLowerCase().replace(' ', '-')}`}>
                      {item.status}
                    </span>
                  </td>
                  <td>
                    {item.status !== 'In Stock' && <button className="action-btn">Reorder</button>}
                    <button className="action-btn">Update</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'prescriptions' && (
        <div className="tab-content">
          <h3>Patient Prescriptions</h3>
          <table className="data-table">
            <thead>
              <tr>
                <th>Patient</th>
                <th>Medicine</th>
                <th>Quantity</th>
                <th>Doctor</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {prescriptions.map((p) => (
                <tr key={p.id}>
                  <td>{p.patient}</td>
                  <td>{p.medicine}</td>
                  <td>{p.quantity}</td>
                  <td>{p.doctor}</td>
                  <td>
                    <span className={`status-badge status-${p.status.toLowerCase()}`}>
                      {p.status}
                    </span>
                  </td>
                  <td>
                    {p.status === 'Pending' && <button className="action-btn">Dispense</button>}
                    <button className="action-btn">Generate Bill</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'stock' && (
        <div className="tab-content">
          <h3>Stock Levels Chart</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={stockData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="stock" fill="#667eea" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}

export default PharmacistDashboard;
