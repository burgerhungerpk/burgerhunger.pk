"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { stores, type Store, type StoreFilter } from "@/data/stores";

const FILTERS: { id: StoreFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "delivery", label: "Delivery" },
  { id: "pickup", label: "Pickup" },
];

export function StoreLocator() {
  const [query, setQuery] = useState("");
  const [city, setCity] = useState("All");
  const [service, setService] = useState<StoreFilter>("all");
  const [selectedId, setSelectedId] = useState(stores[0]?.id ?? "");

  const cities = useMemo(() => {
    const unique = Array.from(new Set(stores.map((s) => s.city)));
    return ["All", ...unique];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return stores.filter((store) => {
      const matchesCity = city === "All" || store.city === city;
      const matchesService =
        service === "all" || store.services.includes(service);
      const matchesQuery =
        !q ||
        store.name.toLowerCase().includes(q) ||
        store.address.toLowerCase().includes(q) ||
        store.city.toLowerCase().includes(q);
      return matchesCity && matchesService && matchesQuery;
    });
  }, [query, city, service]);

  const selected = filtered.find((s) => s.id === selectedId) ?? filtered[0];

  return (
    <div className="mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 lg:min-h-[calc(100vh-4.5rem)] lg:flex-row lg:gap-5">
      <aside className="flex w-full flex-col lg:w-[38%] lg:max-w-md">
        <div className="mb-4 flex items-center gap-3">
          <Link
            href="/"
            className="flex h-9 w-9 items-center justify-center text-foreground"
            aria-label="Back to home"
          >
            <BackIcon />
          </Link>
          <h1 className="font-display text-xl text-foreground sm:text-2xl">
            Find a Nearby Burger Hunger
          </h1>
        </div>

        <div className="mb-3 flex gap-2">
          <label className="relative min-w-0 flex-1">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted">
              <SearchIcon />
            </span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Nearest Store"
              className="h-11 w-full rounded-xl border border-border bg-surface py-2 pl-10 pr-3 text-sm text-foreground outline-none placeholder:text-muted focus:border-brand"
            />
          </label>
          <select
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="h-11 shrink-0 rounded-xl border border-border bg-surface px-3 text-sm text-foreground outline-none focus:border-brand"
            aria-label="Filter by city"
          >
            {cities.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div className="mb-4 flex flex-wrap gap-2">
          {FILTERS.map((filter) => {
            const active = service === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => setService(filter.id)}
                className={`rounded-full border px-4 py-1.5 font-display text-xs uppercase tracking-wide transition-colors ${
                  active
                    ? "border-brand text-brand"
                    : "border-foreground/70 text-foreground"
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        <div className="min-h-0 flex-1 space-y-3 overflow-y-auto pb-4 pr-1">
          {filtered.length === 0 ? (
            <p className="rounded-xl border border-border bg-surface px-4 py-6 text-sm text-muted">
              No stores match your search.
            </p>
          ) : (
            filtered.map((store) => (
              <StoreCard
                key={store.id}
                store={store}
                selected={selected?.id === store.id}
                onSelect={() => setSelectedId(store.id)}
              />
            ))
          )}
        </div>
      </aside>

      <div className="relative min-h-[320px] flex-1 overflow-hidden rounded-2xl border border-border bg-placeholder sm:min-h-[420px] lg:min-h-0">
        {selected?.embedUrl ? (
          <>
            <iframe
              title={`Map of ${selected.name}`}
              src={selected.embedUrl}
              className="absolute inset-0 h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            {selected.mapUrl ? (
              <a
                href={selected.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-3 right-3 z-10 rounded-lg bg-brand px-3 py-2 text-xs font-bold uppercase tracking-wide text-white shadow-lg"
              >
                Open in Google Maps
              </a>
            ) : null}
          </>
        ) : (
          <>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(226,0,17,0.12),transparent_45%),linear-gradient(135deg,#d6d0c4_0%,#c4b8a8_45%,#b7ae9f_100%)]" />
            <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(0,0,0,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.08)_1px,transparent_1px)] [background-size:48px_48px]" />
            <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 text-center">
              <MapPinIcon />
              <p className="mt-2 max-w-[14rem] rounded-lg bg-black/70 px-3 py-2 text-xs font-semibold text-white">
                {selected?.comingSoon
                  ? `${selected.name} · Coming soon`
                  : selected
                    ? `${selected.name} · ${selected.city}`
                    : "Select a store"}
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function StoreCard({
  store,
  selected,
  onSelect,
}: {
  store: Store;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`w-full rounded-xl border bg-surface px-4 py-3 text-left transition-colors ${
        selected ? "border-brand" : "border-border hover:border-foreground/40"
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <p
          className={`font-display text-base ${
            selected ? "text-brand" : "text-foreground"
          }`}
        >
          {store.name}
        </p>
        {store.comingSoon ? (
          <span className="shrink-0 rounded bg-accent px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-black">
            Coming soon
          </span>
        ) : null}
      </div>
      <p className="mt-1 text-sm text-foreground/90">
        {selected ? store.city : store.address}
      </p>
      <p className="mt-2 font-display text-sm text-brand">{store.hours}</p>
    </button>
  );
}

function BackIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M15 6 9 12l6 6"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="m16.5 16.5 4 4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MapPinIcon() {
  return (
    <svg
      width="36"
      height="36"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="mx-auto text-black"
      aria-hidden
    >
      <path d="M12 2c-3.9 0-7 3.1-7 7 0 5.3 7 13 7 13s7-7.7 7-13c0-3.9-3.1-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5z" />
    </svg>
  );
}
