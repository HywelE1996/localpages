"use client";

import { useEffect, useState } from "react";

interface MapViewProps {
  lat: number;
  lng: number;
  businessName: string;
}

export default function MapView({ lat, lng, businessName }: MapViewProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="w-full h-64 bg-muted rounded-xl flex items-center justify-center">
        <span className="text-foreground/40">Loading map...</span>
      </div>
    );
  }

  return <MapContent lat={lat} lng={lng} businessName={businessName} />;
}

function MapContent({
  lat,
  lng,
  businessName,
}: MapViewProps) {
  const [mapReady, setMapReady] = useState(false);
  const mapId = `map-${lat}-${lng}`;

  useEffect(() => {
    // Dynamically import Leaflet CSS and JS
    const loadLeaflet = async () => {
      // Add CSS
      if (!document.querySelector('link[href*="leaflet"]')) {
        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
        document.head.appendChild(link);
      }

      // Import Leaflet
      const L = (await import("leaflet")).default;

      // Fix default marker icons
      delete (L.Icon.Default.prototype as unknown as Record<string, unknown>)._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconRetinaUrl:
          "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
        iconUrl:
          "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
        shadowUrl:
          "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
      });

      const container = document.getElementById(mapId);
      if (!container) return;

      // Check if map already initialized
      if ((container as HTMLElement & { _leaflet_id?: number })._leaflet_id) return;

      const map = L.map(mapId).setView([lat, lng], 15);

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      }).addTo(map);

      L.marker([lat, lng]).addTo(map).bindPopup(businessName).openPopup();

      setMapReady(true);

      // Force resize after render
      setTimeout(() => {
        map.invalidateSize();
      }, 100);
    };

    loadLeaflet();
  }, [lat, lng, businessName, mapId]);

  return (
    <div
      id={mapId}
      className="w-full h-64 rounded-xl z-0"
      style={{ minHeight: "256px" }}
    >
      {!mapReady && (
        <div className="w-full h-full bg-muted rounded-xl flex items-center justify-center">
          <span className="text-foreground/40">Loading map...</span>
        </div>
      )}
    </div>
  );
}
