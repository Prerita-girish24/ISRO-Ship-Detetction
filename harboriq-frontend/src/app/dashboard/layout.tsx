"use client";

import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { useState, useEffect, ReactNode } from "react";

import { AIProvider } from "@/context/AIContext";

import { LayoutDashboard, Map, Ship, Bot, LogOut } from "lucide-react";

import { logout, authFetch } from "@/lib/auth";

import ProtectedRoute from "@/components/auth/ProtectedRoute";
import AIAssistant from "@/components/assistant/AIAssistant";

type ProfileType = {
  firstName: string;
  lastName: string;
  email: string;
  role: string;
  organization: string;
  country: string;
  username: string;
};

const defaultProfile: ProfileType = {
  firstName: "",
  lastName: "",
  email: "",
  role: "",
  organization: "",
  country: "",
  username: "",
};

type DashboardLayoutProps = {
  children: ReactNode;
};

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const router = useRouter();

  const pathname = usePathname();

  const [sidebarOpen, setSidebarOpen] = useState<boolean>(true);

  const [profileOpen, setProfileOpen] = useState<boolean>(false);

  const [profile, setProfile] = useState<ProfileType>(defaultProfile);

  // =========================
  // LOAD PROFILE
  // =========================

  useEffect(() => {
    const loadProfile = async (): Promise<void> => {
      try {
        const response = await authFetch("/profile/me", {
          method: "GET",
        });

        const data = await response.json();

        if (response.ok && !data.message) {
          setProfile({
            ...defaultProfile,
            ...data,
          });
        }
      } catch (error) {
        console.error("Failed to load profile:", error);
      }
    };

    loadProfile();
  }, []);

  // =========================
  // LOGOUT
  // =========================

  const handleLogout = async (): Promise<void> => {
    try {
      logout();

      router.replace("/");
    } catch (error) {
      console.error(error);

      alert("Logout failed");
    }
  };

  // =========================
  // NAVIGATION STYLE
  // =========================

  const navItemClass = (active: boolean): string =>
    `w-full flex items-center gap-3 px-4 py-3 rounded-2xl border transition
    ${
      active
        ? "bg-white/10 border-white/10 text-white"
        : "border-transparent text-gray-400 hover:text-white hover:bg-white/5"
    }`;

  return (
    <ProtectedRoute>
      <AIProvider>
        <div className="min-h-screen bg-[#020617] text-white flex overflow-hidden">
          {/* SIDEBAR */}
          <aside
            className={`
            fixed top-0 left-0 z-[999]
            h-screen
            bg-[#050816]
            border-r border-white/10
            transition-all duration-300
            flex flex-col justify-between

            ${sidebarOpen ? "w-72 p-6" : "w-24 p-4"}
          `}
          >
            <div>
              {/* LOGO */}
              <Link href="/">
                <h1
                  className={`
                  font-bold
                  bg-gradient-to-r
                  from-cyan-400
                  to-purple-500
                  bg-clip-text
                  text-transparent
                  cursor-pointer
                  hover:opacity-90
                  transition
                  ${sidebarOpen ? "text-4xl" : "text-2xl"}
                `}
                >
                  HarborIQ
                </h1>
              </Link>

              {/* DESCRIPTION */}
              {sidebarOpen && (
                <p className="text-gray-500 text-sm mt-3 leading-relaxed">
                  AI-Powered Maritime Intelligence Platform
                </p>
              )}

              {/* NAVIGATION */}
              <nav className="mt-12 space-y-3">
                {/* AI ASSISTANT */}
                <button
                  onClick={() => {
                    if (pathname.startsWith("/dashboard/assistant")) {
                      setSidebarOpen(!sidebarOpen);
                    } else {
                      router.push("/dashboard/assistant");
                    }
                  }}
                  className={navItemClass(
                    pathname.startsWith("/dashboard/assistant"),
                  )}
                >
                  <Bot size={20} />

                  {sidebarOpen && <span>AI Assistant</span>}
                </button>

                {/* DASHBOARD */}
                <button
                  onClick={() => {
                    if (pathname === "/dashboard") {
                      setSidebarOpen(!sidebarOpen);
                    } else {
                      router.push("/dashboard");
                    }
                  }}
                  className={navItemClass(pathname === "/dashboard")}
                >
                  <LayoutDashboard size={20} />

                  {sidebarOpen && <span>Dashboard</span>}
                </button>

                {/* PORTS */}
                <button
                  onClick={() => {
                    if (pathname.startsWith("/dashboard/ports")) {
                      setSidebarOpen(!sidebarOpen);
                    } else {
                      router.push("/dashboard/ports");
                    }
                  }}
                  className={navItemClass(
                    pathname.startsWith("/dashboard/ports"),
                  )}
                >
                  <Map size={20} />

                  {sidebarOpen && <span>Explore Ports</span>}
                </button>

                {/* DETECTIONS */}
                <button
                  onClick={() => {
                    if (pathname.startsWith("/dashboard/detections")) {
                      setSidebarOpen(!sidebarOpen);
                    } else {
                      router.push("/dashboard/detections");
                    }
                  }}
                  className={navItemClass(
                    pathname.startsWith("/dashboard/detections"),
                  )}
                >
                  <Ship size={20} />

                  {sidebarOpen && <span>Detections</span>}
                </button>
              </nav>
            </div>

            {/* LOGOUT */}
            <button
              onClick={handleLogout}
              className="flex items-center gap-3 px-4 py-3 rounded-2xl border border-white/10 hover:bg-white/10 transition text-gray-400 hover:text-white"
            >
              <LogOut size={20} />

              {sidebarOpen && <span>Logout</span>}
            </button>
          </aside>

          {/* MAIN */}
          <main
            className={`
            flex-1 flex flex-col transition-all duration-300
            ${sidebarOpen ? "ml-72" : "ml-24"}
          `}
          >
            {/* TOPBAR */}
            <header className="h-20 border-b border-white/10 flex items-center justify-between px-8 bg-black/40 backdrop-blur-xl">
              <div>
                <h2 className="text-2xl font-semibold">
                  HarborIQ Intelligence System
                </h2>

                <p className="text-gray-500 text-sm mt-1">
                  Maritime Geospatial Monitoring Platform
                </p>
              </div>

              {/* PROFILE */}
              <div className="relative">
                <button
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="flex items-center gap-4 hover:bg-white/5 px-4 py-2 rounded-2xl transition"
                >
                  <div className="hidden md:block text-right">
                    <p className="text-sm font-medium">
                      {profile.username || profile.firstName || "HarborIQ User"}
                    </p>

                    <p className="text-xs text-gray-500">
                      {profile.role || "Research Analyst"}
                    </p>
                  </div>

                  <div className="w-11 h-11 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center text-black font-bold shadow-lg shadow-cyan-500/20">
                    {(
                      profile.username?.[0] ||
                      profile.firstName?.[0] ||
                      "H"
                    ).toUpperCase()}
                  </div>
                </button>

                {/* DROPDOWN */}
                {profileOpen && (
                  <div className="absolute right-0 top-16 w-56 rounded-2xl border border-white/10 bg-[#07111f] p-3 shadow-2xl z-50">
                    <button
                      onClick={() => {
                        setProfileOpen(false);

                        router.push("/dashboard/profile");
                      }}
                      className="w-full text-left px-4 py-3 rounded-xl hover:bg-white/5 transition"
                    >
                      My Profile
                    </button>

                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-3 rounded-xl hover:bg-red-500/10 text-red-400 transition"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            </header>

            {/* CONTENT */}
            <div className="flex-1 p-4 md:p-8 overflow-x-hidden overflow-y-auto">
              {children}
            </div>
          </main>
        </div>

        <AIAssistant />
      </AIProvider>
    </ProtectedRoute>
  );
}
