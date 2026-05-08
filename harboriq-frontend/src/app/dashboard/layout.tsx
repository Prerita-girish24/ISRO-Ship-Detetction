"use client";

import Link from "next/link";

import { useRouter } from "next/navigation";

import { LayoutDashboard, Radar, Ship, FileText, LogOut } from "lucide-react";

import { logout } from "@/lib/auth";

import ProtectedRoute from "@/components/auth/ProtectedRoute";

import AIAssistant from "@/components/assistant/AIAssistant";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await logout();

      router.push("/");
    } catch (error) {
      console.error(error);

      alert("Logout failed");
    }
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-black text-white flex">
        {/* Sidebar */}
        <aside className="w-72 border-r border-white/10 bg-white/[0.03] backdrop-blur-2xl p-6 flex flex-col justify-between">
          <div>
            {/* Logo */}
            <Link href="/">
              <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent cursor-pointer hover:opacity-90 transition">
                HarborIQ
              </h1>
            </Link>

            <p className="text-gray-500 text-sm mt-3 leading-relaxed">
              AI-Powered Maritime Intelligence Platform
            </p>

            {/* Navigation */}
            <nav className="mt-12 space-y-3">
              <Link
                href="/dashboard"
                className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-white/5 hover:bg-white/10 border border-transparent hover:border-white/10 transition"
              >
                <LayoutDashboard size={20} />
                Dashboard
              </Link>

              <Link
                href="/dashboard/analytics"
                className="flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-white/10 border border-transparent hover:border-white/10 transition text-gray-300 hover:text-white"
              >
                <Radar size={20} />
                Analytics
              </Link>

              <Link
                href="/dashboard/detections"
                className="flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-white/10 border border-transparent hover:border-white/10 transition text-gray-300 hover:text-white"
              >
                <Ship size={20} />
                Detections
              </Link>

              <Link
                href="/dashboard/reports"
                className="flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-white/10 border border-transparent hover:border-white/10 transition text-gray-300 hover:text-white"
              >
                <FileText size={20} />
                Reports
              </Link>
            </nav>
          </div>

          {/* Logout */}
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 rounded-2xl border border-white/10 hover:bg-white/10 transition text-gray-400 hover:text-white"
          >
            <LogOut size={20} />
            Logout
          </button>
        </aside>

        {/* Main Content */}
        <main className="flex-1 flex flex-col">
          {/* Topbar */}
          <header className="h-20 border-b border-white/10 flex items-center justify-between px-8 bg-black/30 backdrop-blur-xl">
            <div>
              <h2 className="text-2xl font-semibold">Intelligence Dashboard</h2>

              <p className="text-gray-500 text-sm mt-1">
                HarborIQ Maritime Monitoring System
              </p>
            </div>

            {/* Profile */}
            <div className="flex items-center gap-4">
              <div className="hidden md:block text-right">
                <p className="text-sm font-medium">HarborIQ User</p>

                <p className="text-xs text-gray-500">Research Analyst</p>
              </div>

              <div className="w-11 h-11 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center text-black font-bold shadow-lg shadow-cyan-500/20">
                P
              </div>
            </div>
          </header>

          {/* Content */}
          <div className="flex-1 p-8 overflow-y-auto">{children}</div>
        </main>
      </div>
      <AIAssistant />
    </ProtectedRoute>
  );
}
