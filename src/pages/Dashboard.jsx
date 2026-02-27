import React from 'react';
import { Users, Stethoscope, Calendar, Building2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import '../styles/Dashboard.css';

function Dashboard() {
  const stats = [
    {
      icon: Users,
      label: 'Total Patients',
      value: '247',
      color: 'blue',
      link: '/patients',
    },
    {
      icon: Stethoscope,
      label: 'Total Doctors',
      value: '48',
      color: 'green',
      link: '/doctors',
    },
    {
      icon: Calendar,
      label: 'Appointments Today',
      value: '12',
      color: 'orange',
      link: '/appointments',
    },
    {
      icon: Building2,
      label: 'Departments',
      value: '8',
      color: 'purple',
      link: '/departments',
    },
  ];

  const recentAppointments = [
    { id: 1, patient: 'John Doe', doctor: 'Dr. Chen', time: '10:00 AM', status: 'Confirmed' },
    { id: 2, patient: 'Jane Smith', doctor: 'Dr. Rodriguez', time: '02:00 PM', status: 'Pending' },
    { id: 3, patient: 'Robert Johnson', doctor: 'Dr. Park', time: '03:00 PM', status: 'Completed' },
  ];

  const departmentStatus = [
    { name: 'Cardiology', beds: '8/24', occupancy: '33%' },
    { name: 'Neurology', beds: '5/16', occupancy: '31%' },
    { name: 'Orthopedics', beds: '12/20', occupancy: '60%' },
    { name: 'Pediatrics', beds: '18/30', occupancy: '60%' },
  ];

  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">Hospital Management System Dashboard</h1>

      <div className="stats-grid">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Link to={stat.link} key={index} className="stat-card">
              <div className={`stat-icon stat-icon-${stat.color}`}>
                <Icon size={32} />
              </div>
              <div className="stat-content">
                <p className="stat-label">{stat.label}</p>
                <p className="stat-value">{stat.value}</p>
              </div>
            </Link>
          );
        })}
      </div>

      <div className="dashboard-content">
        <div className="section">
          <h2>Recent Appointments</h2>
          <table className="mini-table">
            <thead>
              <tr>
                <th>Patient</th>
                <th>Doctor</th>
                <th>Time</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {recentAppointments.map(apt => (
                <tr key={apt.id}>
                  <td>{apt.patient}</td>
                  <td>{apt.doctor}</td>
                  <td>{apt.time}</td>
                  <td>
                    <span className={`status status-${apt.status.toLowerCase()}`}>
                      {apt.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="section">
          <h2>Department Status</h2>
          <div className="department-grid">
            {departmentStatus.map((dept, index) => (
              <div key={index} className="department-card">
                <h3>{dept.name}</h3>
                <p className="bed-info">{dept.beds} Available</p>
                <div className="occupancy-bar">
                  <div
                    className="occupancy-fill"
                    style={{ width: dept.occupancy }}
                  ></div>
                </div>
                <p className="occupancy-text">{dept.occupancy} Occupied</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
