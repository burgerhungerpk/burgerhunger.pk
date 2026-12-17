export type GeocodePlace = {
  label: string;
  lat: number;
  lng: number;
};

const USER_AGENT = "BurgerHungerAddressLookup/1.0 (address picker)";
const cache = new Map<string, GeocodePlace[] | GeocodePlace | null>();

type NominatimItem = {
  lat?: string;
  lon?: string;
  display_name?: string;
};

type PhotonFeature = {
  geometry?: { coordinates?: [number, number] };
  properties?: Record<string, string | undefined>;
};

function tidyDisplay(display: string) {
  const parts = display
    .split(",")
    .map((part) => part.trim())
    .filter(
      (part) =>
        part &&
        !/^pakistan$/i.test(part) &&
        !/^\d{4,6}$/.test(part),
    );
  return parts.slice(0, 4).join(", ");
}

function labelFromPhoton(properties: Record<string, string | undefined>) {
  const parts = [
    properties.name,
    properties.street,
    properties.district,
    properties.city || properties.county || properties.locality,
    properties.state,
  ].filter((part): part is string => Boolean(part));

  const unique = parts.filter(
    (part, index) =>
      parts.findIndex((item) => item.toLowerCase() === part.toLowerCase()) ===
      index,
  );
  return unique.slice(0, 4).join(", ");
}

async function fetchJson(url: string) {
  const response = await fetch(url, {
    headers: {
      Accept: "application/json",
      "Accept-Language": "en",
      "User-Agent": USER_AGENT,
    },
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error(`Lookup failed (${response.status})`);
  return response.json();
}

function placesFromNominatim(data: unknown): GeocodePlace[] {
  if (!Array.isArray(data)) return [];
  return data.flatMap((item: NominatimItem) => {
    const lat = Number(item.lat);
    const lng = Number(item.lon);
    const label = tidyDisplay(item.display_name ?? "");
    if (!Number.isFinite(lat) || !Number.isFinite(lng) || !label) return [];
    return [{ label, lat, lng }];
  });
}

function placesFromPhoton(data: unknown): GeocodePlace[] {
  const features = (data as { features?: PhotonFeature[] } | null)?.features;
  if (!Array.isArray(features)) return [];
  return features.flatMap((feature) => {
    const coordinates = feature.geometry?.coordinates;
    if (!coordinates) return [];
    const [lng, lat] = coordinates;
    const properties = feature.properties ?? {};
    if (properties.country && properties.country !== "Pakistan") return [];
    const label = labelFromPhoton(properties);
    if (
      lat == null ||
      lng == null ||
      !Number.isFinite(lat) ||
      !Number.isFinite(lng) ||
      !label
    ) {
      return [];
    }
    return [{ label, lat, lng }];
  });
}

export async function searchPlaces(query: string): Promise<GeocodePlace[]> {
  const key = `q:${query.toLowerCase()}`;
  const cached = cache.get(key);
  if (Array.isArray(cached)) return cached;

  try {
    const data = await fetchJson(
      `https://nominatim.openstreetmap.org/search?format=jsonv2&addressdetails=1&limit=5&countrycodes=pk&q=${encodeURIComponent(query)}`,
    );
    const places = placesFromNominatim(data).slice(0, 5);
    if (places.length) {
      cache.set(key, places);
      return places;
    }
  } catch {
    /* fall through to the backup geocoder */
  }

  const data = await fetchJson(
    `https://photon.komoot.io/api/?lang=en&limit=5&q=${encodeURIComponent(query)}`,
  );
  const places = placesFromPhoton(data).slice(0, 5);
  cache.set(key, places);
  return places;
}

export async function reversePlace(
  lat: number,
  lng: number,
): Promise<GeocodePlace | null> {
  const key = `r:${lat.toFixed(4)},${lng.toFixed(4)}`;
  if (cache.has(key)) return (cache.get(key) as GeocodePlace | null) ?? null;

  try {
    const data = (await fetchJson(
      `https://nominatim.openstreetmap.org/reverse?format=jsonv2&addressdetails=1&lat=${lat}&lon=${lng}`,
    )) as NominatimItem;
    const label = tidyDisplay(data.display_name ?? "");
    if (label) {
      const place = { label, lat, lng };
      cache.set(key, place);
      return place;
    }
  } catch {
    /* fall through to the backup geocoder */
  }

  try {
    const data = await fetchJson(
      `https://photon.komoot.io/reverse?lang=en&lat=${lat}&lon=${lng}`,
    );
    const place = placesFromPhoton(data)[0] ?? null;
    cache.set(key, place);
    return place;
  } catch {
    return null;
  }
}
