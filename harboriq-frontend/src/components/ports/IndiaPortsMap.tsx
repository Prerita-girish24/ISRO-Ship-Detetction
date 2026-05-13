"use client";

import { MapContainer, TileLayer, Marker, Popup, Tooltip } from "react-leaflet";

import L from "leaflet";

import { useRouter } from "next/navigation";

import { useState } from "react";

import { Maximize2, Minimize2 } from "lucide-react";

import { ports } from "../../data/portsData";

import "leaflet/dist/leaflet.css";

const markerIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",

  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",

  iconSize: [25, 41],

  iconAnchor: [12, 41],
});

export default function IndiaPortsMap() {
  const router = useRouter();

  const [fullscreen, setFullscreen] = useState(false);

  return (
    <div
      className={`relative overflow-hidden border border-cyan-500/20 transition-all duration-500 mx-auto ${
        fullscreen
          ? "h-[92vh] w-[95%] rounded-3xl"
          : "h-[85vh] w-full rounded-3xl"
      }`}
    >
      {/* Fullscreen Toggle */}
      <button
        onClick={() => setFullscreen(!fullscreen)}
        className="absolute top-4 right-4 z-[1000] bg-black/80 hover:bg-black text-white p-3 rounded-xl border border-white/10 transition"
      >
        {fullscreen ? <Minimize2 size={20} /> : <Maximize2 size={20} />}
      </button>

      <MapContainer
        center={[22.5937, 78.9629]}
        zoom={5}
        minZoom={3}
        maxZoom={12}
        scrollWheelZoom={true}
        className="h-full w-full"
        style={{
          background: "#0b1220",
        }}
      >
        {/* Stable English Map */}
        <TileLayer
          attribution="&copy; OpenStreetMap contributors & CARTO"
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
        />

        {/* Port Markers */}
        {ports.map((port) => (
          <Marker
            key={port.id}
            position={[port.lat, port.lng]}
            icon={markerIcon}
            eventHandlers={{
              click: () => {
                router.push(`/dashboard/ports/${port.id}`);
              },
            }}
          >
            {/* Hover Name */}
            <Tooltip direction="top" offset={[0, -20]} opacity={1}>
              <span className="font-medium">{port.name}</span>
            </Tooltip>

            {/* Popup */}
            <Popup>
              <div className="text-black">
                <h2 className="font-semibold">{port.name}</h2>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
