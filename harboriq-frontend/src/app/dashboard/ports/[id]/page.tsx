"use client";

import { useParams } from "next/navigation";

import Link from "next/link";

import { ports } from "@/data/portsData";

import { useEffect } from "react";

import { addRecentActivity } from "@/lib/recentActivity";

import {
  MapPinned,
  Ship,
  Radar,
  Globe,
  ArrowLeft,
} from "lucide-react";

export default function PortDetailsPage() {
  const params = useParams();

  const id = typeof params.id === "string" ? params.id : "";

  const port = ports.find((p) => p.id === id);

  useEffect(() => {
    if (!port) return;

    addRecentActivity({
      title: port.name,
      type: "Port Viewed",
      timestamp: new Date().toLocaleString(),
    });
  }, [port]);

  if (!port) {
    return (
      <div className="text-white p-10">
        Port not found.
      </div>
    );
  }

  return (
    <div className="space-y-10 pb-10">

      {/* Back Button */}
      <Link
        href="/dashboard/ports"
        className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition"
      >
        <ArrowLeft size={18} />
        Back to Ports Map
      </Link>

      {/* Hero Section */}
      <div className="relative h-[350px] rounded-3xl overflow-hidden border border-white/10">

        <img
          src={port.image || "/ports/default.jpg"}
          alt={port.name}
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/60" />

        <div className="absolute bottom-10 left-10">
          <p className="text-cyan-400 uppercase tracking-[0.3em] text-sm mb-4">
            Maritime Intelligence
          </p>

          <h1 className="text-5xl md:text-6xl font-bold">
            {port.name}
          </h1>

          <p className="text-gray-300 mt-4 text-lg max-w-3xl">
            {port.description}
          </p>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* State */}
        <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-6">
          <MapPinned className="text-cyan-400" size={28} />

          <h2 className="text-2xl font-semibold mt-6">
            State
          </h2>

          <p className="text-gray-400 mt-3 text-lg">
            {port.state}
          </p>
        </div>

        {/* Coast */}
        <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-6">
          <Globe className="text-purple-400" size={28} />

          <h2 className="text-2xl font-semibold mt-6">
            Coast
          </h2>

          <p className="text-gray-400 mt-3 text-lg">
            {port.coast}
          </p>
        </div>

        {/* Cargo */}
        <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-6">
          <Ship className="text-cyan-400" size={28} />

          <h2 className="text-2xl font-semibold mt-6">
            Cargo Handled
          </h2>

          <p className="text-gray-400 mt-3 text-lg">
            {port.cargo}
          </p>
        </div>
      </div>

      {/* Intelligence Sections */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        {/* Historical Background */}
        <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-8">
          <h2 className="text-3xl font-bold text-cyan-400">
            Historical Background
          </h2>

          <p className="text-gray-400 mt-6 leading-relaxed text-lg">
            {port.history}
          </p>
        </div>

        {/* Strategic Importance */}
        <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-8">

          <div className="flex items-center gap-3">
            <Radar className="text-cyan-400" size={26} />

            <h2 className="text-3xl font-bold">
              Strategic Importance
            </h2>
          </div>

          <p className="text-gray-400 mt-6 leading-relaxed text-lg">
            {port.strategicImportance}
          </p>
        </div>

        {/* Economic Impact */}
        <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-8">
          <h2 className="text-3xl font-bold text-purple-400">
            Economic Impact
          </h2>

          <p className="text-gray-400 mt-6 leading-relaxed text-lg">
            {port.economy}
          </p>
        </div>

        {/* Intelligence Status */}
        <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-8">

          <div className="flex items-center gap-3">
            <Ship className="text-purple-400" size={26} />

            <h2 className="text-3xl font-bold">
              Intelligence Status
            </h2>
          </div>

          <div className="mt-6 space-y-4">

            <div className="flex items-center justify-between border border-white/10 rounded-2xl px-5 py-4">
              <span className="text-gray-300">
                Vessel Monitoring
              </span>

              <span className="text-cyan-400">
                Active
              </span>
            </div>

            <div className="flex items-center justify-between border border-white/10 rounded-2xl px-5 py-4">
              <span className="text-gray-300">
                Security Status
              </span>

              <span className="text-cyan-400">
                {port.securityStatus}
              </span>
            </div>

            <div className="flex items-center justify-between border border-white/10 rounded-2xl px-5 py-4">
              <span className="text-gray-300">
                Risk Level
              </span>

              <span className="text-purple-400">
                {port.riskLevel}
              </span>
            </div>

            <div className="flex items-center justify-between border border-white/10 rounded-2xl px-5 py-4">
              <span className="text-gray-300">
                Ship Traffic
              </span>

              <span className="text-cyan-400">
                {port.shipTraffic}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Nearby Industries */}
      <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-8">

        <h2 className="text-3xl font-bold mb-6">
          Nearby Industries
        </h2>

        <div className="flex flex-wrap gap-4">

          {port.nearbyIndustries.map((industry: string) => (
            <div
              key={industry}
              className="px-5 py-3 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-300"
            >
              {industry}
            </div>
          ))}
        </div>
      </div>

      {/* Future Projects */}
      <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-8">

        <h2 className="text-3xl font-bold text-cyan-400">
          Future Maritime Projects
        </h2>

        <p className="text-gray-400 mt-6 leading-relaxed text-lg">
          {port.futureProjects}
        </p>
      </div>
    </div>
  );
}