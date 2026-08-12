import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const ADAMA_BUREAU_COORDS: [number, number] = [8.54, 39.27];

/**
 * Interactive office-location map for the Contact page, built on
 * Leaflet + OpenStreetMap tiles (free, no API key required). Uses a
 * custom divIcon rather than Leaflet's default marker images, which
 * avoids the well-known bundler asset-path issue with Leaflet's
 * default marker PNGs.
 */
export function OfficeMap() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: ADAMA_BUREAU_COORDS,
      zoom: 15,
      scrollWheelZoom: false,
    });
    mapRef.current = map;

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 18,
    }).addTo(map);

    const icon = L.divIcon({
      className: "",
      html: `<div style="width:32px;height:32px;border-radius:9999px 9999px 9999px 0;background:var(--color-primary);transform:rotate(45deg);display:flex;align-items:center;justify-content:center;box-shadow:0 2px 6px rgba(0,0,0,0.35);">
               <div style="transform:rotate(-45deg);width:10px;height:10px;border-radius:9999px;background:white;"></div>
             </div>`,
      iconSize: [32, 32],
      iconAnchor: [16, 32],
    });

    L.marker(ADAMA_BUREAU_COORDS, { icon })
      .addTo(map)
      .bindPopup("<strong>WCHUO — Adama City Bureau Office</strong><br/>Adama, Ethiopia");

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label="Map showing the WCHUO Adama City Bureau Office location"
      className="h-80 w-full rounded-xl border"
    />
  );
}
