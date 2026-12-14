// Where is the user? ZIP code -> latitude/longitude and a place name, or the browser's location.
// 1. zippopotam.us (free, no key). 2. If that fails, Open-Meteo's geocoder. Both allow browser
// requests (checked at Checkpoint 4). "Use my location" asks the browser and doesn't look up a
// place name (one less API call); the UI just says "Your location".

const TIMEOUT_MS = 10_000;

async function getJSON(url) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, { signal: ctrl.signal });
    if (!res.ok) { const err = new Error(`HTTP ${res.status}`); err.status = res.status; throw err; }
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

export function isZip(zip) {
  return /^\d{5}$/.test(String(zip).trim());
}

// Resolves {lat, lon, placeName} or throws an Error with .code "notFound" | "network".
export async function lookupZip(zip) {
  zip = String(zip).trim();
  let networkFailures = 0;
  try {
    const d = await getJSON(`https://api.zippopotam.us/us/${zip}`);
    const p = d.places && d.places[0];
    if (p) return { lat: Number(p.latitude), lon: Number(p.longitude), placeName: `${p["place name"]}, ${p["state abbreviation"]}` };
  } catch (e) {
    if (e.status !== 404) networkFailures++;
  }
  try {
    const d = await getJSON(`https://geocoding-api.open-meteo.com/v1/search?name=${zip}&count=1&countryCode=US&language=en`);
    const r = d.results && d.results[0];
    if (r) return { lat: r.latitude, lon: r.longitude, placeName: [r.name, r.admin1].filter(Boolean).join(", ") };
  } catch {
    networkFailures++;
  }
  const err = new Error("zip lookup failed");
  err.code = networkFailures === 2 ? "network" : "notFound";
  throw err;
}

// Resolves {lat, lon} from the browser, or throws.
export function myLocation() {
  return new Promise((resolve, reject) => {
    if (!("geolocation" in navigator)) { reject(new Error("no geolocation")); return; }
    navigator.geolocation.getCurrentPosition(
      (pos) => resolve({ lat: pos.coords.latitude, lon: pos.coords.longitude }),
      reject,
      { timeout: 10_000, maximumAge: 10 * 60_000 },
    );
  });
}
