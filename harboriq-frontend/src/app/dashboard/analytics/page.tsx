"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  BarChart,
  Bar,
} from "recharts";

import { analyticsData } from "@/data/maritimeData";

import CSVUploader from "@/components/data/CSVUploader";

export default function AnalyticsPage() {
  return (
    <div>
      {/* Header */}
      <div className="mb-10">
        <p className="text-cyan-400 uppercase tracking-[0.3em] text-sm mb-4">
          Analytics Overview
        </p>

        <h1 className="text-5xl font-bold">Maritime Intelligence Analytics</h1>

        <p className="text-gray-400 mt-4 text-lg max-w-3xl">
          AI-powered vessel detection insights and cargo throughput analytics
          using satellite imagery and geospatial intelligence.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-6">
          <p className="text-gray-400">Total Detections</p>

          <h2 className="text-5xl font-bold mt-4">70+</h2>
        </div>

        <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-6">
          <p className="text-gray-400">Peak Throughput</p>

          <h2 className="text-5xl font-bold mt-4">10.2</h2>

          <p className="text-gray-500 mt-2">MMT</p>
        </div>

        <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-6">
          <p className="text-gray-400">Detection Accuracy</p>

          <h2 className="text-5xl font-bold mt-4">81%</h2>
        </div>
      </div>

      {/* Charts */}
      {/* CSV Upload */}
      <div className="mt-10">
        <CSVUploader />
      </div>
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Line Chart */}
        <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-6">
          <h3 className="text-2xl font-semibold mb-8">
            Monthly Vessel Detections
          </h3>

          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={analyticsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />

                <XAxis dataKey="month" />

                <YAxis />

                <Tooltip />

                <Line
                  type="monotone"
                  dataKey="detections"
                  stroke="#22d3ee"
                  strokeWidth={3}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bar Chart */}
        <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-6">
          <h3 className="text-2xl font-semibold mb-8">Cargo Throughput</h3>

          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analyticsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />

                <XAxis dataKey="month" />

                <YAxis />

                <Tooltip />

                <Bar
                  dataKey="throughput"
                  fill="#a855f7"
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
