"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { MOCK_USER } from "./mock-data";

interface AuthUser {
  name: string;
  email: string;
  avatar: string;
  plan: string;
}

interface AuthContextType {
  user: AuthUser | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  register: (name: string, email: string, password: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem("sovren_auth");
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch {
        localStorage.removeItem("sovren_auth");
      }
    }
  }, []);

  const login = async (email: string, _password: string) => {
    await new Promise((r) => setTimeout(r, 800));
    const mockUser = { ...MOCK_USER, email };
    setUser(mockUser);
    localStorage.setItem("sovren_auth", JSON.stringify(mockUser));
  };

  const register = async (name: string, email: string, _password: string) => {
    await new Promise((r) => setTimeout(r, 1000));
    const mockUser = { name, email, avatar: name.slice(0, 2).toUpperCase(), plan: "Free" };
    setUser(mockUser);
    localStorage.setItem("sovren_auth", JSON.stringify(mockUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("sovren_auth");
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
