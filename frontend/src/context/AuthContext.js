import React, { createContext, useState, useEffect } from 'react';
import { loginApi, registerApi } from '../api/authApi';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) setUser({ token });
  }, []);

  const login = async (credentials) => {
    const res = await loginApi(credentials);
    localStorage.setItem('token', res.token);
    setUser({ token: res.token });
  };

  const register = async (data) => {
    await registerApi(data);
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};