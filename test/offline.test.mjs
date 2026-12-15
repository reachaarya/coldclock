// Offline support: the service worker's file list is complete, the manifest is valid, and the
// saved "last countdown" counts down correctly when there is no forecast.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { resultFromSaved } from "../js/estimate.js";

const at = (path) => new URL(`../${path}`, import.meta.url);
const read = (path) => readFileSync(at(path), "utf8");
const sw = read("sw.js");
const FILES = [...sw.match(/const FILES = \[([\s\S]*?)\];/)[1].matchAll(/"([^"]+)"/g)].map((m) => m[1]);
const PAGES = ["index.html", "app.html", "card.html", "how.html"];

test("every file saved for offline use exists, once, with a relative path", () => {
  assert.equal(new Set(FILES).size, FILES.length);
  for (const f of FILES) {
    assert.ok(f.startsWith("./"), f);
    assert.ok(existsSync(at(f)), `missing file ${f}`);
  }
});

test("every page, stylesheet and script is saved for offline use", () => {
  const all = [
    ...PAGES,
    ...readdirSync(at("css")).map((f) => `css/${f}`),
    ...readdirSync(at("js"), { recursive: true }).map((f) => `js/${f.replaceAll("\\", "/")}`).filter((f) => f.endsWith(".js")),
  ].filter((f) => statSync(at(f)).size > 0); // empty placeholder files are not used yet
  for (const f of all) assert.ok(FILES.includes(`./${f}`), `${f} is not in the sw.js list`);
});

test("everything the pages load is saved for offline use", () => {
  for (const page of PAGES) {
    for (const [, url] of read(page).matchAll(/<(?:link|script|img)\b[^>]*?(?:href|src)="(\.\/[^"#?]+)"/g)) {
      assert.ok(FILES.includes(url), `${page} loads ${url}`);
    }
    assert.match(read(page), /<link rel="manifest" href="\.\/manifest\.webmanifest">/, page);
  }
});

test("manifest has relative paths and real icons", () => {
  const m = JSON.parse(read("manifest.webmanifest"));
  assert.equal(m.start_url, "./app.html");
  assert.equal(m.scope, "./");
  assert.equal(m.display, "standalone");
  assert.deepEqual(m.icons.map((i) => [i.sizes, i.purpose ?? "any"]), [["192x192", "any"], ["512x512", "any"], ["512x512", "maskable"]]);
  for (const i of m.icons) assert.ok(existsSync(at(i.src)), i.src);
});

const H = 3600;
const saved = { savedAt: 0, line: 64, nowTempF: 66, hoursTo: { line: 6, moderate: 20, severe: null }, leaveByH: 3, belowFreezingSoon: true, mildWeather: false, minOutdoorF: 12 };
const outage = { mode: "outage", household: { older: true } };

test("last countdown: time that has passed is taken off, never below 0", () => {
  const r = resultFromSaved(saved, { now: 2 * H, ...outage });
  assert.deepEqual(r.hoursTo, { line: 4, moderate: 18, severe: null });
  assert.equal(r.leaveByH, 1);
  assert.equal(r.level, "warning");
  const late = resultFromSaved(saved, { now: 10 * H, ...outage });
  assert.equal(late.hoursTo.line, 0);
  assert.equal(late.level, "act");
});

test("last countdown: hours don't shrink while the power is still on", () => {
  assert.equal(resultFromSaved(saved, { now: 5 * H, mode: "prepare", household: {} }).hoursTo.line, 6);
});

test("last countdown: not used when missing, too old, or no longer known", () => {
  assert.equal(resultFromSaved(null, { now: 0, ...outage }), null);
  assert.equal(resultFromSaved({ savedAt: 0 }, { now: H, ...outage }), null);
  assert.equal(resultFromSaved(saved, { now: 73 * H, ...outage }), null);
  const long = { ...saved, hoursTo: { line: null, moderate: null, severe: null }, leaveByH: null };
  assert.equal(resultFromSaved(long, { now: 5 * H, ...outage }), null);
});
