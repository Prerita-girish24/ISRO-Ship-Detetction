"use client";

import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ports } from "@/data/portsData";
import { useEffect, useState } from "react";
import { addRecentActivity } from "@/lib/recentActivity";

import {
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

  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    if (!port) return;

    addRecentActivity({
      title: port.name,
      type: "Port Viewed",
      timestamp: new Date().toLocaleString(),
    });

    const favorites = JSON.parse(
      localStorage.getItem("harboriq-favorite-ports") || "[]",
    );

    requestAnimationFrame(() => {
      setIsFavorite(favorites.includes(port.id));
    });
  }, [port]);

  const handleFavorite = () => {
    if (!port) return;

    const favorites = JSON.parse(
      localStorage.getItem("harboriq-favorite-ports") || "[]",
    );

    let updatedFavorites = [];

    if (favorites.includes(port.id)) {
      updatedFavorites = favorites.filter((fav: string) => fav !== port.id);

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

          {/* Favorite Button */}
          <button
            onClick={handleFavorite}
            className={`mt-6 px-5 py-3 rounded-2xl font-semibold transition-all duration-300 ${
              isFavorite
                ? "bg-emerald-500/20 border border-emerald-400 text-emerald-300"
                : "bg-cyan-500/20 border border-cyan-400 text-cyan-300 hover:bg-cyan-500/30"
            }`}
          >
            {isFavorite ? "★ Added to Favorites" : "☆ Add to Favorites"}
          </button>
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
    </div>
  );
}
