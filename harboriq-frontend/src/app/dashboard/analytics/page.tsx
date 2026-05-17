"use client";

import { useEffect, useState } from "react";

import { authFetch } from "@/lib/auth";

export default function AnalyticsPage() {
  const [stats, setStats] = useState({
    portsExplored: 0,

    detectionsAnalyzed: 0,

    activeSessions: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadAnalytics = async () => {
      try {
        const response = await authFetch(
          "/analytics/profile-stats",

          {
            method: "GET",
          },
        );

        const data = await response.json();

        setStats({
          portsExplored: data.portsExplored || 0,

          detectionsAnalyzed: data.detectionsAnalyzed || 0,

          activeSessions: data.activeSessions || 0,
        });
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadAnalytics();
  }, []);

  if (loading) {
    return (
      <div
        className="
      flex
      items-center
      justify-center
      min-h-screen"
      >
        Loading analytics...
      </div>
    );
  }

  return (
    <div
      className="
space-y-8"
    >
      <div>
        <p
          className="
text-cyan-400
uppercase
tracking-[0.3em]
text-sm
mb-4"
        >
          Operational Intelligence
        </p>

        <h1
          className="
text-5xl
font-bold"
        >
          Analytics Dashboard
        </h1>

        <p
          className="
text-gray-400
mt-4
text-lg"
        >
          Real maritime activity analytics powered by MongoDB.
        </p>
      </div>

      <div
        className="
grid
grid-cols-1
md:grid-cols-3
gap-6"
      >
        <div
          className="
bg-[#07111f]
border
border-cyan-500/20
rounded-3xl
p-8"
        >
          <p
            className="
text-gray-400"
          >
            Ports Explored
          </p>

          <h2
            className="
text-5xl
font-bold
text-cyan-400
mt-4"
          >
            {stats.portsExplored}
          </h2>
        </div>

        <div
          className="
bg-[#07111f]
border
border-purple-500/20
rounded-3xl
p-8"
        >
          <p
            className="
text-gray-400"
          >
            Detections Analyzed
          </p>

          <h2
            className="
text-5xl
font-bold
text-purple-400
mt-4"
          >
            {stats.detectionsAnalyzed}
          </h2>
        </div>

        <div
          className="
bg-[#07111f]
border
border-emerald-500/20
rounded-3xl
p-8"
        >
          <p
            className="
text-gray-400"
          >
            Active Sessions
          </p>

          <h2
            className="
text-5xl
font-bold
text-emerald-400
mt-4"
          >
            {stats.activeSessions}
          </h2>
        </div>
      </div>
    </div>
  );
}
