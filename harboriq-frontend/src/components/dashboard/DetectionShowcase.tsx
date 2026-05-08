"use client";

import Image from "next/image";

const detections = [
  {
    image: "/images/showcase/jnpt-peak.jpg",
    title: "JNPT Maritime Activity",
    confidence: "0.81",
    ships: "13 Ships Detected",
  },

  {
    image: "/images/showcase/jnpt-analysis.jpg",
    title: "Port Detection Analysis",
    confidence: "0.80",
    ships: "11 Ships Detected",
  },
];

export default function DetectionShowcase() {
  return (
    <section className="relative z-10 px-6 pb-32">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-end justify-between mb-12 flex-wrap gap-6">
          <div>
            <p className="text-cyan-400 text-sm tracking-[0.3em] uppercase mb-4">
              Detection Intelligence
            </p>

            <h2 className="text-4xl md:text-5xl font-bold">
              Satellite Monitoring
            </h2>
          </div>

          <p className="text-gray-400 max-w-lg leading-relaxed">
            AI-powered vessel detection using satellite imagery and geospatial
            analytics.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {detections.map((item, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03]"
            >
              <div className="relative h-[320px]">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover brightness-75 group-hover:scale-105 transition duration-700"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              </div>

              <div className="absolute bottom-0 left-0 p-6">
                <h3 className="text-2xl font-semibold mb-4">{item.title}</h3>

                <div className="flex gap-3 flex-wrap">
                  <span className="px-4 py-2 rounded-full bg-cyan-500/20 border border-cyan-400/20 text-cyan-300 text-sm">
                    Confidence: {item.confidence}
                  </span>

                  <span className="px-4 py-2 rounded-full bg-purple-500/20 border border-purple-400/20 text-purple-300 text-sm">
                    {item.ships}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
