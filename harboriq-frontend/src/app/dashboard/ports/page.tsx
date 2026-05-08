import IndiaPortsMap from "@/components/ports/IndiaPortsMap";

export default function PortsPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-cyan-400 uppercase tracking-[0.3em] text-sm mb-4">
          Maritime Geospatial Intelligence
        </p>

        <h1 className="text-5xl font-bold">Explore Indian Ports</h1>

        <p className="text-gray-400 mt-4 text-lg max-w-3xl">
          Monitor maritime infrastructure, port activity, vessel intelligence,
          and satellite-based insights across India.
        </p>
      </div>

      <IndiaPortsMap />
    </div>
  );
}
