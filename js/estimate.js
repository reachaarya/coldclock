// ColdClock estimator: turns what the user told us + the forecast into one full result.
//
// In plain English, it does this:
// 1. Pick a starting point for the cooling: the thermostat setting at the moment the power went
//    out (or right now, if the user is only preparing).
// 2. Pick tau (how fast this home loses heat). Start from the home-type preset. If the user typed
//    in thermometer readings that show the home cooling, learn tau from those instead.
// 3. Work out the temperature inside right now.
// 4. Run the model 72 hours forward three times: a central guess, a faster-cooling one
//    (pessimistic) and a slower one (optimistic). The gap between them is the "could be" range.
// 5. Read off when each temperature line is crossed, a "leave by" time (from the pessimistic run,
//    1.5 h early, for safety), and the status level (calm / watch / warning / act).
//
// Pure: no DOM, no fetch, no Date.now(). `now` is passed in.

import {
  THRESHOLDS, HOME_PRESETS, RANGE, HORIZON_H, LEAVE_BUFFER_H,
  simulate, projectTo, timeToThreshold, fitTau, averageOutdoor, dangerLine,
} from "./model.js";

const H = 3600;
const FRESH_READING_S = 20 * 60; // a reading this recent counts as "inside now"

export function isVulnerable(household = {}) {
  return Boolean(household.older || household.baby || household.medical);
}

// Status level from the central hours to the danger line (PLAN 10.2). Kept separate so the
// boundaries are easy to test.
export function levelFor({ hoursToLine, leaveByH = null, vulnerable, hoursToSevere = null, nowTempF }) {
  const h = hoursToLine;
  let level;
  if (h !== null && h <= 2) level = "act";
  else if (h !== null && h <= 6) level = "warning";
  else if (h !== null && h <= 12) level = "watch";
  else level = "calm";
  if (level !== "act" && leaveByH !== null && leaveByH <= 2) level = "warning";
  if (!vulnerable && ((hoursToSevere !== null && hoursToSevere <= 2) || nowTempF <= 45)) level = "act";
  return level;
}

// Offline fallback. When there is no usable forecast, the app can still show the last result it
// worked out. We can't re-run the model without a forecast, but the clock times it predicted are
// still the best guess, so "6 h left", saved 2 hours ago, is now "4 h left". If the power hasn't
// gone out yet the hours don't shrink, because the countdown only starts when it does.
// Returns the parts of estimate()'s result that the countdown and the plan need, or null when the
// saved result is too old to say anything.
export function resultFromSaved(saved, { now, mode, household }) {
  const age = (now - saved?.savedAt) / H;
  if (!(age >= 0) || !saved.hoursTo || age > HORIZON_H) return null;
  const passed = mode === "outage" ? age : 0;
  // "More than 3 days" was true when it was saved. Hours later we no longer know that.
  if (saved.hoursTo.line === null && passed > 1) return null;
  const left = (h) => (Number.isFinite(h) ? Math.max(0, h - passed) : null);
  const hoursTo = { line: left(saved.hoursTo.line), moderate: left(saved.hoursTo.moderate), severe: left(saved.hoursTo.severe) };
  const leaveByH = left(saved.leaveByH);
  return {
    fromSaved: true, savedAt: saved.savedAt, readings: [],
    nowTempF: saved.nowTempF, nowSource: "saved", line: saved.line,
    hoursTo, leaveByH,
    level: levelFor({ hoursToLine: hoursTo.line, leaveByH, vulnerable: isVulnerable(household), hoursToSevere: hoursTo.severe, nowTempF: saved.nowTempF }),
    belowFreezingSoon: Boolean(saved.belowFreezingSoon),
    mildWeather: Boolean(saved.mildWeather), minOutdoorF: saved.minOutdoorF,
  };
}

function minOutdoor(points, untilT) {
  let m = Infinity;
  for (const p of points) if (p.t <= untilT && p.outF < m) m = p.outF;
  return m;
}

function hoursToAll(points, line) {
  return {
    vulnerable: timeToThreshold(points, THRESHOLDS.vulnerable),
    healthy: timeToThreshold(points, THRESHOLDS.healthy),
    moderate: timeToThreshold(points, THRESHOLDS.moderate),
    severe: timeToThreshold(points, THRESHOLDS.severe),
    line: timeToThreshold(points, line),
  };
}

