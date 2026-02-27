import React, { useState } from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Users, UserCog, Building2, Bed, Activity, AlertCircle, Settings, LogOut } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import Modal from '../../components/Modal';
import useAlert from '../../hooks/useAlert';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../styles/RoleDashboards.css';

function AdminDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');

  const statsData = [
    { icon: Users, label: 'Total Patients', value: '1,247', color: 'blue' },
    { icon: UserCog, label: 'Staff Members', value: '342', color: 'green' },
    { icon: Building2, label: 'Departments', value: '8', color: 'orange' },
    { icon: Bed, label: 'Available Beds', value: '156', color: 'purple' },
  ];

  const chartData = [
    { name: 'Jan', patients: 420, appointments: 240 },
    { name: 'Feb', patients: 380, appointments: 220 },
    { name: 'Mar', patients: 500, appointments: 290 },
    { name: 'Apr', patients: 478, appointments: 200 },
    { name: 'May', patients: 589, appointments: 220 },
  ];

  const [recentUsersState, setRecentUsersState] = useState([
    { id: 1, name: 'Dr. John Smith', role: 'Doctor', department: 'Cardiology', status: 'Active', email: 'john@hospital.com' },
    { id: 2, name: 'Sarah Johnson', role: 'Nurse', department: 'ICU', status: 'Active', email: 'sarah@hospital.com' },
    { id: 3, name: 'Emily Brown', role: 'Receptionist', department: 'Reception', status: 'Active', email: 'emily@hospital.com' },
    { id: 4, name: 'Michael Johnson', role: 'Patient', department: 'General', status: 'Active', email: 'michael@hospital.com' },
    { id: 5, name: 'David Lee', role: 'Lab Technician', department: 'Laboratory', status: 'Inactive', email: 'david@hospital.com' },
  ]);

  const { showAlert } = useAlert();
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [editForm, setEditForm] = useState({ name: '', role: '', department: '', status: '', email: '' });

  useEffect(() => {
    if (editingUser) {
      setEditForm({
        name: editingUser.name || '',
        role: editingUser.role || '',
        department: editingUser.department || '',
        status: editingUser.status || '',
        email: editingUser.email || '',
      });
    }
  }, [editingUser]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);
  const [deleteTargetId, setDeleteTargetId] = useState(null);

  const handleSaveUser = () => {
    if (!editingUser) return;
    setRecentUsersState((prev) => prev.map(u => u.id === editingUser.id ? { ...u, ...editForm } : u));
    showAlert('User updated successfully', 'success');
    setEditModalOpen(false);
    setEditingUser(null);
  };

  const requestDeleteUser = (id) => {
    setDeleteTargetId(id);
    setConfirmDeleteOpen(true);
  };

  const handleDeleteUser = () => {
    if (!deleteTargetId) return;
    setRecentUsersState((prev) => prev.filter(u => u.id !== deleteTargetId));
    showAlert('User deleted', 'success');
    setConfirmDeleteOpen(false);
    setDeleteTargetId(null);
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div>
          <h1>👨‍💼 Administration Dashboard</h1>
          <p>Welcome, {user?.name}</p>
        </div>
        <button className="logout-btn" onClick={handleLogout}>
          <LogOut size={20} /> Logout
        </button>
      </div>

      <div className="stats-grid">
        {statsData.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className={`stat-card stat-${stat.color}`}>
              <Icon size={40} />
              <p className="stat-label">{stat.label}</p>
              <p className="stat-value">{stat.value}</p>
            </div>
          );
        })}
      </div>

      <div className="dashboard-tabs">
        <button
          className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
          onClick={() => setActiveTab('overview')}
        >
          📊 Overview
        </button>
        <button
          className={`tab-btn ${activeTab === 'users' ? 'active' : ''}`}
          onClick={() => setActiveTab('users')}
        >
          👥 Users
        </button>
        <button
          className={`tab-btn ${activeTab === 'settings' ? 'active' : ''}`}
          onClick={() => setActiveTab('settings')}
        >
          ⚙️ Settings
        </button>
      </div>

      {activeTab === 'overview' && (
        <div className="tab-content">
          <div className="chart-container">
            <h3>Patient & Appointment Trends</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="patients" stroke="#667eea" />
                <Line type="monotone" dataKey="appointments" stroke="#f5576c" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {activeTab === 'users' && (
        <div className="tab-content">
          <div className="table-container">
            <h3>Recent Users</h3>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Role</th>
                  <th>Department</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {recentUsersState.map((u) => (
                  <tr key={u.id}>
                    <td>{u.name}</td>
                    <td>{u.role}</td>
                    <td>{u.department}</td>
                    <td>
                      <span className={`status-badge status-${u.status.toLowerCase()}`}>
                        {u.status}
                      </span>
                    </td>
                    <td>
                      <button className="action-btn" onClick={() => { setEditingUser(u); setEditModalOpen(true); }}>Edit</button>
                      <button className="action-btn delete" onClick={() => requestDeleteUser(u.id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <Modal open={editModalOpen} title={editingUser ? `Edit ${editingUser.name}` : 'Edit User'} onClose={() => setEditModalOpen(false)}>
              <form onSubmit={(e) => { e.preventDefault(); handleSaveUser(); }}>
                <div className="form-group">
                  <label>Name</label>
                  <input value={editForm.name} onChange={(e) => setEditForm({ ...editForm, name: e.target.value })} />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input value={editForm.email} onChange={(e) => setEditForm({ ...editForm, email: e.target.value })} />
                </div>
                <div className="form-group">
                  <label>Role</label>
                  <input value={editForm.role} onChange={(e) => setEditForm({ ...editForm, role: e.target.value })} />
                </div>
                <div className="form-group">
                  <label>Department</label>
                  <input value={editForm.department} onChange={(e) => setEditForm({ ...editForm, department: e.target.value })} />
                </div>
                <div className="form-group">
                  <label>Status</label>
                  <select value={editForm.status} onChange={(e) => setEditForm({ ...editForm, status: e.target.value })}>
                    <option>Active</option>
                    <option>Inactive</option>
                  </select>
                </div>
                <div style={{display:'flex',gap:8,justifyContent:'flex-end',marginTop:12}}>
                  <button type="button" className="btn btn-cancel" onClick={() => setEditModalOpen(false)}>Cancel</button>
                  <button type="submit" className="btn btn-success">Save</button>
                </div>
              </form>
            </Modal>
            <Modal open={confirmDeleteOpen} title="Confirm Delete" onClose={() => setConfirmDeleteOpen(false)}>
              <div style={{padding:'8px 0'}}>
                <p>Are you sure you want to delete this user? This action cannot be undone.</p>
                <div style={{display:'flex',gap:8,justifyContent:'flex-end',marginTop:12}}>
                  <button className="btn btn-cancel" onClick={() => setConfirmDeleteOpen(false)}>Cancel</button>
                  <button className="btn action-btn delete" onClick={() => handleDeleteUser()}>Delete</button>
                </div>
              </div>
            </Modal>
          </div>
        </div>
      )}

      {activeTab === 'settings' && (
        <div className="tab-content">
          <div className="settings-section">
            <h3>System Settings</h3>
            <div className="settings-grid">
              <div className="setting-item">
                <label>Hospital Name</label>
                <input type="text" defaultValue="MediHub Hospital" />
              </div>
              <div className="setting-item">
                <label>Hospital Email</label>
                <input type="email" defaultValue="admin@medihub.com" />
              </div>
              <div className="setting-item">
                <label>Phone Number</label>
                <input type="tel" defaultValue="+1-800-HOSPITAL" />
              </div>
              <div className="setting-item">
                <label>Address</label>
                <input type="text" defaultValue="123 Health Street" />
              </div>
              <button className="btn-save">Save Settings</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;
