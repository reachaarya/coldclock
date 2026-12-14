// Action plan rules (PLAN 11.1).
import { test } from "node:test";
import assert from "node:assert/strict";
import { estimate } from "../js/estimate.js";
import { buildPlan, groupPlan } from "../js/plan.js";

const H = 3600;
const NOW = 1_800_000_000;
const forecast = (temp = 20) => Array.from({ length: 105 }, (_, i) => ({ t: NOW + (i - 24) * H, tempF: temp }));
const input = (over = {}) => ({
  now: NOW, mode: "outage", outageStart: NOW - 3 * H, setpointF: 68, measured: [],
  homeType: "older", household: { older: true }, outdoor: forecast(20), ...over,
});
const plan = (over = {}) => {
  const i = input(over);
  return buildPlan(estimate(i), { household: i.household, mode: i.mode, outageStart: i.outageStart, now: NOW });
};
const ids = (p) => p.map((x) => x.id);

test("co is always first", () => {
  for (const over of [{}, { household: { medical: true } }, { mode: "prepare" }, { household: {} }, { outdoor: forecast(60) }]) {
    assert.equal(plan(over)[0].id, "co");
  }
});

test("medical appears only when someone needs a powered medical device", () => {
  assert.ok(ids(plan({ household: { medical: true } })).includes("medical"));
  assert.ok(!ids(plan({ household: { older: true } })).includes("medical"));
});

test("pipes appears only when it will freeze outside soon", () => {
  assert.ok(ids(plan({ outdoor: forecast(20) })).includes("pipes"));
  assert.ok(!ids(plan({ outdoor: forecast(40) })).includes("pipes"));
});

test("leave time equals leaveByH for a vulnerable household", () => {
  const i = input();
  const r = estimate(i);
  const p = buildPlan(r, { household: i.household, mode: "outage", outageStart: i.outageStart, now: NOW });
  const leave = p.find((x) => x.id === "leave");
  assert.ok(r.leaveByH !== null);
  assert.equal(leave.atH, r.leaveByH);
  assert.equal(leave.level, "danger");
  assert.ok(!ids(p).includes("leaveNonVuln"));
});

test("non-vulnerable households get the leave step 1.5 h before 50°F, as a warning", () => {
  const i = input({ household: {} });
  const r = estimate(i);
  const p = buildPlan(r, { household: {}, mode: "outage", outageStart: i.outageStart, now: NOW });
  const leave = p.find((x) => x.id === "leaveNonVuln");
  assert.ok(Math.abs(leave.atH - Math.max(0, r.hoursTo.moderate - 1.5)) < 1e-9);
  assert.equal(leave.textKey, "p_leave");
  assert.ok(!ids(p).includes("leave"));
});

test("prepare mode has prepare and no fridge or charge", () => {
  const p = ids(plan({ mode: "prepare" }));
  assert.ok(p.includes("prepare"));
  assert.ok(!p.includes("fridge"));
  assert.ok(!p.includes("charge"));
});

test("fridge comes 4 h after the outage started, or right away if that has passed", () => {
  assert.ok(Math.abs(plan().find((x) => x.id === "fridge").atH - 1) < 1e-9);
  assert.equal(plan({ outageStart: NOW - 6 * H }).find((x) => x.id === "fridge").atH, 0);
});

test("insulin and pets follow the household", () => {
  assert.ok(ids(plan({ household: { insulin: true, pets: true } })).includes("insulin"));
  assert.ok(ids(plan({ household: { insulin: true, pets: true } })).includes("pets"));
  assert.ok(!ids(plan()).includes("insulin"));
  assert.ok(!ids(plan()).includes("pets"));
});

test("sorted by time, then most dangerous first", () => {
  const p = plan();
  for (let k = 1; k < p.length; k++) assert.ok(p[k].atH >= p[k - 1].atH);
});

test("groups: right now, then timed steps, then the cold-line warnings last", () => {
  const g = groupPlan(plan());
  assert.equal(g[0].kind, "now");
  assert.equal(g[g.length - 1].kind, "later");
  assert.deepEqual(g[g.length - 1].items.map((x) => x.id), ["moderate", "severe"]);
});
