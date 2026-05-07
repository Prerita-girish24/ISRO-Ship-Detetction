"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const detections = [
  {
    image: "/images/showcase/jnpt-peak.jpg",
    title: "JNPT Maritime Activity — January 2025",
    confidence: "0.81",
    ships: "13 Ships Detected",
  },

  {
    image: "/images/showcase/jnpt-analysis.jpg",
    title: "JNPT Detection Analysis — February 2025",
    confidence: "0.80",
    ships: "11 Ships Detected",
  },

  {
    image: "/images/showcase/jnpt-congestion.jpg",
    title: "JNPT Port Congestion Monitoring — March 2025",
    confidence: "0.83",
    ships: "13 Ships Detected",
  },
];

export default function DetectionShowcase() {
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
            Satellite Detection Intelligence
          </h2>

          <p className="text-gray-400 max-w-3xl mx-auto text-lg">
            Real-world satellite observations processed using YOLO11-OBB
            detection models for maritime monitoring and cargo intelligence.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

          {detections.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl hover:scale-[1.03] hover:border-cyan-400/40 transition duration-500 shadow-2xl"
            >

              <div className="relative h-[400px] overflow-hidden">

                <Image
  src={item.image}
  alt={item.title}
  fill
  sizes="(max-width: 768px) 100vw, 33vw"
  className="object-cover brightness-75 group-hover:scale-110 group-hover:brightness-100 transition duration-700"
/>

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

              </div>

              <div className="absolute bottom-0 left-0 p-6">

                <h3 className="text-2xl font-semibold mb-3">
                  {item.title}
                </h3>

                <div className="flex gap-4 flex-wrap">

                  <span className="px-4 py-2 rounded-full bg-cyan-500/20 border border-cyan-400/20 text-cyan-300 text-sm">
                    Confidence: {item.confidence}
                  </span>

                  <span className="px-4 py-2 rounded-full bg-purple-500/20 border border-purple-400/20 text-purple-300 text-sm">
                    {item.ships}
                  </span>

                </div>
              </div>

            </motion.div>
          ))}

        </div>
      </div>

    </section>
  );
}