// The dashboard chart, drawn by hand as SVG (no chart library).
//
// What it shows, left to right: the hours since the power went out, a "Now" line, then the
// next 1 to 3 days. Inside temperature is the thick line (solid = what already happened,
// dashed = the forecast), the shaded band is the likely range (the fast- and slow-cooling runs),
// and the thin dashed blue line is the outdoor forecast. The background is tinted by danger:
// warm above 64°F, then "too cold for some", "cold" (below 50°F) and "severe cold"
// (below 40°F). A dot marks where the inside line crosses the safe line.
//
// The SVG uses a fixed 720 x 320 coordinate box and scales to any width, so it never needs
// redrawing on resize. Screen readers get a one-sentence summary (aria-label) and a hidden
// table of the next 24 hours (PLAN 10.3).

import { outdoorAt, THRESHOLDS } from "./model.js";
import { t, formatClock, locale } from "./i18n.js";

const H = 3600;
const W = 720, HT = 320;
const PAD = { l: 48, r: 16, t: 16, b: 48 };

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function hourLabel(unixS) {
  return new Intl.DateTimeFormat(locale(), { hour: "numeric" }).format(new Date(unixS * 1000));
}
function dayLabel(unixS) {
  return new Intl.DateTimeFormat(locale(), { weekday: "short" }).format(new Date(unixS * 1000));
}

