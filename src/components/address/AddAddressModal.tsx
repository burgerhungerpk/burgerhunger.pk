"use client";

import { useEffect, useId, useRef, useState } from "react";
import {
  DEFAULT_MAP_CENTER,
  findDeliveringStore,
} from "@/data/delivery";
import type { GeocodePlace } from "@/lib/geocode";
import { AddressMap, type MapHandle } from "./AddressMap";
import type { AddressLabel, SavedAddress } from "./storage";

const LABELS: AddressLabel[] = ["Home", "Office", "Other"];

const fieldClassName =
  "h-12 w-full rounded-xl border border-[#d5d5d5] bg-white px-3.5 text-sm text-black outline-none placeholder:text-[#9a9a9a] focus:border-brand dark:border-border dark:bg-background dark:text-foreground";

type AddAddressModalProps = {
  initial?: SavedAddress | null;
  onClose: () => void;
  onSave: (address: SavedAddress) => void;
};

export function AddAddressModal({
  initial,
  onClose,
  onSave,
}: AddAddressModalProps) {
  const titleId = useId();
  const mapRef = useRef<MapHandle | null>(null);
  const skipSearchRef = useRef(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<GeocodePlace[]>([]);
  const [resultsOpen, setResultsOpen] = useState(false);
  const [searching, setSearching] = useState(false);
  const [point, setPoint] = useState(
    initial
      ? { lat: initial.lat, lng: initial.lng }
      : DEFAULT_MAP_CENTER,
  );
  const [line, setLine] = useState(initial?.line ?? "");
  const [locating, setLocating] = useState(false);
  const [house, setHouse] = useState(initial?.house ?? "");
  const [block, setBlock] = useState(initial?.block ?? "");
  const [landmark, setLandmark] = useState(initial?.landmark ?? "");
  const [label, setLabel] = useState<AddressLabel>(initial?.label ?? "Home");

  const store = findDeliveringStore(point.lat, point.lng);
  const canSave = Boolean(
    store &&
      line &&
      !locating &&
      house.trim() &&
      block.trim() &&
      landmark.trim(),
  );

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (resultsOpen) {
        setResultsOpen(false);
        return;
      }
      onClose();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose, resultsOpen]);

  useEffect(() => {
    const trimmed = query.trim();
    if (skipSearchRef.current) {
      skipSearchRef.current = false;
      return;
    }
    if (trimmed.length < 2) {
      setResults([]);
      setResultsOpen(false);
      setSearching(false);
      return;
    }

    const controller = new AbortController();
    const timeout = window.setTimeout(async () => {
      setSearching(true);
      try {
        const response = await fetch(
          `/api/geocode?q=${encodeURIComponent(trimmed)}`,
          { signal: controller.signal },
        );
        const data = (await response.json()) as { results?: GeocodePlace[] };
        if (controller.signal.aborted) return;
        setResults(data.results ?? []);
        setResultsOpen(true);
      } catch {
        if (!controller.signal.aborted) setResults([]);
      } finally {
        if (!controller.signal.aborted) setSearching(false);
      }
    }, 350);

    return () => {
      controller.abort();
      window.clearTimeout(timeout);
    };
  }, [query]);

  useEffect(() => {
    const controller = new AbortController();
    const timeout = window.setTimeout(async () => {
      setLocating(true);
      try {
        const response = await fetch(
          `/api/geocode?lat=${point.lat}&lng=${point.lng}`,
          { signal: controller.signal },
        );
        const data = (await response.json()) as { place?: GeocodePlace | null };
        if (controller.signal.aborted) return;
        if (data.place?.label) setLine(data.place.label);
      } catch {
        /* keep the last resolved line */
      } finally {
        if (!controller.signal.aborted) setLocating(false);
      }
    }, 450);

    return () => {
      controller.abort();
      window.clearTimeout(timeout);
    };
  }, [point.lat, point.lng]);

  const choosePlace = (place: GeocodePlace) => {
    skipSearchRef.current = true;
    setQuery("");
    setResultsOpen(false);
    setResults([]);
    setLine(place.label);
    setPoint({ lat: place.lat, lng: place.lng });
    mapRef.current?.flyTo(place.lat, place.lng, 17);
  };

  const useMyLocation = () => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition((position) => {
      const next = {
        lat: position.coords.latitude,
        lng: position.coords.longitude,
      };
      setPoint(next);
      mapRef.current?.flyTo(next.lat, next.lng, 16);
    });
  };

  const submit = () => {
    if (!canSave || !store) return;
    onSave({
      id: initial?.id ?? crypto.randomUUID(),
      label,
      line,
      house: house.trim(),
      block: block.trim(),
      landmark: landmark.trim(),
      lat: point.lat,
      lng: point.lng,
      storeId: store.id,
      storeName: `${store.name} · ${store.city}`,
    });
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center bg-black/60 p-3 sm:items-center sm:p-6">
      <button
        type="button"
        className="absolute inset-0 cursor-default"
        aria-label="Close add address"
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative flex max-h-[min(92vh,760px)] w-full max-w-[26.5rem] flex-col overflow-hidden rounded-[1.7rem] bg-white text-black shadow-[0_24px_70px_rgba(0,0,0,0.35)] dark:bg-[#161616] dark:text-foreground"
      >
        <div className="flex items-center justify-between px-4 pb-2 pt-4">
          <div className="flex items-center gap-2.5">
            <span
              className="h-7 w-1.5 shrink-0 rounded-sm bg-gradient-to-b from-accent via-[#ff8a00] to-brand"
              aria-hidden
            />
            <h2 id={titleId} className="font-display text-xl">
              {initial ? "Edit Address" : "Add Address"}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand text-white"
            aria-label="Close"
          >
            <CloseIcon />
          </button>
        </div>

        <form
          className="flex min-h-0 flex-1 flex-col"
          onSubmit={(event) => {
            event.preventDefault();
            submit();
          }}
        >
          <div className="min-h-0 flex-1 overflow-y-auto px-4 pb-3">
            <div className="relative h-[13.5rem] overflow-hidden rounded-xl sm:h-[15.5rem]">
              <AddressMap
                initialCenter={
                  initial
                    ? { lat: initial.lat, lng: initial.lng }
                    : DEFAULT_MAP_CENTER
                }
                onMove={(lat, lng) => setPoint({ lat, lng })}
                onReady={(handle) => {
                  mapRef.current = handle;
                }}
              />

              <div className="absolute left-2 right-2 top-2 z-[500]">
                <label className="relative block">
                  <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#8d8d8d]">
                    <SearchIcon />
                  </span>
                  <input
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    onFocus={() => {
                      if (results.length) setResultsOpen(true);
                    }}
                    onKeyDown={(event) => {
                      if (event.key === "Enter") {
                        event.preventDefault();
                        if (results[0]) choosePlace(results[0]);
                      }
                    }}
                    placeholder="Enter your address"
                    autoComplete="off"
                    className="h-11 w-full rounded-lg border border-black/5 bg-white pl-10 pr-3 text-sm text-black shadow-md outline-none placeholder:text-[#9a9a9a]"
                  />
                </label>
                {resultsOpen ? (
                  <ul className="mt-1 max-h-40 overflow-y-auto rounded-lg bg-white py-1 text-black shadow-lg">
                    {searching && results.length === 0 ? (
                      <li className="px-3 py-2 text-sm text-[#777]">
                        Searching…
                      </li>
                    ) : null}
                    {!searching && results.length === 0 ? (
                      <li className="px-3 py-2 text-sm text-[#777]">
                        No matching address
                      </li>
                    ) : null}
                    {results.map((place) => (
                      <li key={`${place.lat}-${place.lng}-${place.label}`}>
                        <button
                          type="button"
                          onClick={() => choosePlace(place)}
                          className="w-full px-3 py-2 text-left text-sm hover:bg-[#f4f4f4]"
                        >
                          {place.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>

              <div className="pointer-events-none absolute left-1/2 top-1/2 z-[400] flex -translate-x-1/2 -translate-y-full flex-col items-center">
                <span
                  className={`mb-1 rounded-full px-2.5 py-1 text-[11px] font-bold text-white shadow ${
                    store ? "bg-black" : "bg-brand"
                  }`}
                >
                  {store ? store.name : "No Store Found"}
                </span>
                <CenterPin />
              </div>

              <div className="absolute right-2 top-1/2 z-[500] flex -translate-y-1/2 flex-col overflow-hidden rounded-lg bg-white text-black shadow-md">
                <button
                  type="button"
                  onClick={useMyLocation}
                  className="flex h-9 w-9 items-center justify-center border-b border-[#eee] text-brand"
                  aria-label="Use my location"
                >
                  <LocateIcon />
                </button>
                <button
                  type="button"
                  onClick={() => mapRef.current?.zoomIn()}
                  className="flex h-9 w-9 items-center justify-center border-b border-[#eee] text-lg leading-none"
                  aria-label="Zoom in"
                >
                  +
                </button>
                <button
                  type="button"
                  onClick={() => mapRef.current?.zoomOut()}
                  className="flex h-9 w-9 items-center justify-center text-lg leading-none"
                  aria-label="Zoom out"
                >
                  −
                </button>
              </div>
            </div>

            <div className="mt-3 flex gap-2.5 rounded-xl border-2 border-brand px-3 py-3">
              <span className="mt-0.5 shrink-0 text-brand">
                <CardPinIcon />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold leading-snug">
                  {line || (locating ? "Locating address…" : "Move the pin to your street")}
                </p>
                <p className="mt-1 text-sm font-bold text-brand">
                  {store ? `${store.name} · ${store.city}` : "No Store Found"}
                </p>
              </div>
            </div>

            <div className="mt-3 space-y-3">
              <input
                value={house}
                onChange={(event) => setHouse(event.target.value)}
                placeholder="House / Flat / Apartment / Office Number *"
                aria-label="House, flat, apartment, or office number"
                className={fieldClassName}
              />
              <input
                value={block}
                onChange={(event) => setBlock(event.target.value)}
                placeholder="Block / Sector / Street / Building / Floor Number *"
                aria-label="Block, sector, street, building, or floor number"
                className={fieldClassName}
              />
              <input
                value={landmark}
                onChange={(event) => setLandmark(event.target.value)}
                placeholder="Enter Main Area / Town / Nearest Landmark *"
                aria-label="Main area, town, or nearest landmark"
                className={fieldClassName}
              />
            </div>

            <div
              role="radiogroup"
              aria-label="Save address as"
              className="mt-4 flex items-center justify-between px-1 sm:px-3"
            >
              {LABELS.map((option) => {
                const selected = label === option;
                return (
                  <button
                    key={option}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setLabel(option)}
                    className="inline-flex items-center gap-2 text-sm font-semibold"
                  >
                    <span
                      className={`flex h-[1.15rem] w-[1.15rem] items-center justify-center rounded-full border-2 ${
                        selected
                          ? "border-brand bg-brand"
                          : "border-[#bdbdbd] bg-white dark:bg-transparent"
                      }`}
                    >
                      {selected ? (
                        <span className="h-1.5 w-1.5 rounded-full bg-white" />
                      ) : null}
                    </span>
                    {option}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="px-4 pb-4 pt-1">
            <button
              type="submit"
              disabled={!canSave}
              className="flex h-12 w-full items-center justify-center rounded-xl bg-brand font-display text-lg tracking-[0.12em] text-white disabled:bg-[#ffb3c4]"
            >
              <span className="-translate-y-[0.06em]">Save Address</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function CloseIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M6 6l12 12M18 6 6 18"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="m16 16 4 4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function LocateIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="7" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CenterPin() {
  return (
    <svg width="32" height="42" viewBox="0 0 32 42" aria-hidden>
      <path
        d="M16 41s12-13.2 12-22.2C28 9.4 22.6 3 16 3S4 9.4 4 18.8C4 27.8 16 41 16 41Z"
        fill="#111"
      />
      <circle cx="16" cy="18" r="4.2" fill="#fff" />
    </svg>
  );
}

function CardPinIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 22s7-7.1 7-12.2A7 7 0 1 0 5 9.8C5 14.9 12 22 12 22Zm0-9.2a2.8 2.8 0 1 1 0-5.6 2.8 2.8 0 0 1 0 5.6Z" />
    </svg>
  );
}
