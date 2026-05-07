import Hero from "@/components/hero/Hero";
import Navbar from "@/components/navbar/Navbar";
import ParticlesBackground from "@/components/ui/ParticlesBackground";
import OceanGlow from "@/components/ui/OceanGlow";
import Stats from "@/components/dashboard/Stats";
import Workflow from "@/components/dashboard/Workflow";
import DetectionShowcase from "@/components/dashboard/DetectionShowcase";
import Analytics from "@/components/dashboard/Analytics";

export default function Home() {
  return (
    <main className="bg-[#050816] text-white relative overflow-hidden">

      <ParticlesBackground />

      <OceanGlow />

      <Navbar />

      <Hero />

      <Stats />

      <Workflow />

      <DetectionShowcase />

      <Analytics />

    </main>
  );
}