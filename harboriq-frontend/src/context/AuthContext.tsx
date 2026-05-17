"use client";

import { createContext, useContext, useEffect, useState } from "react";

import { getToken, logout as authLogout } from "@/lib/auth";

type AuthContextType = {
  isAuthenticated: boolean;
  loading: boolean;
  refreshAuth: () => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType>({
  isAuthenticated: false,
  loading: true,
  refreshAuth: () => {},
  logout: () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const [loading, setLoading] = useState(true);

  // =========================
  // CHECK AUTH
  // =========================

  const checkAuth = () => {
    const token = getToken();

    setIsAuthenticated(!!token);

    setLoading(false);
  };

  // =========================
  // REFRESH AUTH
  // =========================

  const refreshAuth = () => {
    checkAuth();
  };

  // =========================
  // LOGOUT
  // =========================

  const logout = () => {
    authLogout();

    setIsAuthenticated(false);
  };

  // =========================
  // INITIAL LOAD
  // =========================

  useEffect(() => {
    const initializeAuth = async () => {
      checkAuth();
    };

    initializeAuth();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        loading,
        refreshAuth,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
