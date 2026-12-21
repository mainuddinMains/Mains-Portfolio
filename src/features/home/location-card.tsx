"use client";

import { useEffect, useRef, useState } from "react";
import type { MapPoint } from "@/domain/content";

/**
 * City-level map card. The real map (OpenStreetMap) loads only once the card
 * scrolls into view, so it never slows the first paint.
 */
export function LocationCard({ location, point }: { location: string; point?: MapPoint }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!point || !ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [point]);

  const d = 0.08;
  const src = point
    ? `https://www.openstreetmap.org/export/embed.html?bbox=${point.lng - d * 1.6}%2C${point.lat - d}%2C${point.lng + d * 1.6}%2C${point.lat + d}&layer=mapnik&marker=${point.lat}%2C${point.lng}`
    : undefined;

  return (
    <div ref={ref} className="overflow-hidden rounded-2xl border border-border bg-card">
      <div className="relative aspect-[280/110] bg-surface">
        {src && visible ? (
          <iframe
            src={src}
            title={`Map of ${location}`}
            loading="lazy"
            className="absolute inset-0 h-full w-full border-0"
          />
        ) : (
          <svg viewBox="0 0 280 110" className="absolute inset-0 h-full w-full" aria-hidden="true">
            <g stroke="var(--border)" strokeWidth="1.5">
              {[18, 44, 70, 96].map((y) => (
                <line key={y} x1="0" y1={y} x2="280" y2={y + 6} />
              ))}
              {[40, 92, 150, 204, 252].map((x) => (
                <line key={x} x1={x} y1="0" x2={x - 8} y2="110" />
              ))}
            </g>
            <circle
              className="map-pulse"
              cx="140"
              cy="52"
              r="16"
              fill="var(--accent)"
              opacity=".25"
            />
            <path
              d="M140 64 C140 64 128 50 128 42 a12 12 0 0 1 24 0 c0 8 -12 22 -12 22z"
              fill="var(--accent)"
            />
            <circle cx="140" cy="42" r="4.5" fill="var(--card)" />
          </svg>
        )}
      </div>
      <p className="flex items-center gap-2 px-3 py-2.5 text-[13px] text-body">
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z" />
          <circle cx="12" cy="9" r="2.5" />
        </svg>
        <span>
          <span className="font-semibold text-foreground">Based in</span> {location}
        </span>
      </p>
    </div>
  );
}
