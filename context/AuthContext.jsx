import React, { createContext, useContext, useEffect, useState } from 'react';
import { api } from '../services/api';

const AuthContext = createContext(null);

const STORAGE_SESSION = 'bractex_session';
const STORAGE_TOKEN = 'bractex_token';
const normalizeRole = (role) => role?.toLowerCase();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem(STORAGE_SESSION);
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [loadingSession, setLoadingSession] = useState(Boolean(localStorage.getItem(STORAGE_TOKEN)));

  useEffect(() => {
    const hydrateSession = async () => {
      const token = localStorage.getItem(STORAGE_TOKEN);
      if (!token) {
        setLoadingSession(false);
        return;
      }

      try {
        const data = await api.me();
        const sessionUser = { ...data.user, role: normalizeRole(data.user.role) };
        setUser(sessionUser);
        localStorage.setItem(STORAGE_SESSION, JSON.stringify(sessionUser));
      } catch {
        localStorage.removeItem(STORAGE_TOKEN);
        localStorage.removeItem(STORAGE_SESSION);
        setUser(null);
      } finally {
        setLoadingSession(false);
      }
    };

    hydrateSession();
  }, []);

  const login = async (email, password, selectedRole) => {
    const data = await api.login({
      email,
      password,
      role: selectedRole.toUpperCase()
    });

    const sessionUser = { ...data.user, role: normalizeRole(data.user.role) };
    localStorage.setItem(STORAGE_TOKEN, data.token);
    localStorage.setItem(STORAGE_SESSION, JSON.stringify(sessionUser));
    setUser(sessionUser);
    return sessionUser;
  };

  const registerClient = async (name, email, password) => {
    const data = await api.register({ name, email, password });
    return data.user;
  };

  const recoverPassword = (email) => api.recoverPassword({ email });

  const logout = () => {
    setUser(null);
    localStorage.removeItem(STORAGE_TOKEN);
    localStorage.removeItem(STORAGE_SESSION);
  };

  return (
    <AuthContext.Provider value={{ user, loadingSession, login, registerClient, recoverPassword, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
