import React, { createContext, useState, useEffect } from 'react';
import axiosInstance from '../api/axiosInstance';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  // For backward compatibility with existing components using 'user' instead of 'admin'
  const user = admin;

  useEffect(() => {
    const token = localStorage.getItem('rv_admin_token');
    if (token) {
      setAdmin({ token });
    }
    setLoading(false);
  }, []);

  const login = async (username, password) => {
    try {
      const { data } = await axiosInstance.post('/admin/login', { username, password });
      localStorage.setItem('rv_admin_token', data.token);
      setAdmin({ token: data.token });
      return { success: true };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Login failed'
      };
    }
  };

  const logout = () => {
    localStorage.removeItem('rv_admin_token');
    setAdmin(null);
  };

  return (
    <AuthContext.Provider value={{ admin, user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};