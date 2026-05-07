"use client";

import { motion } from "framer-motion";
import {
  FaSatellite,
  FaShip,
  FaDatabase,
  FaChartLine,
} from "react-icons/fa";

const workflowSteps = [
  {
    icon: <FaSatellite />,
    title: "Satellite Acquisition",
    description:
      "Cloud-free Sentinel-2 imagery collected across Indian maritime regions.",
  },

  {
    icon: <FaShip />,
    title: "YOLO11 Ship Detection",
    description:
      "Oriented bounding box detection identifies docked vessels accurately.",
  },

  {
    icon: <FaDatabase />,
    title: "Government Data Correlation",
    description:
      "Cargo throughput reports parsed and correlated with satellite detections.",
  },

  {
    icon: <FaChartLine />,
    title: "AI Maritime Intelligence",
    description:
      "Interactive analytics, trends, and insights generated for monitoring.",
  },
];

export default function Workflow() {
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
            HarborIQ Intelligence Pipeline
          </h2>

          <p className="text-gray-400 max-w-3xl mx-auto text-lg">
            A complete AI-powered maritime intelligence workflow combining
            satellite imagery, deep learning, geospatial analytics, and
            government maritime datasets.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          {workflowSteps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 hover:border-cyan-400/40 transition duration-300"
            >
              <div className="text-5xl text-cyan-400 mb-6">
                {step.icon}
              </div>

              <h3 className="text-2xl font-semibold mb-4">
                {step.title}
              </h3>

              <p className="text-gray-400 leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}

        </div>
      </div>

    </section>
  );
}