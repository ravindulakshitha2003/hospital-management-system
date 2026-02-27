import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, AlertTriangle } from 'lucide-react';
import '../../styles/Error.css';

function ServerError() {
  const navigate = useNavigate();

  return (
    <div className="error-container">
      <div className="error-content">
        <div className="error-code">500</div>
        <AlertTriangle size={80} className="error-icon" />
        <h1>Server Error</h1>
        <p>Something went wrong on our end. Please try again later.</p>
        <button className="error-btn" onClick={() => navigate('/')}>
          <Home size={20} /> Go Home
        </button>
      </div>
    </div>
  );
}

export default ServerError;
