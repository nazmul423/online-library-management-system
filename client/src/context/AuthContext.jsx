import React, { createContext, useContext, useEffect, useState } from 'react';
import { apiRequest } from '../api/client';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('olms_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('olms_token');
    if (!token) {
      setLoading(false);
      return;
    }

    apiRequest('/auth/me')
      .then((res) => {
        setUser(res.user);
        localStorage.setItem('olms_user', JSON.stringify(res.user));
      })
      .catch(() => {
        localStorage.removeItem('olms_token');
        localStorage.removeItem('olms_user');
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, []);

  const loginSession = (token, userObj) => {
    localStorage.setItem('olms_token', token);
    localStorage.setItem('olms_user', JSON.stringify(userObj));
    setUser(userObj);
  };

  const updateSessionUser = (partial) => {
    setUser((prev) => {
      if (!prev) return prev;
      const updated = { ...prev, ...partial };
      localStorage.setItem('olms_user', JSON.stringify(updated));
      return updated;
    });
  };

  const logout = () => {
    localStorage.removeItem('olms_token');
    localStorage.removeItem('olms_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, loginSession, updateSessionUser, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}