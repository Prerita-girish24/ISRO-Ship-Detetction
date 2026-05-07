"use client";

import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

export default function Hero() {
  const router = useRouter();

  const handleExplorePorts = () => {
    const section = document.getElementById("ports");

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="min-h-screen flex flex-col items-center justify-center text-center px-6 relative z-10">
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-7xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent"
      >
        HarborIQ
      </motion.h1>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="text-xl md:text-3xl text-gray-300 font-light mb-6"
      >
        <TypeAnimation
          sequence={[
            "Satellite-Based Maritime Intelligence",
            2000,
            "AI-Powered Port Analytics",
            2000,
            "Deep Learning + Geospatial Intelligence",
            2000,
          ]}
          speed={50}
          repeat={Infinity}
        />
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="text-gray-400 max-w-3xl text-lg leading-relaxed"
      >
        HarborIQ combines satellite imagery, deep learning, and geospatial
        analytics to transform maritime monitoring into an intelligent,
        interactive, and data-driven experience.
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="flex gap-6 mt-10 flex-wrap justify-center"
      >
        <button
          onClick={() => router.push("/login")}
          className="px-8 py-4 rounded-2xl bg-cyan-500 hover:bg-cyan-400 transition text-black font-semibold shadow-lg shadow-cyan-500/30"
        >
          Launch Dashboard
        </button>

        <button
          onClick={handleExplorePorts}
          className="px-8 py-4 rounded-2xl border border-white/20 hover:border-cyan-400 transition"
        >
          Explore Ports
        </button>
      </motion.div>
    </section>
  );
}
