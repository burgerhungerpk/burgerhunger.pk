"use client";

import { useEffect, useRef } from "react";
import type { Map as LeafletMap } from "leaflet";
import "leaflet/dist/leaflet.css";

export type MapHandle = {
  flyTo: (lat: number, lng: number, zoom?: number) => void;
  zoomIn: () => void;
  zoomOut: () => void;
};

type AddressMapProps = {
  initialCenter: { lat: number; lng: number };
  initialZoom?: number;
  onMove: (lat: number, lng: number) => void;
  onReady: (handle: MapHandle) => void;
};

export function AddressMap({
  initialCenter,
  initialZoom = 16,
  onMove,
  onReady,
}: AddressMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const onMoveRef = useRef(onMove);
  const onReadyRef = useRef(onReady);
  const centerRef = useRef(initialCenter);
  const zoomRef = useRef(initialZoom);

  useEffect(() => {
    onMoveRef.current = onMove;
  }, [onMove]);

  useEffect(() => {
    onReadyRef.current = onReady;
  }, [onReady]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let map: LeafletMap | null = null;
    let cancelled = false;

    (async () => {
      const imported = await import("leaflet");
      const fallback = (imported as unknown as { default?: typeof imported })
        .default;
      const api =
        typeof imported.map === "function"
          ? imported
          : fallback && typeof fallback.map === "function"
            ? fallback
            : imported;
      if (cancelled || !containerRef.current) return;

      map = api.map(containerRef.current, {
        zoomControl: false,
        attributionControl: true,
        center: [centerRef.current.lat, centerRef.current.lng],
        zoom: zoomRef.current,
      });

      api
        .tileLayer(
          "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png",
          {
            attribution: "&copy; OpenStreetMap &copy; CARTO",
            maxZoom: 19,
            subdomains: "abcd",
          },
        )
        .addTo(map);

      const emit = () => {
        if (!map) return;
        const center = map.getCenter();
        onMoveRef.current(center.lat, center.lng);
      };

      map.on("moveend", emit);
      window.setTimeout(() => map?.invalidateSize(), 80);
      emit();

      onReadyRef.current({
        flyTo: (lat, lng, zoom) => {
          map?.flyTo([lat, lng], zoom ?? map.getZoom(), { duration: 0.7 });
        },
        zoomIn: () => map?.zoomIn(),
        zoomOut: () => map?.zoomOut(),
      });
    })();

    return () => {
      cancelled = true;
      map?.remove();
    };
  }, []);

  return <div ref={containerRef} className="address-map h-full w-full" />;
}
