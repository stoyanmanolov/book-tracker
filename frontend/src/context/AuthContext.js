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
    const data = await loginApi(credentials);
    localStorage.setItem('token', data.user.token);
    setUser({ token: data.user.token });
  };

  const loginWithGoogle = async (idToken) => {
    const data = await loginWithGoogleApi({ idToken });
    localStorage.setItem('token', data.user.token);
    setUser({ token: data.user.token });
  };

  const register = async (credentials) => {
    const data = await registerApi(credentials);
    localStorage.setItem('token', data.user.token);
    setUser({ token: data.user.token });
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