export function estimate(input) {
  const {
    now, mode = "outage", outageStart, setpointF = 68, measured = [],
    homeType = "older", household = {}, outdoor,
  } = input;
  if (!outdoor || !outdoor.length) throw new Error("forecast required");

  const tauPreset = HOME_PRESETS[homeType] ?? HOME_PRESETS.older;

  // 1. Anchor: where the cooling starts.
  let anchor = mode === "outage" && Number.isFinite(outageStart) && outageStart <= now
    ? { t: outageStart, tempF: setpointF }
    : { t: now, tempF: setpointF };

  // Readings only count during an outage, and only from the anchor up to now.
  const readings = mode === "outage"
    ? measured.filter((r) => r.t >= anchor.t && r.t <= now && Number.isFinite(r.tempF)).sort((a, b) => a.t - b.t)
    : [];

  // A reading at or above the starting temperature means something heated the home (a fireplace,
  // sun, people). Don't fit through it: restart the cooling from the latest such reading.
  for (const r of readings) if (r.tempF >= anchor.tempF) anchor = { t: r.t, tempF: r.tempF };
  const R = readings.filter((r) => r.t > anchor.t && r.tempF < anchor.tempF);

  // 2. Choose tau.
  let tau = tauPreset, tauSource = "preset";
  if (R.length) {
    const last = R[R.length - 1];
    const avgOut = averageOutdoor(outdoor, anchor.t, last.t);
    if (R.length >= 2 && last.t - R[0].t >= 30 * 60) {
      const fit = fitTau([anchor, ...R], avgOut);
      if (fit !== null) { tau = fit; tauSource = "fittedMany"; }
    }
    // One reading, or several that don't span 30 minutes yet: learn from the latest one alone
    // (otherwise a second reading 10 minutes later would throw away what the first one taught).
    if (tauSource === "preset" && last.t - anchor.t >= H && anchor.tempF - last.tempF >= 1) {
      const fit = fitTau([anchor, last], avgOut);
      if (fit !== null) { tau = fit; tauSource = "fittedOne"; }
    }
  }

  // 3. Inside temperature now.
  let nowTempF, nowSource;
  const latest = readings[readings.length - 1];
  if (latest && now - latest.t <= FRESH_READING_S) {
    nowTempF = latest.tempF; nowSource = "measured";
  } else if (latest) {
    nowTempF = projectTo({ startTempF: latest.tempF, tauHours: tau, outdoor, startTime: latest.t, endTime: now });
    nowSource = "projected";
  } else if (anchor.t < now) {
    nowTempF = projectTo({ startTempF: anchor.tempF, tauHours: tau, outdoor, startTime: anchor.t, endTime: now });
    nowSource = "estimated";
  } else {
    nowTempF = anchor.tempF; nowSource = "estimated";
  }

  // 4. Forecast runs: central, pessimistic (cools faster), optimistic (cools slower).
  const [lowMul, highMul] = RANGE[tauSource];
  const run = (t) => simulate({ startTempF: nowTempF, tauHours: t, outdoor, startTime: now, hours: HORIZON_H });
  const points = run(tau);
  const pointsLow = run(tau * lowMul);
  const pointsHigh = run(tau * highMul);

  // 5. When each line is crossed.
  const line = dangerLine(household);
  const hoursTo = hoursToAll(points, line);
  const fastH = timeToThreshold(pointsLow, line);
  const slowH = timeToThreshold(pointsHigh, line);

  const vulnerable = isVulnerable(household);
  const leaveByH = vulnerable && fastH !== null ? Math.max(0, fastH - LEAVE_BUFFER_H) : null;

  const level = levelFor({ hoursToLine: hoursTo.line, leaveByH, vulnerable, hoursToSevere: hoursTo.severe, nowTempF });

  const minOutdoorF = minOutdoor(points, now + HORIZON_H * H);
  return {
    anchor, readings, // where the cooling starts, and the readings that were used (for the chart)
    tau, tauPreset, tauSource,
    nowTempF, nowSource,
    points, pointsLow, pointsHigh,
    line,
    hoursTo,
    hoursToRange: { line: [fastH, slowH] },
    leaveByH,
    level,
    belowFreezingSoon: minOutdoor(points, now + 24 * H) <= 32,
    mildWeather: minOutdoorF >= 55,
    minOutdoorF,
  };
}
