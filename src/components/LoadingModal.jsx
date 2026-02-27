import React from 'react';
import '../styles/LoadingModal.css';
import useLoading from '../hooks/useLoading';

export default function LoadingModal() {
  const { loading, message } = useLoading();
  if (!loading) return null;
  return (
    <div className="loading-backdrop" role="status" aria-live="polite">
      <div className="loading-card">
        <div className="loader-ring">
          <svg className="ring" viewBox="0 0 50 50">
            <defs>
              <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#667eea" />
                <stop offset="100%" stopColor="#764ba2" />
              </linearGradient>
            </defs>
            <circle className="ring-bg" cx="25" cy="25" r="20" fill="none" strokeWidth="4" />
            <circle className="ring-fg" cx="25" cy="25" r="20" fill="none" strokeWidth="4" />
          </svg>
        </div>
        <div className="loading-message">{message || 'Loading, please wait...'}</div>
      </div>
    </div>
  );
}
