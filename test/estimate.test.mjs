import { test } from "node:test";
import assert from "node:assert/strict";
import { estimate, levelFor } from "../js/estimate.js";

const H = 3600;
const NOW = 1_800_000_000; // fixed "now" so tests never depend on the clock

// Hourly forecast from 24 h before now to 80 h after, at a steady temperature (or a function of hour).
function forecast(temp = 20) {
  const out = [];
  for (let h = -24; h <= 80; h++) out.push({ t: NOW + h * H, tempF: typeof temp === "function" ? temp(h) : temp });
  return out;
}

const base = (over = {}) => ({
  now: NOW, mode: "outage", outageStart: NOW - 3 * H, setpointF: 68, measured: [],
  homeType: "older", household: { older: true }, outdoor: forecast(20), ...over,
});

test("outage mode, no readings: inside now is below setpoint and above outdoor, estimated", () => {
  const r = estimate(base());
  assert.equal(r.nowSource, "estimated");
  assert.ok(r.nowTempF < 68 && r.nowTempF > 20);
  assert.equal(r.tauSource, "preset");
  assert.equal(r.tau, 32);
  // closed form: 20 + 48 e^(-3/32)
  assert.ok(Math.abs(r.nowTempF - (20 + 48 * Math.exp(-3 / 32))) < 1e-6);
});

test("prepare mode: inside now equals the setpoint", () => {
  const r = estimate(base({ mode: "prepare", outageStart: undefined }));
  assert.equal(r.nowTempF, 68);
  assert.equal(r.nowSource, "estimated");
});

test("two readings 1 h apart -> fittedMany, and tau is learned", () => {
  const T = (h) => 20 + 48 * Math.exp(-h / 20); // this home really has tau = 20
  const r = estimate(base({ measured: [{ t: NOW - 2 * H, tempF: T(1) }, { t: NOW - H, tempF: T(2) }] }));
  assert.equal(r.tauSource, "fittedMany");
  assert.ok(Math.abs(r.tau - 20) < 0.5, `tau ${r.tau}`);
  assert.equal(r.nowSource, "projected");
});

test("one reading at least 1 h after the outage -> fittedOne", () => {
  const r = estimate(base({ measured: [{ t: NOW - H, tempF: 20 + 48 * Math.exp(-2 / 45) }] }));
  assert.equal(r.tauSource, "fittedOne");
  assert.ok(Math.abs(r.tau - 45) < 0.5);
});

test("two readings less than 30 min apart still learn from the latest one (fittedOne)", () => {
  const T = (h) => 20 + 48 * Math.exp(-h / 45);
  const r = estimate(base({ measured: [{ t: NOW - H, tempF: T(2) }, { t: NOW - 50 * 60, tempF: T(2 + 10 / 60) }] }));
  assert.equal(r.tauSource, "fittedOne");
  assert.ok(Math.abs(r.tau - 45) < 1, `tau ${r.tau}`);
});

test("a fresh reading (within 20 min) is used as inside now", () => {
  const r = estimate(base({ measured: [{ t: NOW - 10 * 60, tempF: 63.5 }] }));
  assert.equal(r.nowSource, "measured");
  assert.equal(r.nowTempF, 63.5);
});

test("a reading above the setpoint: no fit, the simulation restarts from it", () => {
  const r = estimate(base({ measured: [{ t: NOW - H, tempF: 70 }] }));
  assert.equal(r.tauSource, "preset");
  assert.equal(r.nowSource, "projected");
  assert.ok(Math.abs(r.nowTempF - (20 + 50 * Math.exp(-1 / 32))) < 1e-6);
});

test("pessimistic hours <= central <= optimistic", () => {
  for (const homeType of ["drafty", "older", "mid", "newer"]) {
    const r = estimate(base({ homeType, outageStart: NOW }));
    const [fast, slow] = r.hoursToRange.line;
    assert.ok(fast <= r.hoursTo.line && r.hoursTo.line <= slow, `${homeType}: ${fast} ${r.hoursTo.line} ${slow}`);
  }
});

test("vulnerable household -> 64°F line and a leave-by time; others -> 50°F, no leave-by", () => {
  const v = estimate(base({ outageStart: NOW }));
  assert.equal(v.line, 64);
  assert.ok(v.leaveByH !== null);
  assert.ok(Math.abs(v.leaveByH - Math.max(0, v.hoursToRange.line[0] - 1.5)) < 1e-9);
  const n = estimate(base({ outageStart: NOW, household: { pets: true } }));
  assert.equal(n.line, 50);
  assert.equal(n.leaveByH, null);
});

test("mild forecast (all >= 55°F) -> mildWeather", () => {
  assert.equal(estimate(base({ outdoor: forecast(58) })).mildWeather, true);
  assert.equal(estimate(base()).mildWeather, false);
});

test("belowFreezingSoon looks only at the next 24 h", () => {
  assert.equal(estimate(base({ outdoor: forecast(40) })).belowFreezingSoon, false);
  assert.equal(estimate(base({ outdoor: forecast((h) => (h === 10 ? 30 : 40)) })).belowFreezingSoon, true);
  assert.equal(estimate(base({ outdoor: forecast((h) => (h === 40 ? 30 : 40)) })).belowFreezingSoon, false);
});

test("result has every field the UI needs", () => {
  const r = estimate(base());
  for (const k of ["tau", "tauPreset", "tauSource", "nowTempF", "nowSource", "points", "pointsLow", "pointsHigh",
    "line", "hoursTo", "hoursToRange", "leaveByH", "level", "belowFreezingSoon", "mildWeather", "minOutdoorF"]) {
    assert.ok(k in r, k);
  }
  assert.equal(r.points.length, 72 * 6 + 1);
  assert.equal(r.points[0].t, NOW);
});

test("level boundaries: 12.01 h -> calm, 12 -> watch, 6 -> warning, 2 -> act", () => {
  const L = (h) => levelFor({ hoursToLine: h, vulnerable: true, nowTempF: 68 });
  assert.equal(L(12.01), "calm");
  assert.equal(L(12), "watch");
  assert.equal(L(6.01), "watch");
  assert.equal(L(6), "warning");
  assert.equal(L(2.01), "warning");
  assert.equal(L(2), "act");
  assert.equal(L(0), "act");
  assert.equal(L(null), "calm");
});

test("level: leave-by within 2 h raises to warning; non-vulnerable cold home -> act", () => {
  assert.equal(levelFor({ hoursToLine: 8, leaveByH: 1.5, vulnerable: true, nowTempF: 68 }), "warning");
  assert.equal(levelFor({ hoursToLine: 1, leaveByH: 0, vulnerable: true, nowTempF: 63 }), "act");
  assert.equal(levelFor({ hoursToLine: 20, vulnerable: false, hoursToSevere: 1.5, nowTempF: 55 }), "act");
  assert.equal(levelFor({ hoursToLine: null, vulnerable: false, nowTempF: 45 }), "act");
  assert.equal(levelFor({ hoursToLine: null, vulnerable: false, nowTempF: 46 }), "calm");
});

test("estimate never reads the clock: same input, same output", () => {
  assert.deepEqual(estimate(base()), estimate(base()));
});
