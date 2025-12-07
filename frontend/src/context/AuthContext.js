import React, { createContext, useState, useEffect } from 'react';
import { loginApi, loginWithGoogleApi, registerApi } from '../api/authApi';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) setUser({ token });
    setLoading(false);
  }, []);

  const login = async (credentials) => {
    const res = await loginApi(credentials);
    localStorage.setItem('token', res.token);
    setUser({ token: res.token });
  };

  const loginWithGoogle = async (idToken) => {
    const res = await loginWithGoogleApi({ idToken });
    localStorage.setItem('token', res.token);
    setUser({ token: res.token });
  };

  const register = async (data) => {
    const res = await registerApi(data);
    localStorage.setItem('token', res.token);
    setUser({ token: res.token });
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, loginWithGoogle, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};