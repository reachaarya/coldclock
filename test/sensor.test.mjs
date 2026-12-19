// The USB sensor's line reader, the 5-minute save rule, and the demo's simulated house.
import { test } from "node:test";
import assert from "node:assert/strict";
import { parseLine, shouldStore, simulatedReading, SIM } from "../js/sensor.js";
import { HOME_PRESETS, projectTo } from "../js/model.js";
import { estimate } from "../js/estimate.js";
import { demoInput } from "../js/demo.js";

test("parseLine reads the board's lines and ignores everything else", () => {
  assert.deepEqual(parseLine('{"tempF":63.44,"ok":true}\r'), { tempF: 63.4 });
  assert.deepEqual(parseLine('{"ok":false,"error":"no sensor"}'), { error: "noSensor" });
  for (const bad of ["", "garbage", '{"tempF":63', "null", "42", '{"tempF":"x","ok":true}', '{"tempF":185,"ok":true}', '{"tempF":-196.6,"ok":true}', '{"tempF":63}']) {
    assert.equal(parseLine(bad), null, bad);
  }
});

test("sensor readings are saved at most once every 5 minutes; typed ones don't count", () => {
  assert.equal(shouldStore([], 1000), true);
  const list = [{ t: 1000, tempF: 60, source: "sensor" }, { t: 1250, tempF: 59, source: "manual" }];
  assert.equal(shouldStore(list, 1299), false);
  assert.equal(shouldStore(list, 1300), true);
});

test("simulated house cools like a draftier home, within the noise", () => {
  const base = demoInput(1_800_000_000);
  const args = { startTempF: base.setpointF, startT: base.outageStart, tauPreset: HOME_PRESETS[base.homeType], outdoor: base.outdoor };
  const t = base.now + 3 * 3600;
  const exact = projectTo({ startTempF: base.setpointF, tauHours: HOME_PRESETS[base.homeType] * SIM.tauFactor, outdoor: base.outdoor, startTime: base.outageStart, endTime: t });
  for (const r of [0, 0.5, 1]) assert.ok(Math.abs(simulatedReading({ ...args, t, random: () => r }) - exact) <= SIM.noiseF + 0.05);
});

test("demo: simulated readings make the countdown shorter, and the app learns a faster tau", () => {
  const base = demoInput(1_800_000_000);
  const before = estimate(base);
  const args = { startTempF: base.setpointF, startT: base.outageStart, tauPreset: HOME_PRESETS[base.homeType], outdoor: base.outdoor, random: () => 0.5 };
  const readings = [];
  for (let i = 1; i <= 6; i++) { // the first minute of the demo: 1 simulated hour
    const t = base.now + i * SIM.stepS;
    readings.push({ t, tempF: simulatedReading({ ...args, t }), source: "sensor" });
  }
  const now = readings.at(-1).t;
  const after = estimate({ ...base, now, measured: readings });
  assert.equal(after.tauSource, "fittedMany");
  assert.ok(Math.abs(after.tau - HOME_PRESETS.mid * SIM.tauFactor) < 3, `tau ${after.tau}`);
  // shorter even after taking off the hour that passed
  assert.ok(after.hoursTo.line < before.hoursTo.line - 1 - 0.5, `${before.hoursTo.line} -> ${after.hoursTo.line}`);
});
