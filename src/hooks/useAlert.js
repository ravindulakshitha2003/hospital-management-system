import { useContext } from 'react';
import AlertContext from '../context/AlertContext';

export default function useAlert() {
  const ctx = useContext(AlertContext);
  if (!ctx) throw new Error('useAlert must be used within AlertProvider');
  return ctx;
}
