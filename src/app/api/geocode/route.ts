import { reversePlace, searchPlaces } from "@/lib/geocode";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q")?.trim() ?? "";
  const latRaw = searchParams.get("lat");
  const lngRaw = searchParams.get("lng");

  try {
    if (query) {
      if (query.length < 2 || query.length > 120) {
        return Response.json({ results: [] });
      }
      const results = await searchPlaces(query);
      return Response.json({ results });
    }

    if (latRaw != null && lngRaw != null) {
      const lat = Number(latRaw);
      const lng = Number(lngRaw);
      if (
        !Number.isFinite(lat) ||
        !Number.isFinite(lng) ||
        Math.abs(lat) > 90 ||
        Math.abs(lng) > 180
      ) {
        return Response.json({ place: null }, { status: 400 });
      }
      const place = await reversePlace(lat, lng);
      return Response.json({ place });
    }

    return Response.json({ error: "Missing query" }, { status: 400 });
  } catch {
    return Response.json({ error: "Address lookup failed" }, { status: 502 });
  }
}
