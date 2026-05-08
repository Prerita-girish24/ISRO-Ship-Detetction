"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-black/20 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent cursor-pointer">
            HarborIQ
          </h1>
        </Link>

        {/* Navigation */}
        <div className="hidden md:flex items-center gap-8 text-sm text-gray-300">
          <button className="hover:text-cyan-400 transition">Dashboard</button>

          <button className="hover:text-cyan-400 transition">Ports</button>

          <button className="hover:text-cyan-400 transition">Analytics</button>

          <button className="hover:text-cyan-400 transition">
            AI Assistant
          </button>
        </div>

        {/* Auth Buttons */}
        <div className="flex items-center gap-4">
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
        </div>
      </div>
    </nav>
  );
}
