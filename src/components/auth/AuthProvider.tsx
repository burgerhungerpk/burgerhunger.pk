"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { LoginModal } from "./LoginModal";
import { sampleUserFromPhone, type AuthUser } from "./types";

type AuthContextValue = {
  user: AuthUser | null;
  loginWithPhone: (phone: string) => void;
  updateUser: (next: AuthUser) => void;
  logout: () => void;
  openLogin: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loginOpen, setLoginOpen] = useState(false);

  const openLogin = useCallback(() => {
    if (user) return;
    setLoginOpen(true);
  }, [user]);

  const closeLogin = useCallback(() => {
    setLoginOpen(false);
  }, []);

  const loginWithPhone = useCallback((phone: string) => {
    setUser(sampleUserFromPhone(phone));
  }, []);

  const updateUser = useCallback((next: AuthUser) => {
    setUser({
      ...next,
      fullName: `${next.firstName} ${next.lastName}`.trim(),
    });
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({ user, loginWithPhone, updateUser, logout, openLogin }),
    [user, loginWithPhone, updateUser, logout, openLogin],
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
      <LoginModal
        open={loginOpen && !user}
        onClose={closeLogin}
        onVerified={loginWithPhone}
      />
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return value;
}
