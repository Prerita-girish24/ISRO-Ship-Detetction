"use client";

import Link from "next/link";

import { ArrowRight, Clock3, MapPinned, Radar } from "lucide-react";

import { useState } from "react";

import { getRecentActivity, ActivityItem } from "@/lib/recentActivity";

export default function DashboardPage() {
  const [activities] = useState<ActivityItem[]>(getRecentActivity());

  return (
    <div className="space-y-10">
      {/* Header */}
      <div>
        <p className="text-cyan-400 uppercase tracking-[0.3em] text-sm mb-4">
          HarborIQ Command Center
        </p>

        <h1 className="text-5xl font-bold">Welcome back, Prerita</h1>

        <p className="text-gray-400 mt-4 text-lg max-w-3xl">
          Monitor maritime intelligence, explore Indian ports, and analyze
          vessel activity using geospatial intelligence systems.
        </p>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Explore Ports */}
        <Link href="/dashboard/ports">
          <div className="group bg-white/[0.03] border border-white/10 hover:border-cyan-500/30 rounded-3xl p-6 transition cursor-pointer hover:bg-cyan-500/[0.04]">
            <div className="flex items-center justify-between">
              <MapPinned className="text-cyan-400" size={30} />

              <ArrowRight className="text-gray-500 group-hover:text-cyan-400 transition" />
            </div>

            <h2 className="text-2xl font-semibold mt-8">Explore Ports</h2>

            <p className="text-gray-400 mt-3 leading-relaxed">
              Navigate through Indian maritime infrastructure and port
              intelligence systems.
            </p>
          </div>
        </Link>

        {/* Detections */}
        <Link href="/dashboard/detections">
          <div className="group bg-white/[0.03] border border-white/10 hover:border-purple-500/30 rounded-3xl p-6 transition cursor-pointer hover:bg-purple-500/[0.04]">
            <div className="flex items-center justify-between">
              <Radar className="text-purple-400" size={30} />

              <ArrowRight className="text-gray-500 group-hover:text-purple-400 transition" />
            </div>

            <h2 className="text-2xl font-semibold mt-8">Detection Activity</h2>

            <p className="text-gray-400 mt-3 leading-relaxed">
              Analyze AI-generated vessel detections and satellite intelligence
              outputs.
            </p>
          </div>
        </Link>

        {/* Recent Sessions */}
        <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-6">
          <div className="flex items-center justify-between">
            <Clock3 className="text-white" size={30} />
          </div>

          <h2 className="text-2xl font-semibold mt-8">Recent Sessions</h2>

          <p className="text-gray-400 mt-3 leading-relaxed">
            Activity updates are tracked dynamically based on explored ports and
            intelligence interactions.
          </p>
        </div>
      </div>

      {/* Live Recent Activity */}
      <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-8">
        <div className="mb-8">
          <p className="text-cyan-400 uppercase tracking-[0.3em] text-sm">
            Live Activity Feed
          </p>

          <h2 className="text-3xl font-bold mt-3">
            Recent Intelligence Activity
          </h2>
        </div>

        <div className="space-y-5">
          {activities.length === 0 ? (
            <div className="border border-dashed border-white/10 rounded-2xl p-8 text-center">
              <p className="text-gray-400">No recent activity yet.</p>

              <p className="text-gray-500 text-sm mt-2">
                Explore ports to generate live activity.
              </p>
            </div>
          ) : (
            activities.map((activity, index) => (
              <div
                key={index}
                className="border border-white/10 rounded-2xl p-5 bg-white/[0.02]"
              >
                <p className="text-sm text-cyan-400">{activity.type}</p>

                <h3 className="text-xl font-semibold mt-2">{activity.title}</h3>

                <p className="text-gray-500 mt-2 text-sm">
                  {activity.timestamp}
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
