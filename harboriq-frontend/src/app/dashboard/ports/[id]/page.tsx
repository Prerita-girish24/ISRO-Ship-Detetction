"use client";

import { useParams } from "next/navigation";

import Image from "next/image";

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
  ShieldAlert,
  Activity,
  Building2,
  Anchor,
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
    return <div className="text-white p-10">Port not found.</div>;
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
        <Image
          src={port.image || "/ports/default.jpg"}
          alt={port.name}
          fill
          className="object-cover"
        />

        <div className="absolute inset-0 bg-black/60" />

        <div className="absolute bottom-10 left-10">
          <p className="text-cyan-400 uppercase tracking-[0.3em] text-sm mb-4">
            Maritime Intelligence
          </p>

          <h1 className="text-5xl md:text-6xl font-bold">{port.name}</h1>

          <p className="text-gray-300 mt-4 text-lg max-w-3xl">
            {port.description}
          </p>
        </div>
      </div>

      {/* Intelligence Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        <div className="rounded-3xl border border-cyan-500/20 bg-gradient-to-br from-cyan-500/10 to-cyan-500/5 p-6">
          <div className="flex items-center justify-between">
            <Activity className="text-cyan-400" size={28} />
            <span className="text-cyan-300 text-sm">Live Monitoring</span>
          </div>

          <h3 className="text-4xl font-bold mt-6">{port.shipTraffic}</h3>

          <p className="text-gray-400 mt-3">Vessel Traffic Activity</p>
        </div>

        <div className="rounded-3xl border border-purple-500/20 bg-gradient-to-br from-purple-500/10 to-purple-500/5 p-6">
          <div className="flex items-center justify-between">
            <ShieldAlert className="text-purple-400" size={28} />
            <span className="text-purple-300 text-sm">Security Grid</span>
          </div>

          <h3 className="text-4xl font-bold mt-6">{port.riskLevel}</h3>

          <p className="text-gray-400 mt-3">Maritime Risk Level</p>
        </div>

        <div className="rounded-3xl border border-emerald-500/20 bg-gradient-to-br from-emerald-500/10 to-emerald-500/5 p-6">
          <div className="flex items-center justify-between">
            <Anchor className="text-emerald-400" size={28} />
            <span className="text-emerald-300 text-sm">Naval Activity</span>
          </div>

          <h3 className="text-4xl font-bold mt-6">Active</h3>

          <p className="text-gray-400 mt-3">Maritime Operations</p>
        </div>

        <div className="rounded-3xl border border-orange-500/20 bg-gradient-to-br from-orange-500/10 to-orange-500/5 p-6">
          <div className="flex items-center justify-between">
            <Building2 className="text-orange-400" size={28} />
            <span className="text-orange-300 text-sm">Industrial Zone</span>
          </div>

          <h3 className="text-4xl font-bold mt-6">
            {port.nearbyIndustries.length}
          </h3>

          <p className="text-gray-400 mt-3">Nearby Strategic Industries</p>
        </div>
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

            <h2 className="text-3xl font-bold">Strategic Importance</h2>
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

            <h2 className="text-3xl font-bold">Intelligence Status</h2>
          </div>

          <div className="mt-6 space-y-4">
            <div className="flex items-center justify-between border border-white/10 rounded-2xl px-5 py-4">
              <span className="text-gray-300">Vessel Monitoring</span>

              <span className="text-cyan-400">Active</span>
            </div>

            <div className="flex items-center justify-between border border-white/10 rounded-2xl px-5 py-4">
              <span className="text-gray-300">Security Status</span>

              <span className="text-cyan-400">{port.securityStatus}</span>
            </div>

            <div className="flex items-center justify-between border border-white/10 rounded-2xl px-5 py-4">
              <span className="text-gray-300">Risk Level</span>

              <span className="text-purple-400">{port.riskLevel}</span>
            </div>

            <div className="flex items-center justify-between border border-white/10 rounded-2xl px-5 py-4">
              <span className="text-gray-300">Ship Traffic</span>

              <span className="text-cyan-400">{port.shipTraffic}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Maritime Timeline */}
      <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-8">
        <div className="flex items-center gap-3 mb-8">
          <Radar className="text-cyan-400" size={28} />

          <h2 className="text-3xl font-bold">Maritime Timeline</h2>
        </div>

        <div className="space-y-6 border-l border-cyan-500/20 pl-6">
          <div className="relative">
            <div className="absolute -left-[33px] top-1 w-4 h-4 rounded-full bg-cyan-400 shadow-lg shadow-cyan-500/50" />

            <p className="text-cyan-400 font-semibold">Initial Development</p>

            <p className="text-gray-400 mt-2">{port.history}</p>
          </div>

          <div className="relative">
            <div className="absolute -left-[33px] top-1 w-4 h-4 rounded-full bg-purple-400 shadow-lg shadow-purple-500/50" />

            <p className="text-purple-400 font-semibold">Strategic Expansion</p>

            <p className="text-gray-400 mt-2">
              Maritime infrastructure and cargo operations expanded
              significantly to support international trade routes.
            </p>
          </div>

          <div className="relative">
            <div className="absolute -left-[33px] top-1 w-4 h-4 rounded-full bg-emerald-400 shadow-lg shadow-emerald-500/50" />

            <p className="text-emerald-400 font-semibold">
              Smart Maritime Future
            </p>

            <p className="text-gray-400 mt-2">{port.futureProjects}</p>
          </div>
        </div>
      </div>

      {/* Nearby Industries */}
      <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-8">
        <h2 className="text-3xl font-bold mb-6">Nearby Industries</h2>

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

      {/* Maritime Operations Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Operational Overview */}
        <div className="bg-gradient-to-br from-cyan-500/10 to-cyan-500/5 border border-cyan-500/20 rounded-3xl p-8">
          <div className="flex items-center gap-3 mb-6">
            <Ship className="text-cyan-400" size={28} />

            <h2 className="text-3xl font-bold">Port Operations</h2>
          </div>

          <div className="space-y-5">
            <div className="flex items-center justify-between border border-white/10 rounded-2xl px-5 py-4">
              <span className="text-gray-300">Cargo Activity</span>

              <span className="text-cyan-300">{port.shipTraffic}</span>
            </div>

            <div className="flex items-center justify-between border border-white/10 rounded-2xl px-5 py-4">
              <span className="text-gray-300">Maritime Operations</span>

              <span className="text-emerald-300">Active</span>
            </div>

            <div className="flex items-center justify-between border border-white/10 rounded-2xl px-5 py-4">
              <span className="text-gray-300">Coastal Conditions</span>

              <span className="text-orange-300">Monitored</span>
            </div>
          </div>
        </div>

        {/* Geographic & Trade Importance */}
        <div className="bg-gradient-to-br from-purple-500/10 to-purple-500/5 border border-purple-500/20 rounded-3xl p-8">
          <div className="flex items-center gap-3 mb-6">
            <Globe className="text-purple-400" size={28} />

            <h2 className="text-3xl font-bold">Maritime Significance</h2>
          </div>

          <p className="text-gray-300 leading-relaxed text-lg">
            {port.strategicImportance}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <div className="px-4 py-2 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-300">
              Trade Connectivity
            </div>

            <div className="px-4 py-2 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-300">
              Coastal Logistics
            </div>

            <div className="px-4 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300">
              Cargo Infrastructure
            </div>
          </div>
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
