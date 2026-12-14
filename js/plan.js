// The action plan: which safety steps to show, and when (PLAN section 11).
//
// In plain English: some steps matter right away for everyone (carbon monoxide, one warm room,
// layers). Some depend on who's home (a medical device, insulin, pets) or the weather (pipes
// freeze below 32°F). Others are tied to the countdown: "leave by" comes 1.5 h before the
// fast-cooling estimate crosses the danger line, the fridge warning comes 4 h after the power
// went out, and the hypothermia warnings come when the home is expected to drop below 50°F and
// 40°F. Each step gets a time (hours from now) and a level, and the list is sorted by time,
// most dangerous first.
//
// Pure: no DOM, no fetch, no Date.now(). `now` is passed in.

import { isVulnerable } from "./estimate.js";
import { LEAVE_BUFFER_H } from "./model.js";

const H = 3600;
const LEVEL_ORDER = { danger: 0, warn: 1, watch: 2, info: 3 };

// result = estimate() output. Returns [{ id, atH, level, textKey }].
export function buildPlan(result, { household = {}, mode = "outage", outageStart = null, now }) {
  const r = result;
  const vulnerable = isVulnerable(household);
  const outage = mode === "outage";
  const items = [];
  const add = (id, atH, level, when = true) => { if (when) items.push({ id, atH: Math.max(0, atH), level, textKey: `p_${id === "leaveNonVuln" ? "leave" : id}` }); };

  add("co", 0, "danger");
  add("coAlarm", 0, "info");
  add("medical", 0, "danger", Boolean(household.medical));
  add("oneRoom", 0, "info");
  add("layers", 0, "info");
  add("charge", 0, "info", outage);
  add("pipes", 0, "watch", Boolean(r.belowFreezingSoon));
  add("insulin", 0, "watch", Boolean(household.insulin));
  add("pets", 0, "info", Boolean(household.pets));
  add("leave", r.leaveByH ?? 0, "danger", vulnerable && r.leaveByH !== null);
  add("leaveNonVuln", (r.hoursTo.moderate ?? 0) - LEAVE_BUFFER_H, "warn", !vulnerable && r.hoursTo.moderate !== null);
  add("fridge", outage && Number.isFinite(outageStart) ? (outageStart + 4 * H - now) / H : 0, "info", outage && Number.isFinite(outageStart));
  add("moderate", r.hoursTo.moderate ?? 0, "warn", r.hoursTo.moderate !== null);
  add("severe", r.hoursTo.severe ?? 0, "danger", r.hoursTo.severe !== null);
  add("prepare", 0, "info", !outage);

  // Array.prototype.sort is stable, so ties keep the order above ("co" stays first).
  return items.sort((a, b) => a.atH - b.atH || LEVEL_ORDER[a.level] - LEVEL_ORDER[b.level]);
}

// Group plan items for display: "now" (within 15 minutes), one group per later time, and
// "later" for the cold-line warnings that only matter if you're still home.
export function groupPlan(items) {
  const groups = [];
  for (const item of items) {
    const kind = item.atH < 0.25 ? "now" : (item.id === "moderate" || item.id === "severe") ? "later" : "at";
    let g = groups.find((x) => x.kind === kind && (kind !== "at" || Math.abs(x.atH - item.atH) < 1 / 60));
    if (!g) { g = { kind, atH: item.atH, items: [] }; groups.push(g); }
    g.items.push(item);
  }
  const rank = { now: 0, at: 1, later: 2 };
  return groups.sort((a, b) => rank[a.kind] - rank[b.kind] || a.atH - b.atH);
}
