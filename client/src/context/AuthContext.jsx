import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { authApi, getStoredToken, setStoredToken } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [team, setTeam] = useState(null);
  const [submission, setSubmission] = useState(null);
  const [loading, setLoading] = useState(true);

  const refreshProfile = useCallback(async () => {
    const token = getStoredToken();
    if (!token) {
      setUser(null);
      setTeam(null);
      setSubmission(null);
      setLoading(false);
      return null;
    }
    try {
      const data = await authApi.me();
      setUser(data.user);
      setTeam(data.team);
      setSubmission(data.submission);
      return data;
    } catch (err) {
      if (err?.status === 401) {
        setStoredToken('');
        setUser(null);
        setTeam(null);
        setSubmission(null);
      }
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshProfile();
  }, [refreshProfile]);

  const login = async (credentials) => {
    const data = await authApi.login(credentials);
    setStoredToken(data.token);
    setUser(data.user);
    setTeam(data.team || null);
    setSubmission(data.submission || null);
    return data;
  };

  const register = async (payload) => {
    const data = await authApi.register(payload);
    setStoredToken(data.token);
    setUser(data.user);
    setTeam(data.team || null);
    setSubmission(null);
    return data;
  };

  const logout = () => {
    setStoredToken('');
    setUser(null);
    setTeam(null);
    setSubmission(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        team,
        submission,
        loading,
        setTeam,
        setSubmission,
        login,
        register,
        logout,
        refreshProfile
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
