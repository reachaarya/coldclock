// The app page (app.html). It has two views:
// 1. Setup: 7 questions about the home. Saved in storage (cc:setup) so it's asked only once.
// 2. Dashboard: looks up the forecast for the saved place, runs the estimator (js/estimate.js),
//    and shows the countdown, the "leave by" card, the temperature lines and the chart.
//    The countdown re-runs every 30 seconds against the clock, so it really counts down.
//    With no internet it uses the saved forecast; if that has run out, it shows the last
//    countdown it worked out, with the plan and the safety card.
// app.html?demo=1 shows the dashboard with the made-up Plano freeze from js/demo.js and never
// calls any API, so it works with no internet.
//
// "Make it more accurate" also takes readings from a USB sensor, and the demo can play a
// simulated sensor at 1 second = 10 minutes (js/sensor.js).
//
// Everything the person sees comes from js/strings (English / Spanish). Text from outside
// services (place names, weather alerts) is always inserted as plain text, never as HTML.

import { estimate, isVulnerable, resultFromSaved } from "./estimate.js";
import { demoInput } from "./demo.js";
import { load, save } from "./store.js";
import { t, getLang, setLang, applyStrings, splitDuration, formatDuration, formatClock } from "./i18n.js";
import { isZip, lookupZip, myLocation } from "./geo.js";
import { getForecast } from "./forecast.js";
import { coldAlerts } from "./alerts.js";
import { renderChart } from "./chart.js";
import { buildPlan, groupPlan } from "./plan.js";
import { checkinMessage, smsLink, buildIcs } from "./checkin.js";
import { HOME_PRESETS } from "./model.js";
import { SIM, connectSerial, shouldStore, simulatedReading } from "./sensor.js";

const H = 3600;
const root = document.documentElement;
root.classList.add("js");
const $ = (id) => document.getElementById(id);
let clockOffset = 0; // seconds added to the clock by the demo's sped-up simulation
const nowS = () => Math.floor(Date.now() / 1000) + clockOffset;
const reduceMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches || root.classList.contains("lite");
const DEMO = new URLSearchParams(location.search).get("demo") === "1";

