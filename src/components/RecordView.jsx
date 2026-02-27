import React from 'react';
import Modal from './Modal';
import '../styles/RecordView.css';

function Row({ label, value }) {
  return (
    <div className="rv-row">
      <div className="rv-label">{label}</div>
      <div className="rv-value">{value}</div>
    </div>
  );
}

export default function RecordView({ open, title = 'Record', record = {}, onClose }) {
  if (!open) return null;
  // Render key-value pairs; if nested object/array, stringify prettily
  const entries = Object.entries(record);
  return (
    <Modal open={open} title={title} onClose={onClose}>
      <div className="rv-container">
        {entries.length === 0 && <p className="rv-empty">No details available.</p>}
        {entries.map(([k, v]) => (
          <Row key={k} label={k} value={typeof v === 'object' ? JSON.stringify(v, null, 2) : String(v)} />
        ))}
      </div>
    </Modal>
  );
}
