"use client";

import Link from "next/link";
import { LayoutDashboard, Radar, Ship, FileText, LogOut } from "lucide-react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-black text-white flex">
      {/* Sidebar */}
      <aside className="w-72 border-r border-white/10 bg-white/5 backdrop-blur-xl p-6 flex flex-col justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            HarborIQ
          </h1>

          <p className="text-gray-500 text-sm mt-2">
            Maritime Intelligence Platform
          </p>

          <nav className="mt-12 space-y-3">
            <Link
              href="/dashboard"
              className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/10 transition"
            >
              <LayoutDashboard size={20} />
              Dashboard
            </Link>

            <Link
              href="/dashboard/analytics"
              className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/10 transition"
            >
              <Radar size={20} />
              Analytics
            </Link>

            <Link
              href="/dashboard/detections"
              className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/10 transition"
            >
              <Ship size={20} />
              Detections
            </Link>

            <Link
              href="/dashboard/reports"
              className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/10 transition"
            >
              <FileText size={20} />
              Reports
            </Link>
          </nav>
        </div>

        <button className="flex items-center gap-3 px-4 py-3 rounded-xl border border-white/10 hover:bg-white/10 transition text-gray-400 hover:text-white">
          <LogOut size={20} />
          Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1">
        {/* Topbar */}
        <header className="h-20 border-b border-white/10 flex items-center justify-between px-8 bg-black/30 backdrop-blur-xl">
          <div>
            <h2 className="text-2xl font-semibold">Intelligence Dashboard</h2>

            <p className="text-gray-500 text-sm">
              HarborIQ Maritime Monitoring System
            </p>
          </div>

          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500" />
        </header>

        {/* Page Content */}
        <div className="p-8">{children}</div>
      </main>
    </div>
  );
}
