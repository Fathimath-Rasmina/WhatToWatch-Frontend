import { createContext, useState, useEffect, useCallback } from 'react';
import { auth as authApi, setTokens, clearTokens, getAccessToken } from '../services/api';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // ─── Load user from stored token on mount ──────────────────────
  useEffect(() => {
    const token = getAccessToken();
    if (token) {
      authApi
        .profile()
        .then((res) => setUser(res.data))
        .catch(() => {
          clearTokens();
          setUser(null);
        })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  // ─── Login ─────────────────────────────────────────────────────
  const login = useCallback(async (credentials) => {
    const { data } = await authApi.login(credentials);
    setTokens(data.tokens.access, data.tokens.refresh);
    setUser(data.user);
    return data;
  }, []);

  // ─── Register ──────────────────────────────────────────────────
  const register = useCallback(async (formData) => {
    const { data } = await authApi.register(formData);
    setTokens(data.tokens.access, data.tokens.refresh);
    setUser(data.user);
    return data;
  }, []);

  // ─── Logout ────────────────────────────────────────────────────
  const logout = useCallback(() => {
    clearTokens();
    setUser(null);
  }, []);

  // ─── Refresh user profile (call after preference updates, etc.) ─
  const refreshProfile = useCallback(async () => {
    try {
      const { data } = await authApi.profile();
      setUser(data);
    } catch {
      // Silent fail — user state stays as-is
    }
  }, []);

  const value = {
    user,
    loading,
    isAuthenticated: !!user,
    login,
    register,
    logout,
    refreshProfile,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
