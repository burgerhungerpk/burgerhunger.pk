import { stores, type Store } from "./stores";

export type DeliveryStore = Store & {
  lat: number;
  lng: number;
  deliveryRadiusKm: number;
};

/** Booni town, the open Burger Hunger kitchen. */
export const DEFAULT_MAP_CENTER = { lat: 36.2715, lng: 72.25 };

function toRadians(degrees: number) {
  return (degrees * Math.PI) / 180;
}

export function distanceKm(
  fromLat: number,
  fromLng: number,
  toLat: number,
  toLng: number,
) {
  const earthKm = 6371;
  const dLat = toRadians(toLat - fromLat);
  const dLng = toRadians(toLng - fromLng);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRadians(fromLat)) *
      Math.cos(toRadians(toLat)) *
      Math.sin(dLng / 2) ** 2;
  return 2 * earthKm * Math.asin(Math.sqrt(a));
}

export function findDeliveringStore(
  lat: number,
  lng: number,
): DeliveryStore | null {
  let nearest: { store: DeliveryStore; distance: number } | null = null;

  for (const store of stores) {
    if (store.comingSoon || !store.services.includes("delivery")) continue;
    if (
      store.lat == null ||
      store.lng == null ||
      store.deliveryRadiusKm == null
    ) {
      continue;
    }

    const distance = distanceKm(lat, lng, store.lat, store.lng);
    if (distance > store.deliveryRadiusKm) continue;
    if (!nearest || distance < nearest.distance) {
      nearest = { store: store as DeliveryStore, distance };
    }
  }

  return nearest?.store ?? null;
}
