import React, { useState, useCallback } from 'react';
import { AuthContext } from './AuthContextDefine';
export { AuthContext } from './AuthContextDefine';
import useLoading from '../hooks/useLoading';


export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const { showLoading, hideLoading } = useLoading();

  const login = useCallback(async (email, password) => {
    if (typeof showLoading === 'function') showLoading('Signing in...');
    setError(null);
    try {
      // Mock API call - replace with real API
      const response = await new Promise((resolve) => {
        setTimeout(() => {
          const mockUsers = {
            'admin@hospital.com': { id: 1, name: 'Admin User', email: 'admin@hospital.com', role: 'admin', department: 'Administration' },
            'doctor@hospital.com': { id: 2, name: 'Dr. John Smith', email: 'doctor@hospital.com', role: 'doctor', department: 'Cardiology', specialty: 'Cardiology' },
            'nurse@hospital.com': { id: 3, name: 'Sarah Johnson', email: 'nurse@hospital.com', role: 'nurse', department: 'ICU' },
            'receptionist@hospital.com': { id: 4, name: 'Emily Brown', email: 'receptionist@hospital.com', role: 'receptionist', department: 'Reception' },
            'patient@hospital.com': { id: 5, name: 'Michael Johnson', email: 'patient@hospital.com', role: 'patient', patientId: 'P001' },
            'lab@hospital.com': { id: 6, name: 'David Lee', email: 'lab@hospital.com', role: 'lab_technician', department: 'Laboratory' },
            'pharmacist@hospital.com': { id: 7, name: 'Lisa Wang', email: 'pharmacist@hospital.com', role: 'pharmacist', department: 'Pharmacy' },
            'accountant@hospital.com': { id: 8, name: 'Robert Davis', email: 'accountant@hospital.com', role: 'accountant', department: 'Finance' },
          };
          
          const userData = mockUsers[email];
          if (userData && password === 'password') {
            resolve({ success: true, user: userData, token: 'mock-jwt-token-' + email });
          } else {
            resolve({ success: false, message: 'Invalid credentials' });
          }
        }, 1000);
      });

      if (response.success) {
        setUser(response.user);
        setIsAuthenticated(true);
        localStorage.setItem('user', JSON.stringify(response.user));
        localStorage.setItem('token', response.token);
        return { success: true };
      } else {
        setError(response.message);
        return { success: false, message: response.message };
      }
    } catch (err) {
      setError(err.message);
      return { success: false, message: err.message };
    } finally {
      if (typeof hideLoading === 'function') hideLoading();
      setLoading(false);
    }
  }, [showLoading, hideLoading]);

  const register = useCallback(async (formData) => {
    if (typeof showLoading === 'function') showLoading('Creating account...');
    setError(null);
    try {
      // Mock registration
      const newUser = {
        id: Math.random(),
        name: formData.firstName + ' ' + formData.lastName,
        email: formData.email,
        role: 'patient',
        patientId: 'P' + String(Math.floor(Math.random() * 10000)).padStart(4, '0'),
      };
      
      setUser(newUser);
      setIsAuthenticated(true);
      localStorage.setItem('user', JSON.stringify(newUser));
      return { success: true };
    } catch (err) {
      setError(err.message);
      return { success: false };
    } finally {
      if (typeof hideLoading === 'function') hideLoading();
      setLoading(false);
    }
  }, [showLoading, hideLoading]);

  const logout = useCallback(() => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  }, []);

  const resetPassword = useCallback(async () => {
    if (typeof showLoading === 'function') showLoading('Sending reset link...');
    setLoading(true);
    setError(null);
    try {
      // Simulate email send
      await new Promise((resolve) => setTimeout(resolve, 1500));
      return { success: true, message: 'Reset link sent to your email' };
    } catch (err) {
      setError(err.message);
      return { success: false };
    } finally {
      if (typeof hideLoading === 'function') hideLoading();
      setLoading(false);
    }
  }, [showLoading, hideLoading]);

  const value = {
    user,
    isAuthenticated,
    loading,
    error,
    login,
    logout,
    register,
    resetPassword,
    setUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
