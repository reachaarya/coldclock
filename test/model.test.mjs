import { test } from "node:test";
import assert from "node:assert/strict";
import {
  outdoorAt, simulate, projectTo, timeToThreshold, fitTau, averageOutdoor, dangerLine, THRESHOLDS,
} from "../js/model.js";

const H = 3600;
const steady = (tempF, hours = 200) => [{ t: 0, tempF }, { t: hours * H, tempF }];
const hoursTo = (startTempF, tauHours, outF, threshold, hours = 200) =>
  timeToThreshold(simulate({ startTempF, tauHours, outdoor: steady(outF, hours + 1), startTime: 0, hours }), threshold);
const closedForm = (tau, T0, out, th) => tau * Math.log((T0 - out) / (th - out));
const near = (actual, expected, tol, msg) =>
  assert.ok(Math.abs(actual - expected) <= tol, `${msg ?? ""} expected ${expected} ± ${tol}, got ${actual}`);

test("constant outdoor matches the closed form within 0.05 h", () => {
  for (const [tau, T0, out, th] of [[32, 68, 20, 64], [32, 68, 20, 50], [55, 71, 10, 40], [18, 70, -5, 60]]) {
    near(hoursTo(T0, tau, out, th), closedForm(tau, T0, out, th), 0.05, `tau ${tau} ${T0}->${th} at ${out}:`);
  }
});

test("RMI check: tau 18, 68°F start, -10°F outside -> about 8.0 h to 40°F", () => {
  near(hoursTo(68, 18, -10, 40), 8.0, 0.2);
});

test("worked example (PLAN 8.6): tau 32, 68°F, 20°F outside", () => {
  near(hoursTo(68, 32, 20, 64), 2.8, 0.05, "to 64°F");
  near(hoursTo(68, 32, 20, 50), 15.0, 0.05, "to 50°F");
  near(hoursTo(68, 32, 20, 40), 28.0, 0.05, "to 40°F");
});

test("smaller tau crosses sooner", () => {
  assert.ok(hoursTo(68, 18, 20, 64) < hoursTo(68, 32, 20, 64));
  assert.ok(hoursTo(68, 32, 20, 64) < hoursTo(68, 100, 20, 64));
});

test("threshold below the outdoor temperature is never reached -> null", () => {
  assert.equal(hoursTo(68, 32, 50, 40, 72), null);
});

test("already at or below the threshold -> 0", () => {
  assert.equal(hoursTo(60, 32, 20, 64), 0);
  assert.equal(hoursTo(64, 32, 20, 64), 0);
});

test("simulate returns 10-minute points with the outdoor temp", () => {
  const pts = simulate({ startTempF: 68, tauHours: 32, outdoor: steady(20), startTime: 1000, hours: 1 });
  assert.equal(pts.length, 7);
  assert.equal(pts[1].t - pts[0].t, 600);
  assert.equal(pts[0].tempF, 68);
  assert.equal(pts[0].outF, 20);
  assert.throws(() => simulate({ startTempF: 68, tauHours: 0, outdoor: steady(20), startTime: 0 }));
});

test("projectTo lands exactly on the end time and matches the closed form", () => {
  const T = projectTo({ startTempF: 68, tauHours: 32, outdoor: steady(20), startTime: 0, endTime: 2.25 * H + 7 });
  const exact = 20 + 48 * Math.exp(-(2.25 * H + 7) / H / 32);
  near(T, exact, 1e-9);
  assert.equal(projectTo({ startTempF: 68, tauHours: 32, outdoor: steady(20), startTime: 5, endTime: 5 }), 68);
});

test("fitTau recovers tau = 25 from synthetic readings within 0.5", () => {
  const out = 15, T0 = 70, tau = 25;
  const readings = [0, 1, 2, 3.5, 5].map((h) => ({ t: h * H, tempF: out + (T0 - out) * Math.exp(-h / tau) }));
  near(fitTau(readings, out), 25, 0.5);
});

test("fitTau works with exactly one reading after the anchor", () => {
  const out = 20;
  const r = [{ t: 0, tempF: 68 }, { t: 2 * H, tempF: out + 48 * Math.exp(-2 / 40) }];
  near(fitTau(r, out), 40, 0.01);
});

test("fitTau returns null for flat or warming readings, or too few", () => {
  assert.equal(fitTau([{ t: 0, tempF: 68 }, { t: H, tempF: 68 }, { t: 2 * H, tempF: 68 }], 20), null);
  assert.equal(fitTau([{ t: 0, tempF: 68 }, { t: H, tempF: 69 }], 20), null);
  assert.equal(fitTau([{ t: 0, tempF: 68 }], 20), null);
});

test("fitTau clamps to [3, 400]", () => {
  assert.equal(fitTau([{ t: 0, tempF: 68 }, { t: H, tempF: 21 }], 20), 3);        // super fast cooling
  assert.equal(fitTau([{ t: 0, tempF: 68 }, { t: H, tempF: 67.99 }], 20), 400);   // barely cooling
});

test("outdoorAt interpolates and clamps", () => {
  const s = [{ t: 0, tempF: 10 }, { t: H, tempF: 20 }, { t: 2 * H, tempF: 0 }];
  assert.equal(outdoorAt(s, 0.5 * H), 15);
  assert.equal(outdoorAt(s, 1.5 * H), 10);
  assert.equal(outdoorAt(s, H), 20);
  assert.equal(outdoorAt(s, -100), 10);
  assert.equal(outdoorAt(s, 9 * H), 0);
  assert.throws(() => outdoorAt([], 0));
});

test("averageOutdoor averages over the window", () => {
  const s = [{ t: 0, tempF: 0 }, { t: 12 * H, tempF: 12 }];
  near(averageOutdoor(s, 0, 12 * H), 6, 1e-9);
  assert.equal(averageOutdoor(s, 3 * H, 3 * H), 3);
});

test("dangerLine: 64°F for older adults, babies, medical needs; 50°F otherwise", () => {
  assert.equal(dangerLine({ older: true }), THRESHOLDS.vulnerable);
  assert.equal(dangerLine({ baby: true }), 64);
  assert.equal(dangerLine({ medical: true }), 64);
  assert.equal(dangerLine({ insulin: true, pets: true }), THRESHOLDS.moderate);
  assert.equal(dangerLine({}), 50);
});