// r = estimate() result, outdoor = forecast series, readings = [{t, tempF}] used by the estimate,
// setpointF = starting temperature. Returns { svg, table, ariaLabel }.
export function renderChart({ r, now, outdoor, readings = [], setpointF }) {
  const line = r.line;
  const anchor = r.anchor;

  // ---- x range: a little history, then far enough ahead to show the cold lines being crossed
  const x0 = Math.min(anchor.t, readings[0]?.t ?? Infinity, now - 2 * H);
  const span = clamp((r.hoursTo.severe ?? r.hoursTo.moderate ?? 36) + 8, 24, 72);
  const x1 = now + span * H;

  // ---- past: the cooling since the anchor (through any readings), up to now
  let past;
  if (anchor.t < now) {
    past = [{ t: anchor.t, tempF: anchor.tempF }, ...readings.filter((p) => p.t > anchor.t && p.t < now), { t: now, tempF: r.nowTempF }];
    if (past.length === 2) {
      // no readings: show the modeled curve (a straight line would hide the shape)
      past = [];
      const steps = Math.max(1, Math.round((now - anchor.t) / 600));
      const decay = Math.exp(-((now - anchor.t) / steps / H) / r.tau);
      let T = anchor.tempF;
      for (let i = 0; i <= steps; i++) {
        const ti = anchor.t + ((now - anchor.t) * i) / steps;
        past.push({ t: ti, tempF: T });
        const o = outdoorAt(outdoor, ti + (now - anchor.t) / steps / 2);
        T = o + (T - o) * decay;
      }
      past[past.length - 1].tempF = r.nowTempF;
    }
  } else {
    past = [];
  }

  const inRange = (p) => p.t <= x1 + 1;
  const central = r.points.filter(inRange);
  const low = r.pointsLow.filter(inRange);
  const high = r.pointsHigh.filter(inRange);

  // outdoor every half hour across the whole range
  const outPts = [];
  for (let ti = x0; ti <= x1; ti += 1800) outPts.push({ t: ti, tempF: outdoorAt(outdoor, ti) });

  // ---- y range (PLAN 10.3), widened if anything would fall outside it
  const minOut = Math.min(...outPts.map((p) => p.tempF), ...low.map((p) => p.tempF));
  const maxIn = Math.max(setpointF, ...readings.map((p) => p.tempF), r.nowTempF, ...high.map((p) => p.tempF), 70);
  const yMin = Math.floor(Math.min(minOut, 30) / 10) * 10;
  const yMax = Math.ceil(maxIn / 10) * 10;

  const X = (ti) => PAD.l + ((ti - x0) / (x1 - x0)) * (W - PAD.l - PAD.r);
  const Y = (v) => PAD.t + ((yMax - v) / (yMax - yMin)) * (HT - PAD.t - PAD.b);
  const f = (n) => n.toFixed(1);
  const path = (pts, every = 3) => pts
    .filter((p, i) => i % every === 0 || i === pts.length - 1)
    .map((p, i) => `${i ? "L" : "M"}${f(X(p.t))} ${f(Y(p.tempF))}`).join("");

  const o = [];
  const bottom = HT - PAD.b;

  // ---- background bands
  const bands = [
    [yMax, THRESHOLDS.vulnerable, "warm", null],
    [THRESHOLDS.vulnerable, THRESHOLDS.moderate, "frost", "chart.band.frost"],
    [THRESHOLDS.moderate, THRESHOLDS.severe, "cold", "chart.band.cold"],
    [THRESHOLDS.severe, yMin, "danger", "chart.band.danger"],
  ];
  for (const [a, b, c] of bands) {
    const top = Y(Math.min(a, yMax)), bot = Y(Math.max(b, yMin));
    if (bot - top <= 0) continue;
    const op = c === "cold" || c === "danger" ? ' fill-opacity=".6"' : "";
    o.push(`<rect x="${PAD.l}" y="${f(top)}" width="${W - PAD.l - PAD.r}" height="${f(bot - top)}" fill="var(--band-${c})"${op}/>`);
  }

  // ---- y axis labels every 10°F
  for (let v = yMin; v <= yMax; v += 10) o.push(`<text class="ax" x="${PAD.l - 8}" y="${f(Y(v) + 4)}" text-anchor="end">${v}°</text>`);

  // ---- x ticks every 6 hours on the local clock (midnight also gets the weekday)
  const first = new Date(x0 * 1000);
  first.setMinutes(0, 0, 0);
  first.setHours(Math.ceil(first.getHours() / 6) * 6);
  for (let d = first; d.getTime() / 1000 <= x1; d = new Date(d.getTime() + 6 * H * 1000)) {
    const ti = d.getTime() / 1000;
    if (ti < x0) continue;
    const hr = d.getHours();
    const x = f(X(ti));
    const minor = hr % 12 !== 0 ? " x-minor" : "";
    const day = hr === 0 ? `<tspan x="${x}" dy="1.1em">${esc(dayLabel(ti))}</tspan>` : "";
    o.push(`<line class="grid" x1="${x}" x2="${x}" y1="${PAD.t}" y2="${bottom}"/><text class="ax${minor}" x="${x}" y="${bottom + 20}" text-anchor="middle"><tspan>${esc(hourLabel(ti))}</tspan>${day}</text>`);
  }

  // ---- the data
  o.push(`<path class="band" d="${path(low)}${path([...high].reverse()).replace(/^M/, "L")}Z"/>`);
  o.push(`<path class="outdoor" d="${path(outPts, 1)}"/>`);
  if (past.length) o.push(`<path class="past" d="${path(past, past.length > 10 ? 3 : 1)}"/>`);
  o.push(`<path class="indoor" d="${path(central)}"/>`);
  for (const p of readings) if (p.t >= x0) o.push(`<circle class="reading" cx="${f(X(p.t))}" cy="${f(Y(p.tempF))}" r="5"/>`);

  // ---- threshold lines with labels at the right edge
  for (const v of [THRESHOLDS.vulnerable, THRESHOLDS.moderate, THRESHOLDS.severe]) {
    if (v <= yMin || v >= yMax) continue;
    o.push(`<line class="th" x1="${PAD.l}" x2="${W - PAD.r}" y1="${f(Y(v))}" y2="${f(Y(v))}"/><text class="ax th-l halo" x="${W - PAD.r - 4}" y="${f(Y(v) - 5)}" text-anchor="end">${v}°F</text>`);
  }

  // ---- now
  o.push(`<line class="now" x1="${f(X(now))}" x2="${f(X(now))}" y1="${PAD.t}" y2="${bottom}"/><text class="now-l" x="${f(X(now) + 6)}" y="${PAD.t + 18}">${esc(t("chart.now"))}</text>`);

  // ---- where the inside line crosses the safe line
  const hLine = r.hoursTo.line;
  if (hLine && hLine > 0 && now + hLine * H <= x1) {
    const cx = X(now + hLine * H);
    const label = t("chart.mark", { line, time: formatClock(now + hLine * H, now) });
    const right = cx > W - 230; // keep the label inside the chart near the right edge
    // start the label after the "Now" label so the two never overlap
    const lx = right ? cx - 10 : Math.max(cx + 8, X(now) + 78);
    o.push(`<circle class="mark" cx="${f(cx)}" cy="${f(Y(line))}" r="5"/><text class="mark-l halo" x="${f(lx)}" y="${f(Y(line) - 12)}"${right ? ' text-anchor="end"' : ""}>${esc(label)}</text>`);
  }

  // ---- labels: outside line (above its warmest future point, away from the band labels), and the bands
  const future = outPts.filter((p) => p.t >= now + 3 * H && p.t <= x1 - 4 * H);
  const peak = future.length ? future.reduce((a, b) => (b.tempF > a.tempF ? b : a)) : outPts[0];
  o.push(`<text class="ax halo" x="${f(X(peak.t))}" y="${f(Y(peak.tempF) - 10)}" text-anchor="middle">${esc(t("chart.outside"))}</text>`);
  for (const [a, b, c, key] of bands) {
    if (!key) continue;
    const top = Y(Math.min(a, yMax)), bot = Y(Math.max(b, yMin));
    if (bot - top < 22) continue; // too thin to hold a label
    o.push(`<text class="bl halo" x="${PAD.l + 8}" y="${f(bot - 8)}" fill="var(--band-label-${c})">${esc(t(key))}</text>`);
  }

  // ---- words for screen readers
  let ariaLabel;
  if (hLine === 0) ariaLabel = t("chart.ariaBelow", { line });
  else if (hLine === null) ariaLabel = t("chart.ariaNever", { line });
  else ariaLabel = t("chart.aria", { line, time: formatClock(now + hLine * H, now) });

  const svg = `<svg class="chart" viewBox="0 0 ${W} ${HT}" role="img" aria-label="${esc(ariaLabel)}">${o.join("")}</svg>`;

  const rows = [];
  for (let h = 1; h <= 24; h++) {
    const p = r.points.find((q) => q.t >= now + h * H);
    if (!p) break;
    rows.push(`<tr><th scope="row">${esc(formatClock(p.t, now))}</th><td>${Math.round(p.tempF)}°F</td><td>${Math.round(p.outF)}°F</td></tr>`);
  }
  // the wrapper is what's hidden: a table itself can't be shrunk, and would make phones scroll sideways
  const table = `<div class="visually-hidden"><table><caption>${esc(t("chart.table.caption"))}</caption><thead><tr><th scope="col">${esc(t("chart.table.time"))}</th><th scope="col">${esc(t("chart.table.inside"))}</th><th scope="col">${esc(t("chart.table.outside"))}</th></tr></thead><tbody>${rows.join("")}</tbody></table></div>`;

  return { svg, table, ariaLabel };
}
