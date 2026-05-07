"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

import { motion } from "framer-motion";

const data = [
  {
    month: "Jan",
    detections: 56,
    cargo: 7.92,
  },

  {
    month: "Feb",
    detections: 42,
    cargo: 7.56,
  },

  {
    month: "Mar",
    detections: 67,
    cargo: 8.27,
  },

  {
    month: "Apr",
    detections: 47,
    cargo: 8.44,
  },

  {
    month: "Oct",
    detections: 33,
    cargo: 8.5,
  },

  {
    month: "Nov",
    detections: 75,
    cargo: 8.34,
  },

  {
    month: "Dec",
    detections: 41,
    cargo: 8.96,
  },
];

export default function Analytics() {
  return (
    <section className="relative z-10 py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl font-bold mb-6">
            Maritime Activity Correlation
          </h2>

          <p className="text-gray-400 max-w-3xl mx-auto text-lg">
            Correlation analysis comparing Sentinel-2 ship detections with
            official JNPA cargo throughput reports extracted from Ministry of
            Shipping publications.
          </p>
        </motion.div>

        <div className="mt-10 bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">
          <h3 className="text-2xl font-semibold mb-4 text-cyan-400">
            Analytical Insight
          </h3>

          <p className="text-gray-300 leading-relaxed text-lg">
            The observed Pearson correlation coefficient between satellite-based
            ship detections and official cargo throughput was weak (r = -0.135).
            This is expected because Sentinel-2 imagery captures periodic
            snapshots every few days, whereas cargo throughput represents
            continuous monthly maritime activity across the entire port
            ecosystem.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl"
        >
          <div className="h-[500px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />

                <XAxis dataKey="month" stroke="#94a3b8" />

                <YAxis stroke="#94a3b8" />

                <Tooltip />

                <Line
                  type="monotone"
                  dataKey="detections"
                  stroke="#00D1FF"
                  strokeWidth={3}
                />

                <Line
                  type="monotone"
                  dataKey="cargo"
                  stroke="#7C3AED"
                  strokeWidth={3}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
