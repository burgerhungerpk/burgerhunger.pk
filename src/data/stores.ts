export type StoreFilter = "all" | "delivery" | "pickup";

export type Store = {
  id: string;
  name: string;
  city: string;
  address: string;
  hours: string;
  services: StoreFilter[];
  comingSoon?: boolean;
  /** Google Maps share / place link */
  mapUrl?: string;
  /** Embeddable Google Maps URL for iframe */
  embedUrl?: string;
  /** Delivery pin. Only open stores with a radius can fulfill an address. */
  lat?: number;
  lng?: number;
  deliveryRadiusKm?: number;
};

/** Currently open kitchen that fulfills website orders. */
export function getOrderStore() {
  return stores.find((store) => !store.comingSoon) ?? stores[0] ?? null;
}

export function formatStoreLabel(store: Store) {
  return `${store.name} — ${store.city}`;
}

export const stores: Store[] = [
  {
    id: "s1",
    name: "Burger Hunger",
    city: "Upper Chitral",
    address:
      "Sher Akbar (American) Commercial Plaza, 1st Floor Shop Nos. 35, 36, 37 & 38, Booni Upper Chitral",
    hours: "11:00 AM - 1:00 AM",
    services: ["all", "delivery", "pickup"],
    mapUrl: "https://share.google/JpDl1wjd9a8Xfr5Jd",
    embedUrl:
      "https://www.google.com/maps?q=Burger+Hunger+First+Floor+American+Market+Booni+Upper+Chitral&hl=en&z=16&output=embed",
    lat: 36.2715,
    lng: 72.25,
    deliveryRadiusKm: 15,
  },
  {
    id: "s2",
    name: "Gilgit City",
    city: "Gilgit",
    address: "Gilgit City",
    hours: "Coming soon",
    services: ["all"],
    comingSoon: true,
  },
];
