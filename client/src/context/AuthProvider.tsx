import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { AUTH_EXPIRED_EVENT, clearToken, getToken, setToken } from '../auth/tokenStorage.ts';
import * as authService from '../services/authService.ts';
import type { User } from '../types/models.ts';

interface AuthContextValue {
  user: User | null;
  isChecking: boolean;
  isAdmin: boolean;
  login: (email: string, password: string) => Promise<User>;
  register: (name: string, email: string, password: string) => Promise<User>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

// Replaces Lab 5's hard-coded currentUser with a real signed-in user.
export function AuthProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient();
  const [user, setUser] = useState<User | null>(null);
  const [isChecking, setIsChecking] = useState<boolean>(() => getToken() !== null);

  const logout = useCallback(() => {
    clearToken();
    setUser(null);
    queryClient.clear(); // drop every cached record that belonged to this session
  }, [queryClient]);

  // On first load, a stored token is only a claim - ask the server who it belongs to.
  useEffect(() => {
    if (!getToken()) return;
    authService
      .getCurrentUser()
      .then(setUser)
      .catch(() => clearToken())
      .finally(() => setIsChecking(false));
  }, []);

  // The API client fires this event when the server rejects our token.
  useEffect(() => {
    const onExpired = () => logout();
    window.addEventListener(AUTH_EXPIRED_EVENT, onExpired);
    return () => window.removeEventListener(AUTH_EXPIRED_EVENT, onExpired);
  }, [logout]);

  const login = useCallback(async (email: string, password: string) => {
    const result = await authService.login(email, password);
    setToken(result.token);
    setUser(result.user);
    return result.user;
  }, []);

  const register = useCallback(async (name: string, email: string, password: string) => {
    const result = await authService.register(name, email, password);
    setToken(result.token);
    setUser(result.user);
    return result.user;
  }, []);

  const value: AuthContextValue = { user, isChecking, isAdmin: user?.role === 'admin', login, register, logout };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (context === null) {
    throw new Error('useAuth must be used inside <AuthProvider>.');
  }
  return context;
}
