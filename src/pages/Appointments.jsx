import React, { useState } from 'react';
import { Calendar, Plus, Trash2, Edit2, Search } from 'lucide-react';
import '../styles/Pages.css';
import useAlert from '../hooks/useAlert';

function Appointments() {
  const [appointments, setAppointments] = useState([
    { id: 1, patient: 'John Doe', doctor: 'Dr. Michael Chen', date: '2024-02-15', time: '10:00 AM', status: 'Confirmed' },
    { id: 2, patient: 'Jane Smith', doctor: 'Dr. Emily Rodriguez', date: '2024-02-16', time: '02:00 PM', status: 'Pending' },
    { id: 3, patient: 'Robert Johnson', doctor: 'Dr. David Park', date: '2024-02-17', time: '11:30 AM', status: 'Completed' },
    { id: 4, patient: 'Sarah Williams', doctor: 'Dr. Lisa Anderson', date: '2024-02-18', time: '03:45 PM', status: 'Confirmed' },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    patient: '',
    doctor: '',
    date: '',
    time: '',
    status: 'Pending',
  });

  const filteredAppointments = appointments.filter(apt =>
    apt.patient.toLowerCase().includes(searchTerm.toLowerCase()) ||
    apt.doctor.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddAppointment = (e) => {
    e.preventDefault();
    if (editId) {
      setAppointments((prev) => prev.map(a => a.id === editId ? { ...a, ...formData } : a));
      showAlert('Appointment updated', 'success');
    } else {
      const newAppointment = {
        id: appointments.length + 1,
        ...formData,
      };
      setAppointments([...appointments, newAppointment]);
      showAlert('Appointment scheduled', 'success');
    }
    setFormData({ patient: '', doctor: '', date: '', time: '', status: 'Pending' });
    setShowForm(false);
    setEditId(null);
  };

  const handleDeleteAppointment = (id) => {
    setAppointments(appointments.filter(a => a.id !== id));
    showAlert('Appointment deleted', 'success');
  };

  const [editId, setEditId] = useState(null);

  const handleEditClick = (appointment) => {
    setEditId(appointment.id);
    setFormData({ patient: appointment.patient, doctor: appointment.doctor, date: appointment.date, time: appointment.time, status: appointment.status });
    setShowForm(true);
  };

  const handleViewAppointment = (appointment) => {
    showAlert(`${appointment.patient} with ${appointment.doctor} on ${appointment.date} at ${appointment.time}`, 'info', 6000);
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>
          <Calendar className="page-icon" />
          Appointments
        </h1>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          <Plus size={20} /> Schedule Appointment
        </button>
      </div>

      {showForm && (
        <div className="form-container">
          <form onSubmit={handleAddAppointment}>
            <div className="form-group">
              <label>Patient Name</label>
              <input
                type="text"
                required
                value={formData.patient}
                onChange={(e) => setFormData({ ...formData, patient: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Doctor</label>
              <input
                type="text"
                required
                value={formData.doctor}
                onChange={(e) => setFormData({ ...formData, doctor: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Date</label>
              <input
                type="date"
                required
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Time</label>
              <input
                type="time"
                required
                value={formData.time}
                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Status</label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              >
                <option>Pending</option>
                <option>Confirmed</option>
                <option>Cancelled</option>
                <option>Completed</option>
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
          placeholder="Search appointments..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      <table className="data-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Patient</th>
            <th>Doctor</th>
            <th>Date</th>
            <th>Time</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredAppointments.map(appointment => (
            <tr key={appointment.id}>
              <td>#{appointment.id}</td>
              <td>{appointment.patient}</td>
              <td>{appointment.doctor}</td>
              <td>{appointment.date}</td>
              <td>{appointment.time}</td>
              <td>
                <span className={`status status-${appointment.status.toLowerCase()}`}>
                  {appointment.status}
                </span>
              </td>
              <td className="action-buttons">
                <button className="btn-icon btn-view" title="View" onClick={() => handleViewAppointment(appointment)}>
                  <Calendar size={18} />
                </button>
                <button className="btn-icon btn-edit" title="Edit" onClick={() => handleEditClick(appointment)}>
                  <Edit2 size={18} />
                </button>
                <button
                  className="btn-icon btn-delete"
                  onClick={() => handleDeleteAppointment(appointment.id)}
                  title="Delete"
                >
                  <Trash2 size={18} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Appointments;
