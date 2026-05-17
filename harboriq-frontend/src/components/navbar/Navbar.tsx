"use client";

import Link from "next/link";

import { useRouter } from "next/navigation";

import { useAuth } from "@/context/AuthContext";

import { authFetch } from "@/lib/auth";

import { useEffect, useState } from "react";

type ProfileType = {
  firstName: string;
  username: string;
};

export default function Navbar() {
  const router = useRouter();

  const { isAuthenticated } = useAuth();

  const [profile, setProfile] = useState<ProfileType>({
    firstName: "",
    username: "",
  });

  // =========================
  // LOAD PROFILE
  // =========================

  useEffect(() => {
    const loadProfile = async () => {
      if (!isAuthenticated) return;

      try {
        const response = await authFetch("/profile/me", {
          method: "GET",
        });

        const data = await response.json();

        if (response.ok && !data.message) {
          setProfile({
            firstName: data.firstName || "",
            username: data.username || "",
          });
        }
      } catch (error) {
        console.error("Navbar profile error:", error);
      }
    };

    loadProfile();
  }, [isAuthenticated]);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-black/20 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* LOGO */}
        <Link href="/">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent cursor-pointer">
            HarborIQ
          </h1>
        </Link>

        {/* NAVIGATION */}
        <div className="hidden md:flex items-center gap-8 text-sm text-gray-300">
          <Link
            href={isAuthenticated ? "/dashboard" : "/login"}
            className="hover:text-cyan-400 transition"
          >
            Dashboard
          </Link>

          <Link
            href={isAuthenticated ? "/dashboard/ports" : "/login"}
            className="hover:text-cyan-400 transition"
          >
            Ports
          </Link>

          <Link
            href={isAuthenticated ? "/dashboard/detections" : "/login"}
            className="hover:text-cyan-400 transition"
          >
            Detections
          </Link>

          <button
            onClick={() => {
              if (isAuthenticated) {
                router.push("/dashboard/assistant");
              } else {
                router.push("/login");
              }
            }}
            className="hover:text-cyan-400 transition"
          >
            AI Assistant
          </button>
        </div>

        {/* RIGHT SECTION */}
        <div className="flex items-center gap-4">
          {isAuthenticated ? (
            <button
              onClick={() => router.push("/dashboard/profile")}
              className="w-11 h-11 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center text-black font-bold shadow-lg shadow-cyan-500/20 hover:scale-105 transition"
            >
              {(
                profile.username?.[0] ||
                profile.firstName?.[0] ||
                "H"
              ).toUpperCase()}
            </button>
          ) : (
            <>
              <Link href="/login">
                <button className="text-sm text-gray-300 hover:text-white transition">
                  Login
                </button>
              </Link>

              <Link href="/signup">
                <button className="px-5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 transition text-black text-sm font-semibold shadow-lg shadow-cyan-500/20">
                  Sign Up
                </button>
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
