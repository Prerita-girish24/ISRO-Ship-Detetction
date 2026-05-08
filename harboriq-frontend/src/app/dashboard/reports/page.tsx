"use client";

import { reportsData } from "@/data/maritimeData";

export default function ReportsPage() {
  return (
    <div>
      {/* Header */}
      <div className="mb-10">
        <p className="text-cyan-400 uppercase tracking-[0.3em] text-sm mb-4">
          Intelligence Reports
        </p>

        <h1 className="text-5xl font-bold">Maritime Research Reports</h1>

        <p className="text-gray-400 mt-4 text-lg max-w-3xl">
          AI-generated intelligence summaries and maritime analytics derived
          from satellite observations and cargo throughput analysis.
        </p>
      </div>

      {/* Reports Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {reportsData.map((report, index) => (
          <div
            key={index}
            className="bg-white/[0.03] border border-white/10 rounded-3xl p-8 hover:border-cyan-400/30 transition"
          >
            <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
              <span className="px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-cyan-300 text-sm">
                {report.date}
              </span>

              <button className="px-4 py-2 rounded-xl border border-white/10 hover:border-cyan-400 transition text-sm">
                View Report
              </button>
            </div>

            <h2 className="text-3xl font-bold mb-4">{report.title}</h2>

            <p className="text-gray-400 leading-relaxed">{report.summary}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
