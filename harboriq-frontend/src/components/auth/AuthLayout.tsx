"use client";

import Link from "next/link";

export default function AuthLayout({
  children,
  title,
  subtitle,
}: {
  children: React.ReactNode;
  title: string;
  subtitle: string;
}) {
  return (
    <main className="min-h-screen bg-black text-white grid lg:grid-cols-2">
      {/* Left Side */}
      <div className="hidden lg:flex relative overflow-hidden border-r border-white/10">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-purple-500/10" />

        <div className="relative z-10 flex flex-col justify-between p-16 w-full">
          <div>
            <Link href="/">
              <h1 className="text-5xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent cursor-pointer w-fit">
                HarborIQ
              </h1>
            </Link>

            <p className="text-gray-400 mt-6 max-w-lg text-lg leading-relaxed">
              AI-powered maritime intelligence platform combining satellite
              imagery, deep learning, and geospatial analytics.
            </p>
          </div>

          <div className="relative">
            <div className="absolute -top-20 left-0 w-72 h-72 bg-cyan-500/20 blur-3xl rounded-full" />

            <div className="absolute bottom-0 right-0 w-72 h-72 bg-purple-500/20 blur-3xl rounded-full" />

            <div className="relative bg-white/[0.03] border border-white/10 rounded-3xl p-8 backdrop-blur-xl">
              <p className="text-cyan-400 text-sm mb-4">
                LIVE MARITIME INTELLIGENCE
              </p>

              <h2 className="text-3xl font-bold leading-tight">
                Monitor vessel activity using AI-powered satellite analytics.
              </h2>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side */}
      <div className="flex items-center justify-center px-6 py-10">
        <div className="w-full max-w-md">
          <div className="mb-10">
            <Link href="/">
              <h1 className="lg:hidden text-4xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent cursor-pointer w-fit mb-6">
                HarborIQ
              </h1>
            </Link>

            <h2 className="text-5xl font-bold">{title}</h2>

            <p className="text-gray-400 mt-4 text-lg">{subtitle}</p>
          </div>

          {children}
        </div>
      </div>
    </main>
  );
}
