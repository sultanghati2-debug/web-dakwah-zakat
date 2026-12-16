import { useCallback, useEffect, useState } from 'react';
import { AUTH_TOKEN_KEY, authService, profileService } from '../services/api.js';
import { AuthContext } from './authContextObject.js';

const AUTH_USER_KEY = 'sakinah_auth_user';

function readStoredUser() {
  try {
    const raw = localStorage.getItem(AUTH_USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => readStoredUser());
  const [token, setToken] = useState(() => localStorage.getItem(AUTH_TOKEN_KEY) || '');
  const [initializing, setInitializing] = useState(() =>
    Boolean(localStorage.getItem(AUTH_TOKEN_KEY))
  );

  const persistSession = useCallback((nextUser, nextToken) => {
    setUser(nextUser);
    setToken(nextToken);
    localStorage.setItem(AUTH_TOKEN_KEY, nextToken);
    localStorage.setItem(AUTH_USER_KEY, JSON.stringify(nextUser));
  }, []);

  const clearSession = useCallback(() => {
    setUser(null);
    setToken('');
    localStorage.removeItem(AUTH_TOKEN_KEY);
    localStorage.removeItem(AUTH_USER_KEY);
  }, []);

  useEffect(() => {
    if (!token) return undefined;
    let active = true;

    profileService
      .get()
      .then((res) => {
        if (!active) return;
        if (res?.success && res.data) {
          setUser(res.data);
          localStorage.setItem(AUTH_USER_KEY, JSON.stringify(res.data));
        }
      })
      .catch((err) => {
        if (!active) return;
        if (err?.response?.status === 401) {
          clearSession();
        }
      })
      .finally(() => {
        if (active) setInitializing(false);
      });

    return () => {
      active = false;
    };
  }, [token, clearSession]);

  const login = useCallback(
    async (credentials) => {
      const res = await authService.login(credentials);
      if (res?.success && res.data?.token) {
        persistSession(res.data.user, res.data.token);
      }
      return res;
    },
    [persistSession]
  );

  const register = useCallback(
    async (payload) => {
      const res = await authService.register(payload);
      if (res?.success && res.data?.token) {
        persistSession(res.data.user, res.data.token);
      }
      return res;
    },
    [persistSession]
  );

  const logout = useCallback(async () => {
    try {
      await authService.logout();
    } catch {
      // Tetap bersihkan sesi lokal walau server sedang offline
    } finally {
      clearSession();
    }
  }, [clearSession]);

  const updateProfile = useCallback(async (payload) => {
    const res = await profileService.update(payload);
    if (res?.success && res.data) {
      setUser(res.data);
      localStorage.setItem(AUTH_USER_KEY, JSON.stringify(res.data));
    }
    return res;
  }, []);

  const changePassword = useCallback(async (payload) => {
    return profileService.changePassword(payload);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: Boolean(user && token),
        initializing,
        login,
        register,
        logout,
        updateProfile,
        changePassword,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
