'use client';

import { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { useRouter } from 'next/navigation';

interface AuthContextValue {
  isLoggedIn: boolean;
  user: { name: string; email: string; role: string; initials: string } | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const DEMO_EMAIL    = 'admin@velo.io';
const DEMO_PASSWORD = 'password';
const DEMO_USER     = { name: 'Alex Johnson', email: 'admin@velo.io', role: 'Admin', initials: 'AJ' };

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<AuthContextValue['user']>(null);
  const router = useRouter();

  const login = useCallback(async (email: string, password: string): Promise<boolean> => {
    // Simulate async auth check — swap this for a real API call
    await new Promise(r => setTimeout(r, 200));
    if (email === DEMO_EMAIL && password === DEMO_PASSWORD) {
      setIsLoggedIn(true);
      setUser(DEMO_USER);
      router.push('/dashboard');
      return true;
    }
    return false;
  }, [router]);

  const logout = useCallback(() => {
    setIsLoggedIn(false);
    setUser(null);
    router.push('/login');
  }, [router]);

  return (
    <AuthContext.Provider value={{ isLoggedIn, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}