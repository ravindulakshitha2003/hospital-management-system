import React, { useState } from 'react';
import { Building2, Plus, Trash2, Edit2, Search } from 'lucide-react';
import '../styles/Pages.css';

function Departments() {
  const [departments, setDepartments] = useState([
    { id: 1, name: 'Cardiology', head: 'Dr. Michael Chen', staff: 12, beds: 24, status: 'Active' },
    { id: 2, name: 'Neurology', head: 'Dr. Emily Rodriguez', staff: 8, beds: 16, status: 'Active' },
    { id: 3, name: 'Orthopedics', head: 'Dr. David Park', staff: 10, beds: 20, status: 'Active' },
    { id: 4, name: 'Pediatrics', head: 'Dr. Lisa Anderson', staff: 15, beds: 30, status: 'Active' },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    head: '',
    staff: '',
    beds: '',
    status: 'Active',
  });

  const filteredDepartments = departments.filter(dept =>
    dept.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddDepartment = (e) => {
    e.preventDefault();
    const newDepartment = {
      id: departments.length + 1,
      ...formData,
      staff: parseInt(formData.staff),
      beds: parseInt(formData.beds),
    };
    setDepartments([...departments, newDepartment]);
    setFormData({ name: '', head: '', staff: '', beds: '', status: 'Active' });
    setShowForm(false);
  };

  const handleDeleteDepartment = (id) => {
    setDepartments(departments.filter(d => d.id !== id));
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>
          <Building2 className="page-icon" />
          Departments
        </h1>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          <Plus size={20} /> Add Department
        </button>
      </div>

      {showForm && (
        <div className="form-container">
          <form onSubmit={handleAddDepartment}>
            <div className="form-group">
              <label>Department Name</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Department Head</label>
              <input
                type="text"
                required
                value={formData.head}
                onChange={(e) => setFormData({ ...formData, head: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Staff Count</label>
              <input
                type="number"
                required
                value={formData.staff}
                onChange={(e) => setFormData({ ...formData, staff: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Available Beds</label>
              <input
                type="number"
                required
                value={formData.beds}
                onChange={(e) => setFormData({ ...formData, beds: e.target.value })}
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
          placeholder="Search departments..."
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
            <th>Head</th>
            <th>Staff</th>
            <th>Beds</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredDepartments.map(department => (
            <tr key={department.id}>
              <td>#{department.id}</td>
              <td>{department.name}</td>
              <td>{department.head}</td>
              <td>{department.staff}</td>
              <td>{department.beds}</td>
              <td>
                <span className={`status status-${department.status.toLowerCase()}`}>
                  {department.status}
                </span>
              </td>
              <td className="action-buttons">
                <button className="btn-icon btn-edit" title="Edit">
                  <Edit2 size={18} />
                </button>
                <button
                  className="btn-icon btn-delete"
                  onClick={() => handleDeleteDepartment(department.id)}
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

export default Departments;
