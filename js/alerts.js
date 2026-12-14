// Active National Weather Service alerts for a point, best effort. Only cold-weather events are
// kept (Winter, Ice, Freeze, Cold, Blizzard, Wind Chill, Snow). Any error returns [] so the app
// never waits on, or breaks because of, this service.

const COLD = /winter|ice|freeze|cold|blizzard|wind chill|snow/i;

export async function coldAlerts(lat, lon) {
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 8_000);
    const res = await fetch(`https://api.weather.gov/alerts/active?point=${lat.toFixed(4)},${lon.toFixed(4)}`, {
      headers: { Accept: "application/geo+json" },
      signal: ctrl.signal,
    });
    clearTimeout(timer);
    if (!res.ok) return [];
    const data = await res.json();
    const seen = new Set();
    return (data.features || [])
      .map((f) => f.properties || {})
      .filter((p) => p.event && COLD.test(p.event))
      .filter((p) => (seen.has(p.event) ? false : seen.add(p.event)))
      .map((p) => ({ event: p.event, headline: p.headline || "" }));
  } catch {
    return [];
  }
}
