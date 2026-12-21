"use client";

import "leaflet/dist/leaflet.css";
import { useEffect, useRef } from "react";
import type { MapPoint } from "@/domain/content";

/**
 * A small OpenStreetMap view centred on a city, with zoom buttons. Rendered with Leaflet
 * so the only text on the map is the credit OpenStreetMap's licence requires.
 */
export function CityMap({ point, label }: { point: MapPoint; label: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let map: import("leaflet").Map | undefined;
    let cancelled = false;

    import("leaflet").then((L) => {
      if (cancelled || !ref.current) return;
      map = L.map(ref.current, {
        center: [point.lat, point.lng],
        zoom: 10,
        // Zoom buttons and dragging on; scroll-wheel zoom off so scrolling the page never gets stuck on the map.
        zoomControl: false,
        scrollWheelZoom: false,
        attributionControl: false,
      });
      L.control.zoom({ position: "topright" }).addTo(map);
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19 }).addTo(map);
      // Use the site's theme colours so the pin matches light and dark mode.
      const css = getComputedStyle(document.documentElement);
      L.circleMarker([point.lat, point.lng], {
        radius: 7,
        color: css.getPropertyValue("--card").trim() || "white",
        weight: 2,
        fillColor: css.getPropertyValue("--accent").trim() || "green",
        fillOpacity: 1,
      }).addTo(map);
    });

    return () => {
      cancelled = true;
      map?.remove();
    };
  }, [point.lat, point.lng]);

  return (
    <div className="absolute inset-0 isolate">
      <div ref={ref} role="img" aria-label={`Map of ${label}`} className="size-full !bg-surface" />
      {/* Required by the OpenStreetMap licence: a short, always-visible credit. */}
      <a
        href="https://www.openstreetmap.org/copyright"
        target="_blank"
        rel="noopener noreferrer"
        className="absolute right-1 bottom-1 z-[1000] rounded bg-card/80 px-1 text-[10px] leading-4 text-muted hover:text-foreground"
      >
        © OpenStreetMap contributors
      </a>
    </div>
  );
}
