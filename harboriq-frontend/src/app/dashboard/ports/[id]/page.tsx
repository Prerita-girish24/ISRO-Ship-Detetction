"use client";

import { useParams } from "next/navigation";

import { ports } from "@/data/portsData";

import { useEffect } from "react";

import { addRecentActivity } from "@/lib/recentActivity";

import { MapPinned, Ship, Radar, Globe } from "lucide-react";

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
    return <div className="text-white">Port not found.</div>;
  }

  return (
    <div className="space-y-10">
      {/* Header */}
      <div>
        <p className="text-cyan-400 uppercase tracking-[0.3em] text-sm mb-4">
          Maritime Intelligence
        </p>

        <h1 className="text-5xl font-bold">{port.name}</h1>

        <p className="text-gray-400 mt-4 text-lg max-w-3xl">
          {port.description}
        </p>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* State */}
        <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-6">
          <MapPinned className="text-cyan-400" size={28} />

          <h2 className="text-2xl font-semibold mt-6">State</h2>

          <p className="text-gray-400 mt-3 text-lg">{port.state}</p>
        </div>

        {/* Coast */}
        <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-6">
          <Globe className="text-purple-400" size={28} />

          <h2 className="text-2xl font-semibold mt-6">Coast</h2>

          <p className="text-gray-400 mt-3 text-lg">{port.coast}</p>
        </div>

        {/* Cargo */}
        <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-6">
          <Ship className="text-cyan-400" size={28} />

          <h2 className="text-2xl font-semibold mt-6">Cargo Handled</h2>

          <p className="text-gray-400 mt-3 text-lg">{port.cargo}</p>
        </div>
      </div>

      {/* Intelligence Sections */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Strategic Importance */}
        <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-8">
          <div className="flex items-center gap-3">
            <Radar className="text-cyan-400" size={26} />

            <h2 className="text-3xl font-bold">Strategic Importance</h2>
          </div>

          <p className="text-gray-400 mt-6 leading-relaxed text-lg">
            {port.name} plays a significant role in India&apos;s maritime
            infrastructure and shipping ecosystem. HarborIQ intelligence systems
            monitor vessel movement, cargo activity, and maritime operations
            associated with this port.
          </p>
        </div>

        {/* Intelligence Status */}
        <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-8">
          <div className="flex items-center gap-3">
            <Ship className="text-purple-400" size={26} />

            <h2 className="text-3xl font-bold">Intelligence Status</h2>
          </div>

          <div className="mt-6 space-y-4">
            <div className="flex items-center justify-between border border-white/10 rounded-2xl px-5 py-4">
              <span className="text-gray-300">Vessel Monitoring</span>

              <span className="text-cyan-400">Active</span>
            </div>

            <div className="flex items-center justify-between border border-white/10 rounded-2xl px-5 py-4">
              <span className="text-gray-300">Satellite Tracking</span>

              <span className="text-cyan-400">Operational</span>
            </div>

            <div className="flex items-center justify-between border border-white/10 rounded-2xl px-5 py-4">
              <span className="text-gray-300">Detection Pipeline</span>

              <span className="text-purple-400">Ready</span>
            </div>
          </div>
        </div>
      </div>

      {/* Future Detection Area */}
      <div className="bg-white/[0.03] border border-dashed border-white/10 rounded-3xl p-10 text-center">
        <h2 className="text-3xl font-bold">YOLO Detection Intelligence</h2>

        <p className="text-gray-400 mt-4 text-lg">
          Satellite vessel detections and AI-generated intelligence outputs for{" "}
          {port.name} will appear here.
        </p>
      </div>
    </div>
  );
}
