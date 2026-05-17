"use client";

import { useEffect } from "react";

import { useRouter } from "next/navigation";

import { useAuth } from "@/context/AuthContext";

export default function ProtectedRoute({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();

  const { isAuthenticated, loading } = useAuth();

  // =========================
  // REDIRECT UNAUTHENTICATED USERS
  // =========================

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.replace("/login");
    }
  }, [isAuthenticated, loading, router]);

  // =========================
  // LOADING STATE
  // =========================

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-cyan-400 text-lg animate-pulse">
          Loading HarborIQ...
        </div>
      </div>
    );
  }

  // =========================
  // BLOCK PAGE FLASH
  // =========================

  if (!isAuthenticated) {
    return null;
  }

  // =========================
  // AUTHORIZED CONTENT
  // =========================

  return <>{children}</>;
}
