// Demo data: a made-up hard freeze in Plano, TX, and a made-up household. Never calls any API.
// Used by the landing page widget and app.html?demo=1, so judges can see a full countdown
// without typing anything in.
//
// Outdoor: hourly, from 72 h before now to 96 h after, following
//   tempF = 14 + 7 * cos(2π * (localHour - 15) / 24)
// (lows about 7°F before dawn, highs about 21°F mid-afternoon), like a hard North Texas freeze.
//
// Household (PLAN 9.5, updated at Checkpoint 3): someone 65+ and insulin, a 1990–2009 home, heat
// was 71°F, power out 2 hours ago. With the real model this shows "Warning" with about 4.5–6 h
// left at most hours of the day (the original 68°F / 1960–1989 / 3 h ago was always "Act now").

const H = 3600;

export const DEMO_HOUSEHOLD = { older: true, baby: false, medical: false, insulin: true, pets: false };
export const DEMO_SETUP = { homeType: "mid", setpointF: 71, outageHoursAgo: 2 };

export function demoForecast(nowS) {
  const startHour = Math.floor(nowS / H) * H;
  const series = [];
  for (let h = -72; h <= 96; h++) {
    const t = startHour + h * H;
    const localHour = new Date(t * 1000).getHours();
    series.push({ t, tempF: 14 + 7 * Math.cos((2 * Math.PI * (localHour - 15)) / 24) });
  }
  return series;
}

// Input for estimate() at time nowS (unix seconds).
export function demoInput(nowS) {
  return {
    now: nowS,
    mode: "outage",
    outageStart: nowS - DEMO_SETUP.outageHoursAgo * H,
    setpointF: DEMO_SETUP.setpointF,
    measured: [],
    homeType: DEMO_SETUP.homeType,
    household: DEMO_HOUSEHOLD,
    outdoor: demoForecast(nowS),
  };
}
