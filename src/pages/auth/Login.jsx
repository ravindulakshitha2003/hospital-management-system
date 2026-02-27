import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { Mail, Lock, Loader } from 'lucide-react';
import '../../styles/Auth.css';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login, loading, error } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await login(email, password);
    if (result.success) {
      navigate('/dashboard');
    }
  };

  // Demo credentials info
  const demoAccounts = [
    { email: 'admin@hospital.com', role: 'Administrator' },
    { email: 'doctor@hospital.com', role: 'Doctor' },
    { email: 'nurse@hospital.com', role: 'Nurse' },
    { email: 'receptionist@hospital.com', role: 'Receptionist' },
    { email: 'patient@hospital.com', role: 'Patient' },
    { email: 'lab@hospital.com', role: 'Lab Technician' },
    { email: 'pharmacist@hospital.com', role: 'Pharmacist' },
    { email: 'accountant@hospital.com', role: 'Accountant' },
  ];

  const fillDemo = (demoEmail) => {
    setEmail(demoEmail);
    setPassword('password');
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h1>🏥 MediHub</h1>
          <p>Hospital Management System</p>
        </div>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <div className="input-wrapper">
              <Mail size={20} />
              <input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <div className="input-wrapper">
              <Lock size={20} />
              <input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <button type="submit" className="btn-login" disabled={loading}>
            {loading ? (
              <>
                <Loader size={20} className="spinner" />
                Signing in...
              </>
            ) : (
              'Sign In'
            )}
          </button>
        </form>

        <div className="login-footer">
          <Link to="/forgot-password" className="forgot-link">
            Forgot Password?
          </Link>
          <span className="divider">•</span>
          <Link to="/register" className="register-link">
            Create Account
          </Link>
        </div>

        <div className="demo-section">
          <p className="demo-title">📝 Demo Accounts (Password: "password")</p>
          <div className="demo-accounts">
            {demoAccounts.map((account) => (
              <button
                key={account.email}
                type="button"
                className="demo-btn"
                onClick={() => fillDemo(account.email)}
                title={`Login as ${account.role}`}
              >
                <span className="demo-role">{account.role}</span>
                <span className="demo-email">{account.email}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
