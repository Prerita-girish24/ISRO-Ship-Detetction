import Hero from "@/components/hero/Hero";

import Navbar from "@/components/navbar/Navbar";

import ParticlesBackground from "@/components/ui/ParticlesBackground";

import OceanGlow from "@/components/ui/OceanGlow";

import Stats from "@/components/dashboard/Stats";

import DetectionShowcase from "@/components/dashboard/DetectionShowcase";

export default function Home() {
  return (
    <main className="bg-[#050816] text-white relative overflow-hidden">
      {/* Background Effects */}
      <ParticlesBackground />

      <OceanGlow />

      {/* Navigation */}
      <Navbar />

      {/* Hero */}
      <Hero />

      {/* Minimal Trust Indicators */}
      <Stats />

      {/* Detection Preview */}
      <DetectionShowcase />
    </main>
  );
}
