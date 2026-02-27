import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, AlertCircle } from 'lucide-react';
import '../../styles/Error.css';

function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="error-container">
      <div className="error-content">
        <div className="error-code">404</div>
        <AlertCircle size={80} className="error-icon" />
        <h1>Page Not Found</h1>
        <p>The page you're looking for doesn't exist or has been moved.</p>
        <button className="error-btn" onClick={() => navigate('/')}>
          <Home size={20} /> Go Home
        </button>
      </div>
    </div>
  );
}

export default NotFound;