const ICON = {
  calm: '<path d="M5 12l5 5 9-10"/>',
  watch: '<circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16v.5"/>',
  warning: '<path d="M12 4l9 16H3z"/><path d="M12 10v4M12 17v.5"/>',
  act: '<path d="M8 3h8l5 5v8l-5 5H8l-5-5V8z"/><path d="M12 8v5M12 16v.5"/>',
  ok: '<path d="M5 12l5 5 9-10"/>',
  error: '<circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16v.5"/>',
  offline: '<path d="M2 8.5a15 15 0 0 1 20 0M5.5 12a10 10 0 0 1 13 0M9 15.5a5 5 0 0 1 6 0"/><path d="M12 19v.5"/><path d="M3 3l18 18"/>',
};
const svg = (paths) => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${paths}</svg>`;
const CHIP = { calm: "calm", watch: "watch", warning: "warn", act: "act" };
const PANEL = { calm: "lvl-calm", watch: "lvl-watch", warning: "lvl-warn", act: "lvl-act" };

function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
}

// Below the line already. If that comes from a thermometer, say so plainly instead of asking for one.
const belowText = (r) => t(r.nowSource === "measured" ? "dash.belowMeasured" : "dash.below", { line: r.line });

// The words before and after a time, so the time itself can be styled.
const aroundTime = (key, time) => t(key, { time }).split(time);

/* ================= words ================= */
const toggle = $("lang-toggle");
const syncToggle = () => { toggle.lang = getLang() === "en" ? "es" : "en"; };
root.lang = getLang();
applyStrings();
syncToggle();
toggle.addEventListener("click", () => {
  setLang(getLang() === "en" ? "es" : "en");
  syncToggle();
  if (view === "setup") { showPlace(); updateProgress(); }
  if (view === "dash") { planSig = ""; rdSig = ""; said = { level: null, at: 0 }; renderAlerts(); renderDash({ chart: true }); }
});

/* ================= views ================= */
let view = null;

function show(name) {
  const swap = () => {
    $("view-setup").hidden = name !== "setup";
    $("view-dash").hidden = name !== "dash";
    $("status").hidden = name !== "dash" || !dash?.r;
    $("edit-btn").hidden = name !== "dash" || DEMO;
    $("demo-link").hidden = name !== "setup" || DEMO;
    $("own-link").hidden = !DEMO;
    $("head-demo").hidden = !DEMO;
    view = name;
    scrollTo({ top: 0, behavior: "instant" });
  };
  if (view && document.startViewTransition && !reduceMotion()) document.startViewTransition(swap);
  else swap();
}

const onScroll = () => root.toggleAttribute("data-scrolled", scrollY > 24);
addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ================= setup ================= */
const form = $("setup-form");
const zipInput = $("zip");
const zipMsg = $("zip-msg");
let place = null;        // { lat, lon, placeName, zip } once we know where the home is
let zipLookup = null;    // { zip, promise } for the lookup in progress
let zipError = null;     // "notFound" | "network" from the last failed lookup

const pad = (n) => String(n).padStart(2, "0");
function toLocalInput(unixS) {
  const d = new Date(unixS * 1000);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}
function fromLocalInput(value) {
  const ms = new Date(value).getTime(); // "YYYY-MM-DDTHH:MM" is read as local time
  return Number.isFinite(ms) ? Math.floor(ms / 1000) : null;
}

// Text that follows the language toggle while it's on screen (applyStrings refills data-i18n).
function tNode(key) {
  const span = el("span", "", t(key));
  span.dataset.i18n = key;
  return span;
}
function setMsg(kind, content, icon) {
  zipMsg.className = `place-msg ${kind}`;
  zipMsg.innerHTML = icon ? svg(icon) : "";
  zipMsg.append(content);
}

function showPlace() {
  const name = place ? place.placeName || t("setup.yourLocation") : "";
  $("dock-place").textContent = name;
  if (place) setMsg("ok", name, ICON.ok);
  else if (zipError && isZip(zipInput.value)) setMsg("bad", tNode(zipError === "network" ? "err.zipNetwork" : "err.zipNotFound"), ICON.error);
}

function startLookup(zip) {
  zipError = null;
  setMsg("", tNode("setup.looking"));
  const promise = lookupZip(zip)
    .then((res) => { if (zipInput.value === zip) place = { ...res, zip }; })
    .catch((e) => { if (zipInput.value === zip) { place = null; zipError = e.code || "notFound"; } })
    .finally(() => { if (zipInput.value === zip) { showPlace(); updateProgress(); } });
  zipLookup = { zip, promise };
  return promise;
}

zipInput.addEventListener("input", () => {
  const digits = zipInput.value.replace(/\D/g, "").slice(0, 5);
  if (digits !== zipInput.value) zipInput.value = digits;
  zipInput.removeAttribute("aria-invalid");
  if (place?.zip && place.zip !== digits) place = null;
  if (isZip(digits) && place?.zip !== digits) startLookup(digits);
  else if (!isZip(digits) && !place) { zipError = null; zipMsg.textContent = ""; $("dock-place").textContent = ""; }
  updateProgress();
});

$("geo-btn").addEventListener("click", () => {
  setMsg("", tNode("setup.locating"));
  myLocation()
    .then(({ lat, lon }) => {
      place = { lat, lon, placeName: null, zip: null };
      zipInput.value = "";
      zipInput.removeAttribute("aria-invalid");
      zipError = null;
    })
    .catch(() => setMsg("bad", tNode("err.geo"), ICON.error))
    .finally(() => { if (place) showPlace(); updateProgress(); });
});

// power out / preparing: the "when" and "inside now" questions only apply during an outage
function syncMode() {
  const outage = form.mode.value === "outage";
  form.querySelectorAll("[data-outage-only]").forEach((q) => { q.hidden = !outage; });
}
form.querySelectorAll('input[name="mode"]').forEach((r) => r.addEventListener("change", () => { syncMode(); updateProgress(); }));

function syncSince() {
  const other = form.since.value === "other";
  $("since-at-field").hidden = !other;
  $("since-at").max = toLocalInput(nowS());
}
form.querySelectorAll('input[name="since"]').forEach((r) => r.addEventListener("change", syncSince));

// thermostat stepper
const setpoint = $("setpoint");
function stepSetpoint(d) {
  const v = Math.round(Number(setpoint.value));
  setpoint.value = String(Math.min(85, Math.max(50, Number.isFinite(v) ? v + d : 68)));
  updateProgress();
}
$("sp-down").addEventListener("click", () => stepSetpoint(-1));
$("sp-up").addEventListener("click", () => stepSetpoint(1));

const parseTemp = (s) => {
  const v = parseFloat(String(s).replace(",", ".").trim());
  return Number.isFinite(v) ? v : null;
};

// progress: which questions have an answer
function answered(q) {
  switch (q.dataset.q) {
    case "where": return Boolean(place);
    case "out": return true;
    case "when": return form.since.value !== "" && (form.since.value !== "other" || $("since-at").value !== "");
    case "heat": { const v = parseTemp(setpoint.value); return v !== null && v >= 50 && v <= 85; }
    case "inside": { const v = parseTemp($("measured").value); return v !== null && v >= 20 && v <= 90; }
    case "home": return form.home.value !== "";
    case "who": return [...form.querySelectorAll(".choices input[type=checkbox]")].some((c) => c.checked);
    default: return false;
  }
}
function updateProgress() {
  const qs = [...form.querySelectorAll(".setup-q")].filter((q) => !q.hidden);
  const bar = $("progress");
  if (bar.children.length !== qs.length) bar.replaceChildren(...qs.map(() => el("li")));
  let n = 0;
  qs.forEach((q, i) => {
    const done = answered(q);
    q.classList.toggle("is-done", done);
    bar.children[i].classList.toggle("done", done);
    if (done) n++;
  });
  $("progress-text").textContent = t("setup.progress", { n, total: qs.length });
}
form.addEventListener("input", updateProgress);
form.addEventListener("change", updateProgress);

function fillSetup(s) {
  place = null; zipError = null;
  zipMsg.textContent = "";
  if (s) {
    zipInput.value = s.zip || "";
    if (Number.isFinite(s.lat)) place = { lat: s.lat, lon: s.lon, placeName: s.placeName, zip: s.zip || null };
    form.querySelector(`input[name="mode"][value="${s.mode === "prepare" ? "prepare" : "outage"}"]`).checked = true;
    if (s.mode === "outage" && Number.isFinite(s.outageStart)) {
      form.querySelector('input[name="since"][value="other"]').checked = true;
      $("since-at").value = toLocalInput(s.outageStart);
    }
    setpoint.value = String(s.setpointF ?? 68);
    const home = form.querySelector(`input[name="home"][value="${s.homeType}"]`);
    if (home) home.checked = true;
    for (const k of ["older", "baby", "medical", "insulin", "pets"]) form.elements[k].checked = Boolean(s.household?.[k]);
  }
  $("measured").value = "";
  const btn = $("submit-btn");
  btn.dataset.i18n = s ? "setup.update" : "setup.submit";
  btn.textContent = t(btn.dataset.i18n);
  syncMode(); syncSince(); showPlace(); updateProgress();
}

function showError(id, input, key) {
  const p = $(id);
  p.hidden = false;
  p.innerHTML = svg(ICON.error);
  p.append(tNode(key));
  input?.setAttribute("aria-invalid", "true");
}
function clearErrors() {
  for (const id of ["since-err", "sp-err", "in-err"]) $(id).hidden = true;
  form.querySelectorAll("[aria-invalid]").forEach((i) => i.removeAttribute("aria-invalid"));
}

function setBusy(busy) {
  const btn = $("submit-btn");
  btn.toggleAttribute("disabled", busy);
  btn.setAttribute("aria-busy", String(busy));
  btn.textContent = t(busy ? "setup.working" : btn.dataset.i18n);
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  clearErrors();
  const now = nowS();
  const invalid = [];

  // 1. where
  const zip = zipInput.value.trim();
  if (isZip(zip) && place?.zip !== zip) {
    setBusy(true);
    await (zipLookup?.zip === zip ? zipLookup.promise : startLookup(zip));
    setBusy(false);
  }
  if (!place) {
    setMsg("bad", tNode(!isZip(zip) ? "err.zip" : zipError === "network" ? "err.zipNetwork" : "err.zipNotFound"), ICON.error);
    zipInput.setAttribute("aria-invalid", "true");
    invalid.push(zipInput);
  }

  // 2-3. outage, and when it started
  const mode = form.mode.value === "prepare" ? "prepare" : "outage";
  let outageStart = null;
  const measuredRaw = $("measured").value.trim();
  const measured = parseTemp(measuredRaw);
  if (mode === "outage") {
    const since = form.since.value;
    if (since === "other") outageStart = fromLocalInput($("since-at").value);
    else if (since !== "") outageStart = now - Number(since) * H;
    const firstChip = form.querySelector('input[name="since"]');
    if (outageStart === null) { showError("since-err", null, "err.since"); invalid.push(since === "other" ? $("since-at") : firstChip); }
    else if (outageStart > now + 60) { showError("since-err", $("since-at"), "err.sinceFuture"); invalid.push($("since-at")); }
    else if (now - outageStart > 72 * H && measured === null) {
      showError("since-err", $("since-at"), "err.sinceOld");
      showError("in-err", $("measured"), "err.sinceOld");
      invalid.push($("measured"));
    }
    outageStart = outageStart !== null ? Math.min(outageStart, now) : null;
  }

  // 4. thermostat
  const setpointF = parseTemp(setpoint.value);
  if (setpointF === null || setpointF < 50 || setpointF > 85) { showError("sp-err", setpoint, "err.setpoint"); invalid.push(setpoint); }

  // 5. inside now (optional)
  if (mode === "outage" && measuredRaw && (measured === null || measured < 20 || measured > 90)) {
    showError("in-err", $("measured"), "err.measured");
    invalid.push($("measured"));
  }

  if (invalid.length) { invalid[0].focus(); return; }

  const setup = {
    zip: place.zip, lat: place.lat, lon: place.lon, placeName: place.placeName,
    mode, outageStart, setpointF: Math.round(setpointF),
    homeType: form.home.value || "older",
    household: Object.fromEntries(["older", "baby", "medical", "insulin", "pets"].map((k) => [k, form.elements[k].checked])),
  };

  // Readings belong to one outage: start fresh when the outage start changes.
  const prev = load("setup");
  let readings = load("readings", []);
  if (!Array.isArray(readings) || !prev || prev.outageStart !== setup.outageStart || mode !== "outage") readings = [];
  if (mode === "outage" && measured !== null) readings.push({ t: now, tempF: Math.round(measured * 10) / 10, source: "manual" });
  save("readings", readings);
  save("setup", setup);
  startDashboard();
  $("main").focus({ preventScroll: true }); // the button that was focused is now hidden
});

/* ================= dashboard ================= */
let dash = null;       // { demo, setup, series, fetchedAt, offline, failed, alerts, r }
let ticker = null;
let lastChartAt = 0;
let lastParts = null;
let refreshing = false;

$("edit-btn").addEventListener("click", () => {
  clearInterval(ticker);
  fillSetup(load("setup"));
  show("setup");
  $("main").focus({ preventScroll: true });
});
$("retry-btn").addEventListener("click", () => { dash.failed = false; renderDash(); loadForecast(); });

function startDashboard() {
  clearInterval(ticker);
  lastChartAt = 0; lastParts = null; planSig = ""; rdSig = "";
  if (DEMO) {
    const base = demoInput(nowS()); // the demo outage start is fixed when the page opens
    dash = {
      demo: true, series: base.outdoor, fetchedAt: null, offline: false, alerts: [], readings: [], planDone: [],
      setup: { mode: "outage", outageStart: base.outageStart, setpointF: base.setpointF, homeType: base.homeType, household: base.household, placeName: null },
    };
    show("dash");
    renderDash({ chart: true });
    startTicking();
    return;
  }
  dash = { demo: false, setup: load("setup"), series: null, alerts: [] };
  show("dash");
  renderLoading();
  loadForecast();
}

async function loadForecast() {
  const d = dash; // if the home is edited while we wait, the late answer is ignored
  const { lat, lon } = d.setup;
  refreshing = true;
  try {
    const f = await getForecast(lat, lon, nowS());
    if (dash !== d) return;
    Object.assign(d, { series: f.series, fetchedAt: f.fetchedAt, offline: f.offline, failed: false });
  } catch {
    if (dash !== d) return;
    if (d.series?.[d.series.length - 1].t > nowS()) d.offline = true; // keep using the one we have
    else { d.series = null; d.failed = true; } // renderDash shows the last saved countdown, or the error message
  } finally {
    if (dash === d) refreshing = false;
  }
  renderDash({ chart: true });
  startTicking();
  if (d.series && !d.offline) coldAlerts(lat, lon).then((a) => { d.alerts = a; if (dash === d) renderAlerts(); });
}

function startTicking() {
  clearInterval(ticker);
  ticker = setInterval(tick, 30_000);
}
function tick() {
  if (!dash || view !== "dash") return;
  if (dash.series || dash.failed) renderDash();
  // keep the forecast fresh (it's cached for 30 minutes), and try again after a failure
  if (!dash.demo && !refreshing && navigator.onLine !== false && (!dash.series || nowS() - dash.fetchedAt > 30 * 60)) loadForecast();
}
addEventListener("online", tick); // the connection came back: update right away
document.addEventListener("visibilitychange", () => { if (!document.hidden && view === "dash") tick(); });

function setMeta() {
  const s = dash.setup;
  const meta = $("cd-meta");
  meta.replaceChildren();
  if (dash.demo) meta.append(el("span", "demo-tag", t("widget.demo")));
  meta.append(el("span", "", dash.demo ? t("dash.demoPlace") : s.placeName || t("setup.yourLocation")));
  if (s.mode === "outage" && Number.isFinite(s.outageStart)) {
    const [before, after] = aroundTime("dash.since", formatClock(s.outageStart, nowS()));
    const span = el("span", "", before);
    span.append(el("span", "num", formatClock(s.outageStart, nowS())), after);
    meta.append(span);
  } else {
    meta.append(el("span", "", t("dash.preparing")));
  }
}

function renderLoading() {
  dash.r = null;
  setMeta();
  $("cd-label").hidden = false;
  $("status").hidden = true;
  $("cd").className = "night-panel on-night";
  $("cd-label").textContent = t("dash.loading");
  $("cd-number").hidden = true;
  $("cd-big").hidden = true;
  $("cd-lines").replaceChildren();
  $("cd-offline").hidden = true;
  $("cd-error").hidden = true;
  $("leave-card").hidden = true;
  $("dash-body").hidden = true;
}

function renderError() {
  renderLoading();
  $("cd-label").textContent = t("dash.error"); // still names the section for screen readers
  $("cd-label").hidden = true;
  const big = $("cd-big");
  big.hidden = false;
  big.textContent = t("dash.error");
  $("cd-lines").replaceChildren(el("p", "", t("dash.errorSub")));
  $("cd-error").hidden = false;
}

/* The last countdown is saved so it can still be shown when there is no forecast at all. It only
   counts for the same answers: a different home or outage start must not reuse it. */
const answersKey = (s) => JSON.stringify([s.lat, s.lon, s.mode, s.outageStart, s.setpointF, s.homeType, s.household]);
function saveLast(r, s, now) {
  save("last", {
    savedAt: now, answers: answersKey(s), line: r.line, nowTempF: r.nowTempF,
    hoursTo: { line: r.hoursTo.line, moderate: r.hoursTo.moderate, severe: r.hoursTo.severe },
    leaveByH: r.leaveByH, belowFreezingSoon: r.belowFreezingSoon, mildWeather: r.mildWeather, minOutdoorF: r.minOutdoorF,
  });
}
function loadLast(s, now) {
  const saved = load("last");
  return saved?.answers === answersKey(s) ? resultFromSaved(saved, { now, mode: s.mode, household: s.household }) : null;
}

/* Screen readers: the number changes every minute, which would be exhausting to hear. One hidden
   line is announced only when the status level changes, or every 15 minutes. */
let said = { level: null, at: 0 };
function announce(r, now) {
  if (view !== "dash" || (r.level === said.level && now - said.at < 15 * 60)) return;
  const live = $("cd-live");
  const status = t(`level.${r.level}`);
  const h = r.hoursTo.line;
  live.setAttribute("aria-live", r.level === "act" && said.level !== null && said.level !== "act" ? "assertive" : "polite");
  live.textContent = r.mildWeather ? t("dash.mild")
    : h === 0 ? `${status}. ${belowText(r)}`
    : `${status}. ${$("cd-label").textContent}: ${h === null ? t("dur.long") : formatDuration(h)}.`;
  said = { level: r.level, at: now };
}

function setNumber(hours) {
  const num = $("cd-number");
  num.hidden = false;
  if (hours === null) {
    num.classList.add("long");
    num.textContent = t("dash.long");
    lastParts = null;
    return;
  }
  const { h, min } = splitDuration(hours);
  const vals = h === 0 ? [min] : [h, min];
  const units = h === 0 ? [t("dur.min")] : [t("dur.h"), t("dur.min")];
  if (num.classList.contains("long") || num.querySelectorAll(".part").length !== vals.length) {
    num.classList.remove("long");
    num.replaceChildren(...vals.flatMap((v, i) => [el("span", "part", String(v)), el("span", "u", units[i])]));
    lastParts = vals;
    return;
  }
  const parts = num.querySelectorAll(".part");
  num.querySelectorAll(".u").forEach((u, i) => { u.textContent = units[i]; });
  vals.forEach((v, i) => {
    if (parts[i].textContent === String(v)) return;
    parts[i].textContent = String(v);
    if (lastParts) { parts[i].classList.remove("swap"); void parts[i].offsetWidth; parts[i].classList.add("swap"); }
  });
  lastParts = vals;
}

function renderDash({ chart = false } = {}) {
  if (!dash) return;
  if (!dash.series && !dash.failed) { renderLoading(); return; }
  const now = nowS();
  const s = dash.setup;
  let r = null;
  try {
    r = dash.series
      ? estimate({
        now, mode: s.mode, outageStart: s.outageStart, setpointF: s.setpointF,
        measured: s.mode === "outage" ? getReadings() : [],
        homeType: s.homeType, household: s.household, outdoor: dash.series,
      })
      : loadLast(s, now);
  } catch { /* shown as an error below */ }
  if (!r) { renderError(); return; }
  dash.r = r;
  const hours = r.hoursTo.line;
  const level = r.level;
  const line = r.line;

  // level: header chip + panel class (colors only change, 400ms)
  const chip = $("status");
  chip.hidden = view !== "dash";
  chip.className = `status-chip ${CHIP[level]}`;
  chip.querySelector("svg").innerHTML = ICON[level];
  const word = t(`level.${level}`);
  if (chip.querySelector(".lvl").textContent !== word) chip.querySelector(".lvl").textContent = word;
  $("cd").className = `night-panel on-night ${PANEL[level]}`;

  setMeta();
  $("cd-error").hidden = !r.fromSaved;
  $("cd-label").hidden = false;
  $("cd-label").textContent = t(s.mode === "prepare" ? "dash.labelPrepare" : "dash.label", { line });

  // the countdown itself
  const lines = [];
  const big = $("cd-big");
  const temp = Math.round(r.nowTempF);
  const inside = el("p");
  if (r.fromSaved) {
    const [before, after] = aroundTime("dash.savedAt", formatClock(r.savedAt, now));
    inside.append(before, el("span", "num", formatClock(r.savedAt, now)), after);
  } else {
    const [before, after] = t(`dash.inside.${r.nowSource}`, { temp: "\u0000" }).split("\u0000");
    inside.append(before, el("span", "num", `${temp}`), after);
  }
  if (r.mildWeather) {
    $("cd-number").hidden = true;
    big.hidden = false;
    big.textContent = t("dash.mild");
    lines.push(el("p", "", t("dash.mildSub", { temp: Math.round(r.minOutdoorF) })));
  } else if (hours === 0) {
    $("cd-number").hidden = true;
    big.hidden = false;
    big.textContent = belowText(r);
    lines.push(inside);
  } else {
    big.hidden = true;
    setNumber(hours);
    if (hours !== null) {
      const around = el("p");
      const [b1, a1] = aroundTime("dash.around", formatClock(now + hours * H, now));
      around.append(b1, el("span", "num", formatClock(now + hours * H, now)), a1);
      lines.push(around);
      const [fast, slow] = r.hoursToRange?.line ?? [null, null];
      if (fast !== null) {
        lines.push(el("p", "", t("dash.range", { from: formatDuration(fast), to: slow === null ? t("dur.long") : formatDuration(slow) })));
      }
    }
    lines.push(inside);
  }
  $("cd-lines").replaceChildren(...lines);

  // offline notice
  const off = $("cd-offline");
  off.hidden = !dash.offline && !r.fromSaved;
  if (!off.hidden) {
    const text = r.fromSaved ? t("dash.offlineLast") : t("dash.offline", { time: formatClock(dash.fetchedAt, now) });
    if (off.textContent !== text) { off.innerHTML = svg(ICON.offline); off.append(el("span", "", text)); }
  }

  // the lit window: what to do
  const card = $("leave-card");
  card.hidden = r.mildWeather;
  if (!r.mildWeather) {
    const leave = isVulnerable(s.household) && r.leaveByH !== null;
    $("lc-kicker").textContent = t(`lc.kicker.${level}`, { line });
    $("lc-title").textContent = leave
      ? (r.leaveByH < 1 / 60 ? t("lc.leaveNow") : t("lc.leaveBy", { time: formatClock(now + r.leaveByH * H, now) }))
      : t(`lc.title.${level}`);
    $("lc-text").textContent = t(leave ? "lc.leaveText" : "lc.text");
  }

  // the temperature lines table (64°F only matters when someone at higher risk is home)
  const lineRows = line === 64 ? [[64, hours], [50, r.hoursTo.moderate], [40, r.hoursTo.severe]] : [[50, r.hoursTo.moderate], [40, r.hoursTo.severe]];
  const rows = lineRows.map(([v, h]) => {
    const tr = el("tr");
    const th = el("th");
    th.scope = "row";
    th.append(el("span", "num", `${v}°F`), t(`lines.${v}`));
    tr.append(th, el("td", "", h === null ? t("lines.never") : h === 0 ? t("lines.now") : formatClock(now + h * H, now)));
    return tr;
  });
  $("lines-body").replaceChildren(...rows);
  $("cd-why").textContent = t(line === 64 ? "chart.why64" : "chart.why50");
  $("credit-real").hidden = dash.demo;
  $("credit-demo").hidden = !dash.demo;
  $("key-readings").hidden = !r.readings.length;

  // the chart: redrawn on load, on language change, and every 5 minutes (it needs a forecast)
  $("dash-body").hidden = false;
  $("chart-card").hidden = Boolean(r.fromSaved);
  if (r.fromSaved) $("readings").hidden = true;
  if (r.fromSaved) lastChartAt = 0;
  else if (chart || now - lastChartAt >= 300) {
    lastChartAt = now;
    const c = renderChart({ r, now, outdoor: dash.series, readings: r.readings, setpointF: r.anchor.tempF });
    $("chart").innerHTML = c.svg + c.table;
    $("chart").querySelectorAll(".past").forEach((p) => p.style.setProperty("--len", Math.ceil(p.getTotalLength()) + 1));
    revealChart();
  }

  renderPlan(r, now);
  if (!r.fromSaved) renderReadings(r);
  renderCheckin();
  announce(r, now);
  $("card-link").href = `./card.html?lang=${getLang()}`;

  // remember the last result, for offline display later
  if (!dash.demo && !r.fromSaved) saveLast(r, s, now);
}

let chartObserver = null;
function revealChart() {
  const card = $("chart-card");
  if (card.classList.contains("is-in")) return;
  if (reduceMotion() || !("IntersectionObserver" in window)) { card.classList.add("is-in"); return; }
  chartObserver?.disconnect();
  chartObserver = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) { card.classList.add("is-in"); chartObserver.disconnect(); }
  }, { threshold: 0.2 });
  chartObserver.observe(card);
}

function renderAlerts() {
  const box = $("cd-alerts");
  box.replaceChildren(...dash.alerts.slice(0, 2).map((a) => {
    const div = el("div", "cd-alert");
    div.innerHTML = svg(ICON.warning);
    const body = el("span");
    const title = el("span");
    const event = el("b", "", a.event);
    event.lang = "en"; // the Weather Service writes its alerts in English
    title.append(event, ` ${t("dash.alertFrom")}`);
    if (a.headline) {
      const details = el("details");
      const summary = el("summary");
      summary.append(title);
      const headline = el("p", "", a.headline);
      headline.lang = "en";
      details.append(summary, headline);
      body.append(details);
    } else {
      body.append(title);
    }
    div.append(body);
    return div;
  }));
}

/* ================= the plan (js/plan.js decides what and when; this draws it) ================= */
// Which steps are ticked off, per outage, so a new outage starts with a fresh list.
const planKey = () => String(dash.setup.mode === "outage" ? dash.setup.outageStart : "prepare");
function planDone() {
  if (dash.demo) return dash.planDone || [];
  const all = load("plan-done", {});
  return Array.isArray(all?.[planKey()]) ? all[planKey()] : [];
}
function setDone(id, on) {
  const ids = new Set(planDone());
  if (on) ids.add(id); else ids.delete(id);
  if (dash.demo) { dash.planDone = [...ids]; return; }
  save("plan-done", { [planKey()]: [...ids] }); // only the current outage is kept
}

let planSig = "";
function renderPlan(r, now) {
  const s = dash.setup;
  const groups = groupPlan(buildPlan(r, { household: s.household, mode: s.mode, outageStart: s.outageStart, now }));
  const clock = (atH) => formatClock(now + atH * H, now);
  // Rebuild only when the steps or their clock times change, so ticking boxes and keyboard
  // focus aren't disturbed every 30 seconds. The "in about ..." text is refreshed in place.
  const sig = getLang() + JSON.stringify(groups.map((g) => [g.kind, clock(g.atH), g.items.map((i) => [i.id, clock(i.atH)])]));
  if (sig !== planSig) {
    planSig = sig;
    const done = new Set(planDone());
    $("plan").replaceChildren(...groups.map((g) => {
      const li = el("li", `tl-group${g.kind === "now" ? " is-now" : ""}`);
      const when = el("p", "tl-when");
      if (g.kind === "now") when.append(t("plan.now"));
      else if (g.kind === "later") when.append(t("plan.later"), " ", el("span", "rel", t("plan.laterSub")));
      else {
        const rel = el("span", "rel");
        rel.dataset.atH = String(g.atH);
        rel.dataset.at = String(now + g.atH * H);
        when.append(t("plan.by", { time: clock(g.atH) }), " ", rel);
      }
      const ul = el("ul", "plan-list");
      for (const item of g.items) {
        const row = el("li", `plan-item ${{ danger: "danger", warn: "warn", watch: "watch", info: "" }[item.level]}`.trim());
        const box = el("input");
        box.type = "checkbox";
        box.id = `p-${item.id}`;
        box.checked = done.has(item.id);
        box.addEventListener("change", () => setDone(item.id, box.checked));
        const label = el("label");
        label.htmlFor = box.id;
        if (item.level === "danger") {
          const tag = el("span", "tag urgent");
          tag.innerHTML = svg(ICON.warning);
          tag.append(t("plan.urgent"));
          label.append(tag);
        }
        if (g.kind === "later") label.append(el("span", "when", clock(item.atH)), " ");
        const text = t(item.textKey);
        const m = text.match(/^(.+?[.:])\s([\s\S]*)$/); // first sentence in bold
        label.append(el("span", "lead", m ? m[1] : text));
        if (m) label.append(" ", m[2]);
        row.append(box, label);
        ul.append(row);
      }
      li.append(when, ul);
      return li;
    }));
  }
  $("plan").querySelectorAll(".rel[data-at]").forEach((rel) => {
    rel.textContent = t("plan.in", { duration: formatDuration(Math.max(0, (Number(rel.dataset.at) - now) / H)) });
  });
}

/* ================= readings: "Make it more accurate" ================= */
function getReadings() {
  if (dash.demo) return dash.readings || [];
  const list = load("readings", []);
  return Array.isArray(list) ? list.filter((x) => Number.isFinite(x?.t) && Number.isFinite(x?.tempF)) : [];
}
function setReadings(list) {
  if (dash.demo) dash.readings = list;
  else save("readings", list);
}

$("rd-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = $("rd-input");
  const v = parseTemp(input.value);
  if (v === null || v < 20 || v > 90) {
    showError("rd-err", input, "err.measured");
    input.focus();
    return;
  }
  $("rd-err").hidden = true;
  input.removeAttribute("aria-invalid");
  setReadings([...getReadings(), { t: nowS(), tempF: Math.round(v * 10) / 10, source: "manual" }]);
  input.value = "";
  rdSig = "";
  renderDash({ chart: true });
});

let rdSig = "";
function renderReadings(r) {
  const s = dash.setup;
  $("readings").hidden = s.mode !== "outage";
  if (s.mode !== "outage") return;
  const list = getReadings().sort((a, b) => a.t - b.t);
  const now = nowS();

  // what we learned (PLAN 10.4)
  const learned = $("rd-learned");
  if (r.tauSource === "preset") {
    learned.textContent = t("tau.preset");
  } else {
    const speed = r.tau < r.tauPreset * 0.9 ? "tau.faster" : r.tau > r.tauPreset * 1.1 ? "tau.slower" : "tau.same";
    const [before, after] = t(r.tauSource === "fittedMany" ? "tau.learned" : "tau.learnedOne", { speed: "\u0000", home: t(`home.${s.homeType}`) }).split("\u0000");
    learned.replaceChildren(before, el("b", "", t(speed)), after);
    if (r.tauSource === "fittedMany") learned.append(" ", t("tau.fromN", { n: r.readings.length }));
  }

  // a reading warmer than the thermostat setting
  const warm = $("rd-warm");
  const latest = list[list.length - 1];
  warm.hidden = !(latest && latest.tempF > s.setpointF);
  if (!warm.hidden) { warm.innerHTML = svg(ICON.warning); warm.append(el("span", "", t("rd.warm"))); }

  renderSensor();
  const sig = getLang() + JSON.stringify(list.map((x) => [x.t, x.tempF, x.source, formatClock(x.t, now)]));
  if (sig === rdSig) return;
  rdSig = sig;
  // newest first; a sensor adds one every 5 minutes, so only the latest 5 are shown until asked
  const items = list.slice().reverse().map((x) => {
    const li = el("li");
    const time = formatClock(x.t, now);
    const btn = el("button", "", "\u00d7");
    btn.type = "button";
    btn.setAttribute("aria-label", t("rd.remove", { time }));
    btn.addEventListener("click", () => {
      setReadings(getReadings().filter((y) => !(y.t === x.t && y.tempF === x.tempF)));
      rdSig = "";
      renderDash({ chart: true });
      $("rd-input").focus();
    });
    const when = el("span", "num", time);
    if (x.source === "sensor") when.append(" ", el("span", "rd-src", t("rd.sensor")));
    li.append(when, el("span", "num", `${x.tempF.toFixed(1)}°F`), btn);
    return li;
  });
  const list5 = el("ul", "readings");
  list5.setAttribute("aria-label", t("rd.list"));
  list5.append(...items.slice(0, 5));
  const box = $("rd-list");
  const wasOpen = Boolean(box.querySelector("details")?.open);
  box.replaceChildren(list5);
  if (items.length > 5) {
    const more = el("details", "rd-more");
    more.open = wasOpen;
    const rest = el("ul", "readings");
    rest.append(...items.slice(5));
    more.append(el("summary", "", t("rd.showAll", { n: items.length })), rest);
    box.append(more);
  }
}

/* ================= USB sensor, and the demo's simulated sensor (js/sensor.js) ================= */
let sensor = null;      // { disconnect } while a board is connected
let sensorState = null; // what the status line says: { kind, tempF, t }
let sim = null;         // { step, timer, done } while the demo simulation runs

function renderSensor() {
  const serial = "serial" in navigator;
  $("sensor-connect").hidden = !serial || Boolean(sensor) || Boolean(sim);
  $("sensor-stop").hidden = !sensor;
  $("sensor-help").hidden = serial;
  $("sim-btn").hidden = !dash?.demo || Boolean(sim);
  $("sim-reset").hidden = !sim?.done;
  $("sim-banner").hidden = !sim || sim.done;
  const s = sensorState;
  const status = $("sensor-status");
  status.hidden = !s;
  if (!s) return;
  const text = s.kind === "live" ? t("sensor.live", { temp: s.tempF.toFixed(1), time: formatClock(s.t, nowS()) }) : t(`sensor.${s.kind}`);
  // screen readers hear "connected" or "unplugged", but not a new number every 10 seconds
  status.setAttribute("aria-live", s.kind === "live" ? "off" : "polite");
  if (status.textContent !== text) status.textContent = text;
}

function addSensorReading(tempF, t) {
  sensorState = { kind: "live", tempF, t };
  if (dash?.setup.mode === "outage" && shouldStore(getReadings(), t)) {
    setReadings([...getReadings(), { t, tempF, source: "sensor" }]);
    rdSig = "";
    renderDash({ chart: true });
  }
  renderSensor();
}

$("sensor-connect").addEventListener("click", async () => {
  try {
    sensor = await connectSerial({
      onReading: (tempF) => addSensorReading(tempF, nowS()),
      onNoSensor: () => { sensorState = { kind: "noProbe" }; renderSensor(); },
      onClosed: (byUser) => {
        const hadFocus = document.activeElement === $("sensor-stop");
        sensor = null;
        sensorState = byUser ? null : { kind: "unplugged" };
        renderSensor();
        if (hadFocus || byUser) $("sensor-connect").focus();
      },
    });
    sensorState = { kind: "waiting" };
    renderSensor();
    $("sensor-stop").focus(); // the button that was pressed is now hidden
  } catch (e) {
    if (e?.name !== "NotFoundError") { sensorState = { kind: "failed" }; renderSensor(); } // NotFoundError: the picker was closed
  }
});
$("sensor-stop").addEventListener("click", () => sensor?.disconnect());

// Demo: a house that cools faster than its preset, played at 1 second = 10 minutes for 36 seconds.
$("sim-btn").addEventListener("click", () => {
  if (!dash?.demo || sim) return;
  const s = dash.setup;
  const house = { startTempF: s.setpointF, startT: s.outageStart, tauPreset: HOME_PRESETS[s.homeType], outdoor: dash.series };
  sim = { step: 0, done: false };
  sensorState = null;
  renderSensor();
  $("main").focus({ preventScroll: true }); // the button that was pressed is now hidden
  scrollTo({ top: 0, behavior: reduceMotion() ? "instant" : "smooth" }); // watch the countdown move
  sim.timer = setInterval(() => {
    sim.step += 1;
    clockOffset += SIM.stepS - 1; // plus the real second that passed = 10 minutes
    const t = nowS();
    const tempF = simulatedReading({ ...house, t });
    setReadings([...getReadings(), { t, tempF, source: "sensor" }]);
    sensorState = { kind: "live", tempF, t };
    if (sim.step >= SIM.steps) {
      clearInterval(sim.timer);
      sim.done = true;
      sensorState = { kind: "simDone" };
    }
    rdSig = "";
    renderDash({ chart: true });
  }, 1000);
});
$("sim-reset").addEventListener("click", () => location.reload());

/* ================= "I'm OK" check-ins (text from js/checkin.js) ================= */
const chk = { name: $("chk-name"), phone: $("chk-phone"), every: $("chk-every") };
{
  const c = load("contact", {}) || {};
  chk.name.value = c.name || "";
  chk.phone.value = c.phone || "";
  chk.every.value = String([2, 3, 4, 6].includes(c.everyH) ? c.everyH : 3);
}
const contact = () => ({ name: chk.name.value.trim(), phone: chk.phone.value.trim(), everyH: Number(chk.every.value) || 3 });
for (const input of Object.values(chk)) {
  input.addEventListener("input", () => { save("contact", contact()); renderCheckin(); });
  input.addEventListener("change", () => { save("contact", contact()); renderCheckin(); });
}

function currentMessage() {
  const r = dash?.r;
  const now = nowS();
  const { everyH } = contact();
  const next = formatClock(now + everyH * H, now);
  const time = formatClock(now, now);
  const h = r?.hoursTo.line;
  const counting = r && !r.fromSaved && dash.setup.mode === "outage" && !r.mildWeather && h !== null && h > 0;
  return checkinMessage(t, counting
    ? { time, temp: Math.round(r.nowTempF), left: formatDuration(h), line: r.line, next }
    : { time, next });
}

function renderCheckin() {
  [...chk.every.options].forEach((o) => { o.textContent = t("chk.hours", { n: o.value }); });
  const msg = currentMessage();
  $("chk-preview").textContent = msg;
  $("chk-sms").href = smsLink(contact().phone, msg);
}

$("chk-copy").addEventListener("click", async () => {
  const btn = $("chk-copy");
  const msg = currentMessage();
  try {
    await navigator.clipboard.writeText(msg);
  } catch {
    // no clipboard access: select the text so it can be copied by hand
    const range = document.createRange();
    range.selectNodeContents($("chk-preview"));
    getSelection().removeAllRanges();
    getSelection().addRange(range);
    return;
  }
  btn.textContent = t("chk.copied");
  setTimeout(() => { btn.textContent = t("chk.copy"); }, 2000);
});

$("chk-ics").addEventListener("click", () => {
  const { name, everyH } = contact();
  const now = nowS();
  const ics = buildIcs({
    uid: (crypto.randomUUID?.() || Math.random().toString(36).slice(2)),
    nowS: now,
    startS: now + everyH * H,
    summary: name ? t("chk.icsSummary", { name }) : t("chk.icsSummaryNoName"),
    description: t("chk.icsDesc"),
    alarm: name ? t("chk.icsAlarm", { name }) : t("chk.icsAlarmNoName"),
  });
  const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
  const a = el("a");
  a.href = url;
  a.download = "coldclock-checkin.ics";
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});

/* ================= start ================= */
if (DEMO) {
  startDashboard();
} else if (Number.isFinite(load("setup")?.lat)) {
  startDashboard();
} else {
  fillSetup(null);
  show("setup");
}

/* ================= offline (sw.js) ================= */
navigator.serviceWorker?.register("./sw.js").catch(() => { /* the app works without it, just not offline */ });
