"use client";

import CountUp from "react-countup";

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
    title: "Cargo Throughput",
    value: 8.96,
    suffix: " MMT",
  },
  {
    title: "Detection Accuracy",
    value: 81,
    suffix: "%",
  },
];

export default function Stats() {
  return (
    <section className="relative z-10 px-6 pb-24">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white/[0.03] border border-white/10 rounded-2xl p-6 backdrop-blur-xl"
            >
              <p className="text-gray-400 text-sm mb-3">{stat.title}</p>

              <div className="text-3xl font-bold text-white">
                <CountUp
                  end={stat.value}
                  duration={2.5}
                  decimals={stat.value % 1 !== 0 ? 2 : 0}
                />

                <span className="text-cyan-400">{stat.suffix}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
