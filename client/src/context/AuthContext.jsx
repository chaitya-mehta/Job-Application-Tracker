/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useEffect } from 'react';
import API from '../services/api';
import { STATIC_MESSAGES } from '../utils/constants';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkUserLoggedIn = async () => {
      const token = localStorage.getItem('jobTrackerToken');
      if (!token) {
        setLoading(false);
        return;
      }
      try {
        const response = await API.get('/auth/me');
        setUser(response.data);
      } catch (err) {
        console.error('Session validation failed:', err.message);
        localStorage.removeItem('jobTrackerToken');
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    checkUserLoggedIn();
  }, []);

  const login = async (email, password) => {
    try {
      const response = await API.post('/auth/login', { email, password });
      const { token, ...userData } = response.data;
      localStorage.setItem('jobTrackerToken', token);
      setUser(userData);
      return { success: true };
    } catch (err) {
      const message = err.response?.data?.message || STATIC_MESSAGES.LOGIN_FAILED;
      return { success: false, error: message };
    }
  };

  const register = async (name, email, password) => {
    try {
      const response = await API.post('/auth/register', { name, email, password });
      const { token, ...userData } = response.data;
      localStorage.setItem('jobTrackerToken', token);
      setUser(userData);
      return { success: true };
    } catch (err) {
      const message = err.response?.data?.message || STATIC_MESSAGES.REGISTRATION_FAILED;
      return { success: false, error: message };
    }
  };

  const logout = () => {
    localStorage.removeItem('jobTrackerToken');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
