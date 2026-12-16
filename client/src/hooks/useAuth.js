import { useContext } from 'react';
import { AuthContext } from '../context/authContextObject.js';

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth harus digunakan di dalam AuthProvider');
  }
  return ctx;
}

export default useAuth;
