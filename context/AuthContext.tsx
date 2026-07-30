"use client";

import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { User } from "@/types";

interface AuthContextValue {
  user: User | null;
  isAuthenticated: boolean;
  login: (name: string, email: string) => void;
  guestLogin: () => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const storedUser = window.localStorage.getItem("electro-auth");
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser) as User);
      } catch {
        window.localStorage.removeItem("electro-auth");
      }
    }
  }, []);

  useEffect(() => {
    if (user) {
      window.localStorage.setItem("electro-auth", JSON.stringify(user));
    } else {
      window.localStorage.removeItem("electro-auth");
    }
  }, [user]);

  const login = useCallback((name: string, email: string) => {
    const nextUser: User = {
      id: crypto.randomUUID(),
      name,
      email,
      role: "member",
    };
    setUser(nextUser);
  }, []);

  const guestLogin = useCallback(() => {
    const nextUser: User = {
      id: crypto.randomUUID(),
      name: "Guest Shopper",
      email: "guest@electro.store",
      role: "guest",
    };
    setUser(nextUser);
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      login,
      guestLogin,
      logout,
    }),
    [guestLogin, login, logout, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
