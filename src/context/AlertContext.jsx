import React, { createContext, useState, useCallback } from 'react';

export const AlertContext = createContext();

export function AlertProvider({ children }) {
  const [alerts, setAlerts] = useState([]);

  const showAlert = useCallback((message, type = 'info', timeout = 4000) => {
    const id = Date.now() + Math.random();
    const alert = { id, message, type };
    setAlerts((s) => [alert, ...s]);
    if (timeout > 0) {
      setTimeout(() => setAlerts((s) => s.filter((a) => a.id !== id)), timeout);
    }
    return id;
  }, []);

  const removeAlert = useCallback((id) => {
    setAlerts((s) => s.filter((a) => a.id !== id));
  }, []);

  return (
    <AlertContext.Provider value={{ alerts, showAlert, removeAlert }}>
      {children}
    </AlertContext.Provider>
  );
}

export default AlertContext;
