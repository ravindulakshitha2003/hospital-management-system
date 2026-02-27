import React, { useState } from 'react';
import { Users, Plus, Trash2, Edit2, Search } from 'lucide-react';
import '../styles/Pages.css';
import useAlert from '../hooks/useAlert';
import Modal from '../components/Modal';

function Patients() {
  const [patients, setPatients] = useState([
    { id: 1, name: 'John Doe', age: 45, contact: '555-0101', diagnosis: 'Hypertension', status: 'Active' },
    { id: 2, name: 'Jane Smith', age: 32, contact: '555-0102', diagnosis: 'Diabetes', status: 'Active' },
    { id: 3, name: 'Robert Johnson', age: 58, contact: '555-0103', diagnosis: 'Heart Disease', status: 'Inactive' },
    { id: 4, name: 'Sarah Williams', age: 28, contact: '555-0104', diagnosis: 'Asthma', status: 'Active' },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    contact: '',
    diagnosis: '',
    status: 'Active',
  });

  const filteredPatients = patients.filter(patient =>
    patient.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddPatient = (e) => {
    e.preventDefault();
    if (editId) {
      // editing existing
      setPatients((prev) => prev.map(p => p.id === editId ? { ...p, ...formData, age: parseInt(formData.age) } : p));
      showAlert('Patient updated successfully', 'success');
    } else {
      const newPatient = {
        id: patients.length + 1,
        ...formData,
        age: parseInt(formData.age),
      };
      setPatients([...patients, newPatient]);
      showAlert('Patient added successfully', 'success');
    }
    setFormData({ name: '', age: '', contact: '', diagnosis: '', status: 'Active' });
    setShowForm(false);
    setEditId(null);
  };

  const handleDeletePatient = (id) => {
    setPatients(patients.filter(p => p.id !== id));
    showAlert('Patient deleted', 'success');
  };

  const [editId, setEditId] = useState(null);

  const handleEditClick = (patient) => {
    setEditId(patient.id);
    setFormData({ name: patient.name, age: patient.age, contact: patient.contact, diagnosis: patient.diagnosis, status: patient.status });
    setShowForm(true);
  };

  const handleViewPatient = (patient) => {
    // open modal with details
    setModalData(patient);
    setModalOpen(true);
  };

  const [modalOpen, setModalOpen] = useState(false);
  const [modalData, setModalData] = useState(null);

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>
          <Users className="page-icon" />
          Patients Management
        </h1>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          <Plus size={20} /> Add Patient
        </button>
      </div>

      {showForm && (
        <div className="form-container">
          <form onSubmit={handleAddPatient}>
            <div className="form-group">
              <label>Name</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Age</label>
              <input
                type="number"
                required
                value={formData.age}
                onChange={(e) => setFormData({ ...formData, age: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Contact</label>
              <input
                type="tel"
                required
                value={formData.contact}
                onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Diagnosis</label>
              <input
                type="text"
                required
                value={formData.diagnosis}
                onChange={(e) => setFormData({ ...formData, diagnosis: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Status</label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              >
                <option>Active</option>
                <option>Inactive</option>
              </select>
            </div>
            <button type="submit" className="btn btn-success">Submit</button>
            <button
              type="button"
              className="btn btn-cancel"
              onClick={() => setShowForm(false)}
            >
              Cancel
            </button>
          </form>
        </div>
      )}

      <div className="search-container">
        <Search size={20} />
        <input
          type="text"
          placeholder="Search patients..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      <table className="data-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Age</th>
            <th>Contact</th>
            <th>Diagnosis</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredPatients.map(patient => (
            <tr key={patient.id}>
              <td>#{patient.id}</td>
              <td>{patient.name}</td>
              <td>{patient.age}</td>
              <td>{patient.contact}</td>
              <td>{patient.diagnosis}</td>
              <td>
                <span className={`status status-${patient.status.toLowerCase()}`}>
                  {patient.status}
                </span>
              </td>
              <td className="action-buttons">
                <button className="btn-icon btn-view" title="View" onClick={() => handleViewPatient(patient)}>
                  <Users size={18} />
                </button>
                <button className="btn-icon btn-edit" title="Edit" onClick={() => handleEditClick(patient)}>
                  <Edit2 size={18} />
                </button>
                <button
                  className="btn-icon btn-delete"
                  onClick={() => handleDeletePatient(patient.id)}
                  title="Delete"
                >
                  <Trash2 size={18} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <Modal open={modalOpen} title={modalData ? modalData.name : 'Patient Details'} onClose={() => setModalOpen(false)}>
        {modalData && (
          <div>
            <p><strong>ID:</strong> #{modalData.id}</p>
            <p><strong>Name:</strong> {modalData.name}</p>
            <p><strong>Age:</strong> {modalData.age}</p>
            <p><strong>Contact:</strong> {modalData.contact}</p>
            <p><strong>Diagnosis:</strong> {modalData.diagnosis}</p>
            <p><strong>Status:</strong> {modalData.status}</p>
          </div>
        )}
      </Modal>
    </div>
  );
}

export default Patients;
