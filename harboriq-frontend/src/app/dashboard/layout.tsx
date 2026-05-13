"use client";

import Link from "next/link";

import { useRouter, usePathname } from "next/navigation";

import { LayoutDashboard, Map, Ship, LogOut } from "lucide-react";

import { logout } from "@/lib/auth";

import ProtectedRoute from "@/components/auth/ProtectedRoute";

import AIAssistant from "@/components/assistant/AIAssistant";

import { useState, useEffect } from "react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();

  const pathname = usePathname();

  const [sidebarOpen, setSidebarOpen] = useState(true);

  const [profileOpen, setProfileOpen] = useState(false);

  const [profile, setProfile] = useState({
    firstName: "",
    lastName: "",
    email: "",
    role: "",
    organization: "",
    country: "",
  });

  useEffect(() => {
    const loadProfile = () => {
      const savedProfile = localStorage.getItem("harboriq-profile");

      if (savedProfile) {
        const parsedProfile = JSON.parse(savedProfile);

        requestAnimationFrame(() => {
          setProfile(parsedProfile);
        });
      }
    };

    loadProfile();
  }, []);

  const saveProfile = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8000/profile", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify(profile),
      });

      const data = await response.json();

      console.log(data);

      localStorage.setItem("harboriq-profile", JSON.stringify(profile));

      setProfileOpen(false);
    } catch (error) {
      console.error(error);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();

      router.push("/");
    } catch (error) {
      console.error(error);

      alert("Logout failed");
    }
  };

  const navItemClass = (active: boolean) =>
    `w-full flex items-center gap-3 px-4 py-3 rounded-2xl border transition
    ${
      active
        ? "bg-white/10 border-white/10 text-white"
        : "border-transparent text-gray-400 hover:text-white hover:bg-white/5"
    }`;

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-black text-white flex overflow-hidden">
        {/* Sidebar */}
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
            {/* Logo */}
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

            {/* Description */}
            {sidebarOpen && (
              <p className="text-gray-500 text-sm mt-3 leading-relaxed">
                AI-Powered Maritime Intelligence Platform
              </p>
            )}

            {/* Navigation */}
            <nav className="mt-12 space-y-3">
              {/* Dashboard */}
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

              {/* Explore Ports */}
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

              {/* Detections */}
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

          {/* Logout */}
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 rounded-2xl border border-white/10 hover:bg-white/10 transition text-gray-400 hover:text-white"
          >
            <LogOut size={20} />

            {sidebarOpen && <span>Logout</span>}
          </button>
        </aside>

        {/* Main */}
        <main
          className={`
            flex-1 flex flex-col transition-all duration-300
            ${sidebarOpen ? "ml-72" : "ml-24"}
          `}
        >
          {/* Topbar */}
          <header className="h-20 border-b border-white/10 flex items-center justify-between px-8 bg-black/40 backdrop-blur-xl">
            <div>
              <h2 className="text-2xl font-semibold">
                HarborIQ Intelligence System
              </h2>

              <p className="text-gray-500 text-sm mt-1">
                Maritime Geospatial Monitoring Platform
              </p>
            </div>

            {/* Profile */}
            <div className="relative">
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center gap-4 hover:bg-white/5 px-4 py-2 rounded-2xl transition"
              >
                <div className="hidden md:block text-right">
                  <p className="text-sm font-medium">
                    {profile.firstName || "HarborIQ User"}
                  </p>

                  <p className="text-xs text-gray-500">
                    {profile.role || "Research Analyst"}
                  </p>
                </div>

                <div className="w-11 h-11 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center text-black font-bold shadow-lg shadow-cyan-500/20">
                  {(profile.firstName?.[0] || "H").toUpperCase()}
                </div>
              </button>

              {/* Dropdown */}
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

          {/* Content */}
          <div className="flex-1 p-4 md:p-8 overflow-y-auto">{children}</div>
        </main>
      </div>

      <AIAssistant />
    </ProtectedRoute>
  );
}
