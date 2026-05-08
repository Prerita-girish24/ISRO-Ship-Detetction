"use client";

import Image from "next/image";

import { detectionsData } from "@/data/maritimeData";

export default function DetectionsPage() {
  return (
    <div>
      {/* Header */}
      <div className="mb-10">
        <p className="text-cyan-400 uppercase tracking-[0.3em] text-sm mb-4">
          Satellite Intelligence
        </p>

        <h1 className="text-5xl font-bold">Vessel Detection System</h1>

        <p className="text-gray-400 mt-4 text-lg max-w-3xl">
          AI-powered maritime monitoring using satellite imagery and object
          detection intelligence.
        </p>
      </div>

      {/* Detection Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {detectionsData.map((item, index) => (
          <div
            key={index}
            className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03]"
          >
            {/* Image */}
            <div className="relative h-[360px] overflow-hidden">
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover brightness-75 group-hover:scale-105 transition duration-700"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
            </div>

            {/* Content */}
            <div className="absolute bottom-0 left-0 p-6 w-full">
              <div className="flex items-center justify-between mb-4 flex-wrap gap-4">
                <span className="px-4 py-2 rounded-full bg-cyan-500/20 border border-cyan-400/20 text-cyan-300 text-sm">
                  Confidence: {item.confidence}
                </span>

                <span className="text-sm text-gray-300">{item.date}</span>
              </div>

              <h2 className="text-3xl font-bold mb-3">{item.title}</h2>

              <p className="text-gray-300">
                {item.vessels} vessels detected through AI-powered satellite
                analysis.
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
