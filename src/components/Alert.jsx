import React from 'react';
import '../styles/Alert.css';
import { X, CheckCircle, Info, AlertTriangle } from 'lucide-react';
import useAlert from '../hooks/useAlert';

function Icon({ type }) {
  if (type === 'success') return <CheckCircle />;
  if (type === 'error') return <AlertTriangle />;
  return <Info />;
}

export default function Alerts() {
  const { alerts, removeAlert } = useAlert();

  return (
    <div className="alerts-root" aria-live="polite">
      {alerts.map((a) => (
        <div key={a.id} className={`alert ${a.type || 'info'}`}>
          <div className="alert-left">
            <span className="alert-icon"><Icon type={a.type} /></span>
            <div className="alert-message">{a.message}</div>
          </div>
          <button className="alert-close" onClick={() => removeAlert(a.id)} aria-label="Close">
            <X />
          </button>
        </div>
      ))}
    </div>
  );
}
