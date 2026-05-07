"use client";

import CountUp from "react-countup";
import { motion } from "framer-motion";

const stats = [
  {
    title: "Satellite Observations",
    value: 34,
    suffix: "+",
  },
  {
    title: "Ships Detected",
    value: 420,
    suffix: "+",
  },
  {
    title: "Monthly Reports Parsed",
    value: 12,
    suffix: "",
  },
  {
    title: "Cargo Throughput",
    value: 8.96,
    suffix: " MMT",
  },
];

export default function Stats() {
  return (
    <section className="relative z-10 py-24 px-6">

      <div className="max-w-7xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl font-bold text-center mb-16"
        >
          Maritime Intelligence Metrics
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 hover:border-cyan-400/40 transition duration-300 shadow-2xl"
            >
              <h3 className="text-gray-400 text-lg mb-4">
                {stat.title}
              </h3>

              <div className="text-5xl font-bold text-cyan-400">
                <CountUp
                  end={stat.value}
                  duration={3}
                  decimals={stat.value % 1 !== 0 ? 2 : 0}
                />
                {stat.suffix}
              </div>
            </motion.div>
          ))}

        </div>
      </div>

    </section>
  );
}