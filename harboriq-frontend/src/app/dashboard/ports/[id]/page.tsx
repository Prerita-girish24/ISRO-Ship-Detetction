"use client";

import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

import { ports } from "@/data/portsData";
import { addRecentActivity } from "@/lib/recentActivity";

import {
  ArrowLeft,
  ShieldAlert,
  Activity,
  Building2,
  Anchor,
  Ship,
  MapPinned,
  Radar,
  CircleAlert,
  Fuel,
  BriefcaseBusiness,
  Waves,
} from "lucide-react";

export default function PortDetailsPage() {
  const params = useParams();

  const id = typeof params.id === "string" ? params.id : "";

  const port = ports.find((p) => p.id === id);

  const [isFavorite, setIsFavorite] = useState(false);

  // =========================
  // OPERATIONAL ANALYSIS
  // =========================

  const operationalAnalysis = useMemo(() => {
    if (!port) {
      return "";
    }

    return `
${port.name} serves as a strategically significant maritime logistics hub along the ${port.coast.toLowerCase()}.

The port supports ${port.shipTraffic.toLowerCase()} vessel movement and handles cargo categories including ${port.cargo.toLowerCase()}.

Operationally, the surrounding ecosystem includes industries such as ${port.nearbyIndustries.join(", ")}.

Regional maritime activity in this zone is influenced by coastal weather systems, cargo throughput pressure, and logistics infrastructure expansion.

The port remains operationally important for Indian trade continuity, shipping connectivity, industrial supply chains, and maritime monitoring operations.
    `;
  }, [port]);

  // =========================
  // EFFECTS
  // =========================

  useEffect(() => {
    if (!port) {
      return;
    }

    addRecentActivity({
      title: port.name,
      type: "Port Viewed",
      timestamp: new Date().toLocaleString(),
    });

    const favorites = JSON.parse(
      localStorage.getItem("harboriq-favorite-ports") || "[]",
    ) as string[];

    requestAnimationFrame(() => {
      setIsFavorite(favorites.includes(port.id));
    });
  }, [port]);

  // =========================
  // FAVORITES
  // =========================

  const handleFavorite = () => {
    if (!port) {
      return;
    }

    const favorites = JSON.parse(
      localStorage.getItem("harboriq-favorite-ports") || "[]",
    ) as string[];

    let updatedFavorites: string[] = [];

    if (favorites.includes(port.id)) {
      updatedFavorites = favorites.filter((fav) => fav !== port.id);

      setIsFavorite(false);
    } else {
      updatedFavorites = [...favorites, port.id];

      setIsFavorite(true);
    }

    localStorage.setItem(
      "harboriq-favorite-ports",
      JSON.stringify(updatedFavorites),
    );
  };

  // =========================
  // NOT FOUND
  // =========================

  if (!port) {
    return <div className="text-white p-10">Port not found.</div>;
  }

  // =========================
  // PAGE
  // =========================

  return (
    <div className="space-y-10 pb-16">
      {/* BACK */}

      <Link
        href="/dashboard/ports"
        className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition"
      >
        <ArrowLeft size={18} />
        Back to Ports Map
      </Link>

      {/* HERO */}

      <div className="relative h-[420px] overflow-hidden rounded-3xl border border-white/10">
        <Image
          src={port.image || "/ports/default.jpg"}
          alt={port.name}
          fill
          className="object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/20" />

        <div className="absolute bottom-10 left-10 right-10 z-10">
          <div className="flex flex-wrap items-center gap-3 mb-5">
            <div className="px-4 py-2 rounded-full bg-cyan-500/20 border border-cyan-400/30 text-cyan-300 text-sm">
              Maritime Intelligence
            </div>

            <div className="px-4 py-2 rounded-full bg-purple-500/20 border border-purple-400/30 text-purple-300 text-sm">
              {port.state}
            </div>

            <div className="px-4 py-2 rounded-full bg-orange-500/20 border border-orange-400/30 text-orange-300 text-sm">
              {port.shipTraffic} Traffic
            </div>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold">{port.name}</h1>

          <p className="text-gray-300 mt-5 max-w-4xl text-lg leading-relaxed">
            {port.description}
          </p>

          <div className="flex flex-wrap items-center gap-4 mt-7">
            <button
              onClick={handleFavorite}
              className={`px-5 py-3 rounded-2xl font-semibold transition-all duration-300 ${
                isFavorite
                  ? "bg-emerald-500/20 border border-emerald-400 text-emerald-300"
                  : "bg-cyan-500/20 border border-cyan-400 text-cyan-300 hover:bg-cyan-500/30"
              }`}
            >
              {isFavorite ? "★ Added to Favorites" : "☆ Add to Favorites"}
            </button>

            <div className="flex items-center gap-2 text-gray-300 text-sm">
              <MapPinned size={16} />
              {port.coast}
            </div>
          </div>
        </div>
      </div>

      {/* METRICS */}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        <div className="rounded-3xl border border-cyan-500/20 bg-cyan-500/10 p-6">
          <div className="flex items-center justify-between">
            <Activity className="text-cyan-400" size={28} />

            <span className="text-cyan-300 text-sm">Traffic Monitoring</span>
          </div>

          <h3 className="text-4xl font-bold mt-6">{port.shipTraffic}</h3>

          <p className="text-gray-400 mt-3">Maritime Vessel Activity</p>
        </div>

        <div className="rounded-3xl border border-purple-500/20 bg-purple-500/10 p-6">
          <div className="flex items-center justify-between">
            <ShieldAlert className="text-purple-400" size={28} />

            <span className="text-purple-300 text-sm">Risk Intelligence</span>
          </div>

          <h3 className="text-3xl font-bold mt-6">{port.riskLevel}</h3>

          <p className="text-gray-400 mt-3">Maritime Risk Level</p>
        </div>

        <div className="rounded-3xl border border-emerald-500/20 bg-emerald-500/10 p-6">
          <div className="flex items-center justify-between">
            <Anchor className="text-emerald-400" size={28} />

            <span className="text-emerald-300 text-sm">
              Maritime Operations
            </span>
          </div>

          <h3 className="text-4xl font-bold mt-6">Active</h3>

          <p className="text-gray-400 mt-3">Strategic Port Activity</p>
        </div>

        <div className="rounded-3xl border border-orange-500/20 bg-orange-500/10 p-6">
          <div className="flex items-center justify-between">
            <Building2 className="text-orange-400" size={28} />

            <span className="text-orange-300 text-sm">Industrial Network</span>
          </div>

          <h3 className="text-4xl font-bold mt-6">
            {port.nearbyIndustries.length}
          </h3>

          <p className="text-gray-400 mt-3">Connected Industries</p>
        </div>
      </div>

      {/* STRATEGIC SECTION */}

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8">
          <div className="flex items-center gap-3 mb-6">
            <Radar className="text-cyan-400" />

            <h2 className="text-2xl font-bold">Strategic Intelligence</h2>
          </div>

          <div className="space-y-6 text-gray-300 leading-relaxed">
            <div>
              <h3 className="text-white font-semibold mb-2">
                Historical Importance
              </h3>

              <p>{port.history}</p>
            </div>

            <div>
              <h3 className="text-white font-semibold mb-2">
                Strategic Maritime Role
              </h3>

              <p>{port.strategicImportance}</p>
            </div>

            <div>
              <h3 className="text-white font-semibold mb-2">
                Economic Contribution
              </h3>

              <p>{port.economy}</p>
            </div>
          </div>
        </div>

        {/* SECURITY */}

        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8">
          <div className="flex items-center gap-3 mb-6">
            <ShieldAlert className="text-purple-400" />

            <h2 className="text-2xl font-bold">Security & Risk Assessment</h2>
          </div>

          <div className="space-y-6 text-gray-300 leading-relaxed">
            <div>
              <h3 className="text-white font-semibold mb-2">Security Status</h3>

              <p>{port.securityStatus}</p>
            </div>

            <div>
              <h3 className="text-white font-semibold mb-2">Risk Factors</h3>

              <p>{port.riskLevel}</p>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="rounded-2xl border border-white/10 p-4 bg-black/20">
                <div className="flex items-center gap-2 text-cyan-300 mb-2">
                  <Ship size={16} />
                  Traffic Density
                </div>

                <p className="text-white font-semibold">{port.shipTraffic}</p>
              </div>

              <div className="rounded-2xl border border-white/10 p-4 bg-black/20">
                <div className="flex items-center gap-2 text-orange-300 mb-2">
                  <CircleAlert size={16} />
                  Coastal Exposure
                </div>

                <p className="text-white font-semibold">Seasonal Monitoring</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CARGO */}

      <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8">
        <div className="flex items-center gap-3 mb-8">
          <Fuel className="text-cyan-400" />

          <h2 className="text-2xl font-bold">Cargo & Trade Intelligence</h2>
        </div>

        <div className="flex flex-wrap gap-4">
          {port.cargo.split(",").map((item, index) => (
            <div
              key={index}
              className="px-5 py-3 rounded-2xl border border-cyan-500/20 bg-cyan-500/10 text-cyan-200"
            >
              {item.trim()}
            </div>
          ))}
        </div>
      </div>

      {/* INDUSTRIES */}

      <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8">
        <div className="flex items-center gap-3 mb-8">
          <BriefcaseBusiness className="text-emerald-400" />

          <h2 className="text-2xl font-bold">Industrial Ecosystem</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
          {port.nearbyIndustries.map((industry, index) => (
            <div
              key={index}
              className="rounded-2xl border border-white/10 bg-black/20 p-5"
            >
              <div className="flex items-center gap-3 mb-3">
                <Building2 className="text-cyan-400" size={20} />

                <span className="font-medium text-white">{industry}</span>
              </div>

              <p className="text-gray-400 text-sm leading-relaxed">
                Strategic industrial infrastructure connected to maritime
                logistics operations.
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* FUTURE PROJECTS */}

      <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8">
        <div className="flex items-center gap-3 mb-6">
          <Waves className="text-orange-400" />

          <h2 className="text-2xl font-bold">Infrastructure Outlook</h2>
        </div>

        <p className="text-gray-300 leading-relaxed text-lg">
          {port.futureProjects}
        </p>
      </div>

      {/* AI ANALYSIS */}

      <div className="rounded-3xl border border-cyan-500/20 bg-cyan-500/10 p-8">
        <div className="flex items-center gap-3 mb-6">
          <Radar className="text-cyan-400" />

          <h2 className="text-2xl font-bold">HarborIQ Operational Analysis</h2>
        </div>

        <div className="text-gray-300 leading-[1.9] whitespace-pre-line text-lg">
          {operationalAnalysis}
        </div>
      </div>
    </div>
  );
}
