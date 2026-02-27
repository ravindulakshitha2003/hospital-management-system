import React, { useState } from 'react';
import { Stethoscope, Plus, Trash2, Edit2, Search } from 'lucide-react';
import '../styles/Pages.css';
import useAlert from '../hooks/useAlert';
import RecordView from '../components/RecordView';

function Doctors() {
  const [doctors, setDoctors] = useState([
    { id: 1, name: 'Dr. Michael Chen', specialty: 'Cardiology', contact: '555-0201', experience: 15, status: 'Available' },
    { id: 2, name: 'Dr. Emily Rodriguez', specialty: 'Neurology', contact: '555-0202', experience: 12, status: 'Busy' },
    { id: 3, name: 'Dr. David Park', specialty: 'Orthopedics', contact: '555-0203', experience: 20, status: 'Available' },
    { id: 4, name: 'Dr. Lisa Anderson', specialty: 'Pediatrics', contact: '555-0204', experience: 8, status: 'On Leave' },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [viewOpen, setViewOpen] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    specialty: '',
    contact: '',
    experience: '',
    status: 'Available',
  });

  const filteredDoctors = doctors.filter(doctor =>
    doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doctor.specialty.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddDoctor = (e) => {
    e.preventDefault();
    if (editId) {
      setDoctors((prev) => prev.map(d => d.id === editId ? { ...d, ...formData, experience: parseInt(formData.experience) } : d));
      showAlert('Doctor updated', 'success');
    } else {
      const newDoctor = {
        id: doctors.length + 1,
        ...formData,
        experience: parseInt(formData.experience),
      };
      setDoctors([...doctors, newDoctor]);
      showAlert('Doctor added', 'success');
    }
    setFormData({ name: '', specialty: '', contact: '', experience: '', status: 'Available' });
    setShowForm(false);
    setEditId(null);
  };

  const handleDeleteDoctor = (id) => {
    setDoctors(doctors.filter(d => d.id !== id));
    showAlert('Doctor deleted', 'success');
  };

  const [editId, setEditId] = useState(null);

  const handleEditClick = (doctor) => {
    setEditId(doctor.id);
    setFormData({ name: doctor.name, specialty: doctor.specialty, contact: doctor.contact, experience: doctor.experience, status: doctor.status });
    setShowForm(true);
  };

  const handleViewDoctor = (doctor) => {
    setSelectedDoctor(doctor);
    setViewOpen(true);
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>
          <Stethoscope className="page-icon" />
          Doctors Management
        </h1>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          <Plus size={20} /> Add Doctor
        </button>
      </div>

      {showForm && (
        <div className="form-container">
          <form onSubmit={handleAddDoctor}>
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
              <label>Specialty</label>
              <input
                type="text"
                required
                value={formData.specialty}
                onChange={(e) => setFormData({ ...formData, specialty: e.target.value })}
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
              <label>Years of Experience</label>
              <input
                type="number"
                required
                value={formData.experience}
                onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Status</label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              >
                <option>Available</option>
                <option>Busy</option>
                <option>On Leave</option>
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
          placeholder="Search doctors..."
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
            <th>Specialty</th>
            <th>Contact</th>
            <th>Experience</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredDoctors.map(doctor => (
            <tr key={doctor.id}>
              <td>#{doctor.id}</td>
              <td>{doctor.name}</td>
              <td>{doctor.specialty}</td>
              <td>{doctor.contact}</td>
              <td>{doctor.experience} years</td>
              <td>
                <span className={`status status-${doctor.status.toLowerCase().replace(' ', '-')}`}>
                  {doctor.status}
                </span>
              </td>
              <td className="action-buttons">
                <button className="btn-icon btn-view" title="View" onClick={() => handleViewDoctor(doctor)}>
                  <Stethoscope size={18} />
                </button>
                <button className="btn-icon btn-edit" title="Edit" onClick={() => handleEditClick(doctor)}>
                  <Edit2 size={18} />
                </button>
                <button
                  className="btn-icon btn-delete"
                  onClick={() => handleDeleteDoctor(doctor.id)}
                  title="Delete"
                >
                  <Trash2 size={18} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <RecordView
        open={viewOpen}
        title={selectedDoctor ? `${selectedDoctor.name}` : 'Doctor'}
        record={selectedDoctor || {}}
        onClose={() => { setViewOpen(false); setSelectedDoctor(null); }}
      />
    </div>
  );
}

export default Doctors;
