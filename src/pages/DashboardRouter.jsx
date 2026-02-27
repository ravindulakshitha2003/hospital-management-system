import React from 'react';
import { useAuth } from '../hooks/useAuth';
import AdminDashboard from './roles/AdminDashboard';
import DoctorDashboard from './roles/DoctorDashboard';
import NurseDashboard from './roles/NurseDashboard';
import ReceptionistDashboard from './roles/ReceptionistDashboard';
import PatientDashboard from './roles/PatientDashboard';
import LabTechnicianDashboard from './roles/LabTechnicianDashboard';
import PharmacistDashboard from './roles/PharmacistDashboard';
import AccountantDashboard from './roles/AccountantDashboard';

function DashboardRouter() {
  const { user } = useAuth();

  const roleDashboards = {
    admin: <AdminDashboard />,
    doctor: <DoctorDashboard />,
    nurse: <NurseDashboard />,
    receptionist: <ReceptionistDashboard />,
    patient: <PatientDashboard />,
    lab_technician: <LabTechnicianDashboard />,
    pharmacist: <PharmacistDashboard />,
    accountant: <AccountantDashboard />,
  };

  return roleDashboards[user?.role] || <AdminDashboard />;
}

export default DashboardRouter;
