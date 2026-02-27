import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { LoadingProvider } from './context/LoadingContext';
import { AuthProvider } from './context/AuthContext';
import { AlertProvider } from './context/AlertContext';
import Alerts from './components/Alert';
import LoadingModal from './components/LoadingModal';
import { ProtectedRoute, PublicRoute } from './components/ProtectedRoute';

// Auth Pages
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import ForgotPassword from './pages/auth/ForgotPassword';

// Role Dashboards
import DashboardRouter from './pages/DashboardRouter';

// Error Pages
import NotFound from './pages/error/NotFound';
import ServerError from './pages/error/ServerError';
// About
import About from './pages/About';

// Landing
import Landing from './pages/Landing';

import './App.css';

function App() {
  return (
    <LoadingProvider>
      <AuthProvider>
        <AlertProvider>
          <Router>
            <Alerts />
            <LoadingModal open={false} />
            <Routes>
          {/* Public Routes */}
          <Route path="/" element={<PublicRoute><Landing /></PublicRoute>} />
          <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
          <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />
          <Route path="/forgot-password" element={<PublicRoute><ForgotPassword /></PublicRoute>} />

          {/* Protected Routes */}
          <Route path="/dashboard" element={<ProtectedRoute><DashboardRouter /></ProtectedRoute>} />
          {/* About */}
          <Route path="/about" element={<PublicRoute><About /></PublicRoute>} />

          {/* Error Routes */}
          <Route path="/error" element={<ServerError />} />
          <Route path="/404" element={<NotFound />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
          </Router>
        </AlertProvider>
      </AuthProvider>
    </LoadingProvider>
  );
}

export default App;
