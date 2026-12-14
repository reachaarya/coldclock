// Hourly outdoor temperature from Open-Meteo (free, no key, CC BY 4.0: we credit it on screen).
// We ask for 3 past days (to cover an outage that started up to 72 h ago) and 4 days ahead.
// The result is cached in storage: reused if it's less than 30 minutes old for the same place,
// and used as a fallback (any age) if the network fails, so the countdown keeps working offline.

import { load, save } from "./store.js";

const FRESH_S = 30 * 60;
const TIMEOUT_MS = 12_000;

const samePlace = (a, b) => a && Math.abs(a.lat - b.lat) < 0.01 && Math.abs(a.lon - b.lon) < 0.01;

export function forecastUrl(lat, lon) {
  return "https://api.open-meteo.com/v1/forecast"
    + `?latitude=${lat.toFixed(4)}&longitude=${lon.toFixed(4)}`
    + "&hourly=temperature_2m&temperature_unit=fahrenheit&timeformat=unixtime"
    + "&past_days=3&forecast_days=4&timezone=auto";
}

export function normalize(json) {
  const h = json && json.hourly;
  if (!h || !Array.isArray(h.time)) return [];
  const series = [];
  h.time.forEach((t, i) => {
    const v = h.temperature_2m[i];
    if (v !== null && v !== undefined && Number.isFinite(v)) series.push({ t, tempF: v });
  });
  return series;
}

// Resolves { series, fetchedAt, offline } where offline=true means we're using an older cached copy.
// Throws if there's no network and nothing cached for this place.
export async function getForecast(lat, lon, nowS) {
  const cached = load("forecast");
  const here = { lat, lon };
  if (samePlace(cached, here) && nowS - cached.fetchedAt < FRESH_S && cached.series?.length) {
    return { series: cached.series, fetchedAt: cached.fetchedAt, offline: false };
  }
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
    const res = await fetch(forecastUrl(lat, lon), { signal: ctrl.signal });
    clearTimeout(timer);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const series = normalize(await res.json());
    if (series.length < 24) throw new Error("forecast too short");
    save("forecast", { lat, lon, fetchedAt: nowS, series });
    return { series, fetchedAt: nowS, offline: false };
  } catch (e) {
    if (samePlace(cached, here) && cached.series?.length) {
      return { series: cached.series, fetchedAt: cached.fetchedAt, offline: true };
    }
    throw e;
  }
}
