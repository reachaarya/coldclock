// ColdClock cooling model: the physics, as small pure functions.
//
// In plain English: with the power out, a house cools toward the outdoor temperature, fast at
// first and then slower, like a mug of hot chocolate cooling to room temperature. This is
// Newton's law of cooling for the whole house as one lump:
//
//     T(t) = Tout + (T0 - Tout) * e^(-t / tau)
//
// tau ("time constant", in hours) describes the house. Small tau = leaky house that cools fast.
// Big tau = well-insulated house. After tau hours, the gap between inside and outside has shrunk
// to about 37% of what it was.
//
// The outdoor temperature changes hour to hour, so instead of using the formula once, we walk
// forward through the forecast in 10-minute steps and apply it to each small step, using the
// outdoor temperature at the middle of that step.
//
// Rules for this file: no DOM, no fetch, no Date.now(). Time is always passed in, as unix seconds.

export const THRESHOLDS = { vulnerable: 64, healthy: 60, moderate: 50, severe: 40 }; // °F
// 64°F: RMI minimum safe for vulnerable people (about WHO 18°C); 60: lower edge of safe for
// healthy adults; 50: moderate cold stress begins; 40: severe cold stress. Source: RMI Hours of Safety.

export const HOME_PRESETS = { drafty: 18, older: 32, mid: 55, newer: 100 }; // tau in hours
// ESTIMATES back-calculated from RMI "Hours of Safety" (1950s home about 18 h, 1980s about 52 h,
// 2009 code about 101 h). "older" (1960-1989) sits between the 1950s and 1980s values, on the
// cautious (faster-cooling) side.

export const RANGE = { preset: [0.7, 1.4], fittedMany: [0.85, 1.15], fittedOne: [0.75, 1.3] }; // tau multipliers
export const STEP_MIN = 10;          // simulation step, minutes
export const HORIZON_H = 72;         // how far ahead we predict, hours
export const LEAVE_BUFFER_H = 1.5;   // leave this long before crossing the danger line

// Outdoor °F at unix time t (seconds). Straight-line interpolation between forecast hours,
// and the first/last value is held if t is outside the forecast.
export function outdoorAt(series, t) {
  if (!series.length) throw new Error("empty forecast");
  if (t <= series[0].t) return series[0].tempF;
  const last = series[series.length - 1];
  if (t >= last.t) return last.tempF;
  let lo = 0, hi = series.length - 1; // binary search for the two hours around t
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (series[mid].t <= t) lo = mid; else hi = mid;
  }
  const a = series[lo], b = series[hi];
  return a.tempF + ((t - a.t) / (b.t - a.t)) * (b.tempF - a.tempF);
}

// Step the house through time. Returns [{t, tempF, outF}] every stepMin minutes from startTime.
export function simulate({ startTempF, tauHours, outdoor, startTime, hours = HORIZON_H, stepMin = STEP_MIN }) {
  if (!(tauHours > 0)) throw new Error("tau must be positive");
  const points = [];
  const steps = Math.round((hours * 60) / stepMin);
  const decay = Math.exp(-(stepMin / 60) / tauHours); // share of the inside-outside gap left after one step
  let T = startTempF;
  for (let i = 0; i <= steps; i++) {
    const t = startTime + i * stepMin * 60;
    points.push({ t, tempF: T, outF: outdoorAt(outdoor, t) });
    const out = outdoorAt(outdoor, t + stepMin * 30); // outdoor temp at the middle of this step
    T = out + (T - out) * decay;
  }
  return points;
}

// Indoor °F at endTime, starting from startTempF at startTime. Same stepping as simulate(),
// but the last step is shortened so we land exactly on endTime (used for "inside now").
export function projectTo({ startTempF, tauHours, outdoor, startTime, endTime, stepMin = STEP_MIN }) {
  if (!(tauHours > 0)) throw new Error("tau must be positive");
  let T = startTempF;
  let t = startTime;
  const stepS = stepMin * 60;
  while (t < endTime) {
    const dt = Math.min(stepS, endTime - t);
    const out = outdoorAt(outdoor, t + dt / 2);
    T = out + (T - out) * Math.exp(-(dt / 3600) / tauHours);
    t += dt;
  }
  return T;
}

// Hours from points[0] until tempF is at or below threshold (straight-line between steps).
// 0 if already at/below, null if it doesn't happen within the simulated window.
export function timeToThreshold(points, threshold) {
  if (points[0].tempF <= threshold) return 0;
  for (let i = 1; i < points.length; i++) {
    if (points[i].tempF <= threshold) {
      const a = points[i - 1], b = points[i];
      const f = (a.tempF - threshold) / (a.tempF - b.tempF);
      return (a.t + f * (b.t - a.t) - points[0].t) / 3600;
    }
  }
  return null;
}

// Learn tau from the user's own thermometer readings (taken while the heat was off).
// readings: [{t, tempF}], the first one is the starting point.
// Each reading gives y = ln((T_i - Tout) / (T_0 - Tout)) = -h_i / tau, where h_i is hours since
// the start. A least-squares line through the origin gives tau = -sum(h^2) / sum(h*y).
// Readings that don't show cooling are skipped. null if nothing usable. Result clamped to [3, 400].
export function fitTau(readings, outdoorF) {
  if (readings.length < 2) return null;
  const r0 = readings[0];
  let sumHY = 0, sumHH = 0, used = 0;
  for (const r of readings.slice(1)) {
    const h = (r.t - r0.t) / 3600;
    const ratio = (r.tempF - outdoorF) / (r0.tempF - outdoorF);
    if (h <= 0 || !(ratio > 0) || ratio >= 1) continue;
    const y = Math.log(ratio);
    sumHY += h * y; sumHH += h * h; used++;
  }
  if (!used || sumHY >= 0) return null;
  return Math.min(400, Math.max(3, -sumHH / sumHY));
}

// Average outdoor °F over [t1, t2], from 13 evenly spaced samples.
export function averageOutdoor(series, t1, t2) {
  if (t2 <= t1) return outdoorAt(series, t1);
  let sum = 0;
  for (let i = 0; i <= 12; i++) sum += outdoorAt(series, t1 + ((t2 - t1) * i) / 12);
  return sum / 13;
}

// Which danger line matters for this household: 64°F if anyone vulnerable lives there, else 50°F.
export function dangerLine(household) { // household: {older, baby, medical, insulin, pets}
  return (household.older || household.baby || household.medical) ? THRESHOLDS.vulnerable : THRESHOLDS.moderate;
}
