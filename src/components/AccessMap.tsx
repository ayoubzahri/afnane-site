"use client";

import { useEffect, useRef } from "react";
import { site } from "@/config/site";

/** Carte OpenStreetMap avec Leaflet : aucune clé d'API, aucun cookie. */
export function AccessMap({ title }: { title: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let map: import("leaflet").Map | undefined;
    let cancelled = false;
    import("leaflet").then((L) => {
      if (cancelled || !ref.current) return;
      const { lat, lng } = site.coordinates;
      map = L.map(ref.current, { scrollWheelZoom: false }).setView([lat, lng], 16);
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      }).addTo(map);
      const icon = L.divIcon({ className: "map-pin", html: "<span></span>", iconSize: [28, 28], iconAnchor: [14, 28] });
      L.marker([lat, lng], { icon, title: site.name, alt: site.name }).addTo(map);
    });
    return () => {
      cancelled = true;
      map?.remove();
    };
  }, []);

  return <div ref={ref} className="access-map" role="region" aria-label={title} />;
}
