"use client";

import React, { createContext, useContext, useState, useCallback, type ReactNode } from "react";

interface AuthContextType {
  isAuthenticated: boolean;
  userEmail: string | null;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string, name: string) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const login = useCallback(async (email: string, _password: string) => {
    setIsLoading(true);
    // Simulate network delay for demo
    await new Promise((resolve) => setTimeout(resolve, 1200));
    if (email.trim().length > 0) {
      setIsAuthenticated(true);
      setUserEmail(email.trim());
    }
    setIsLoading(false);
  }, []);

  const signup = useCallback(async (email: string, _password: string, _name: string) => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1200));
    if (email.trim().length > 0) {
      setIsAuthenticated(true);
      setUserEmail(email.trim());
    }
    setIsLoading(false);
  }, []);

  const logout = useCallback(() => {
    setIsAuthenticated(false);
    setUserEmail(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{ isAuthenticated, userEmail, login, signup, logout, isLoading }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}