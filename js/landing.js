// Behavior for the site's static pages: the landing page (index.html), how.html and card.html.
// Small on purpose:
// 1. Words: fill the page from js/strings, and the Español / English toggle.
// 2. The live widget: runs the real estimate() on demo data and shows the countdown, a level
//    chip and a sparkline. The demo outage starts 2 h before the page opened, and the widget
//    re-runs every 30 s, so the countdown really ticks down.
// 3. Motion (all off with "reduce motion"): header turns solid after scrolling, sections fade up
//    once, the three stats count up once, the cooling curves draw themselves.
// 4. Header links glide down to their section (smooth scroll), move keyboard focus there, and
//    the link for the section on screen is highlighted.
// 5. Safety card page only: each printed page is filled in its own language, "Print", and
//    "Both languages" (English front, Spanish back). card.html?lang=es opens in Spanish.
// 6. Offline: registers the service worker (sw.js), so the site opens again with no internet.

import { estimate } from "./estimate.js";
import { demoInput } from "./demo.js";
import { t, tIn, getLang, setLang, applyStrings, splitDuration, formatDuration, formatClock, formatNumber } from "./i18n.js";

const root = document.documentElement;
root.classList.add("js");
const reduceMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches || root.classList.contains("lite");
const nowS = () => Math.floor(Date.now() / 1000);

/* ---------- 1. words ---------- */
const askedLang = new URLSearchParams(location.search).get("lang");
if (askedLang === "en" || askedLang === "es") setLang(askedLang);
const toggle = document.getElementById("lang-toggle");
const syncToggle = () => { if (toggle) toggle.lang = getLang() === "en" ? "es" : "en"; };
root.lang = getLang();
applyStrings();
syncToggle();
toggle?.addEventListener("click", () => {
  setLang(getLang() === "en" ? "es" : "en");
  syncToggle();
  renderWidget();
  renderCard();
  document.querySelectorAll("[data-count]").forEach((el) => { el.textContent = formatCount(el, 1); });
});

/* ---------- 2. live widget ---------- */
const ICONS = {
  calm: '<path d="M5 12l5 5 9-10"/>',
  watch: '<circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16v.5"/>',
  warning: '<path d="M12 4l9 16H3z"/><path d="M12 10v4M12 17v.5"/>',
  act: '<path d="M8 3h8l5 5v8l-5 5H8l-5-5V8z"/><path d="M12 8v5M12 16v.5"/>',
};
const CHIP_CLASS = { calm: "calm", watch: "watch", warning: "warn", act: "act" };

const widget = document.getElementById("widget");
const demoBase = demoInput(nowS()); // fixed outage start + forecast for this visit
let lastParts = null;

function sparkPath(points, line, nowT) {
  // indoor temperature over the next 24 h, scaled into the 300 x 64 sparkline box
  const pts = points.filter((p) => p.t <= nowT + 24 * 3600);
  const temps = pts.map((p) => p.tempF);
  const hi = Math.max(...temps, line + 2) + 1;
  const lo = Math.min(...temps, line - 6) - 1;
  const x = (p) => ((p.t - nowT) / (24 * 3600)) * 300;
  const y = (v) => 4 + ((hi - v) / (hi - lo)) * 56;
  const d = pts.map((p, i) => `${i ? "L" : "M"}${x(p).toFixed(1)} ${y(p.tempF).toFixed(1)}`).join("");
  return { d, lineY: y(line), x, y };
}

function renderWidget() {
  if (!widget) return;
  const now = nowS();
  const r = estimate({ ...demoBase, now });
  const hours = r.hoursTo.line;
  const below = hours === 0;
  const level = r.level;

  const chip = widget.querySelector(".status-chip");
  chip.className = `status-chip ${CHIP_CLASS[level]}`;
  chip.querySelector("svg").innerHTML = ICONS[level];
  chip.querySelector(".lvl").textContent = t(`level.${level}`);

  const num = widget.querySelector(".window-num");
  num.hidden = below || hours === null;
  if (!num.hidden) {
    const { h, min } = splitDuration(hours);
    const parts = num.querySelectorAll(".part");
    [h, min].forEach((v, i) => {
      if (parts[i].textContent !== String(v)) {
        parts[i].textContent = String(v);
        if (lastParts) { parts[i].classList.remove("swap"); void parts[i].offsetWidth; parts[i].classList.add("swap"); }
      }
    });
    lastParts = [h, min];
  }

  const temp = Math.round(r.nowTempF);
  widget.querySelector(".window-sub").textContent = below ? t("widget.below", { line: r.line }) : t("widget.until", { line: r.line });
  widget.querySelector(".window-meta").textContent = below || hours === null
    ? t("widget.metaBelow", { temp })
    : t("widget.meta", { time: formatClock(now + hours * 3600, now), temp });
  widget.setAttribute("aria-label", below
    ? t("widget.ariaBelow", { line: r.line })
    : t("widget.aria", { duration: formatDuration(hours ?? 99), line: r.line }));

  const s = sparkPath(r.points, r.line, now);
  const svg = widget.querySelector(".window-spark");
  svg.querySelector(".in").setAttribute("d", s.d);
  const th = svg.querySelector(".th");
  th.setAttribute("y1", s.lineY.toFixed(1)); th.setAttribute("y2", s.lineY.toFixed(1));
  const dot = svg.querySelector(".dot");
  dot.style.display = hours ? "" : "none";
  if (hours) { dot.setAttribute("cx", s.x({ t: now + hours * 3600 }).toFixed(1)); dot.setAttribute("cy", s.lineY.toFixed(1)); }
  const path = svg.querySelector(".in");
  path.style.setProperty("--len", Math.ceil(path.getTotalLength()) + 1);
}
renderWidget();
setInterval(renderWidget, 30_000);

/* ---------- 3. motion ---------- */
const onScroll = () => root.toggleAttribute("data-scrolled", scrollY > 24);
addEventListener("scroll", onScroll, { passive: true });
onScroll();

document.querySelectorAll(".curve").forEach((p) => p.style.setProperty("--len", Math.ceil(p.getTotalLength()) + 1));
widget?.querySelector(".in")?.addEventListener("transitionend", () => widget.classList.add("drawn"), { once: true });

function formatCount(el, k) {
  return formatNumber(Math.round(Number(el.dataset.count) * k)) + (el.dataset.suffix || "");
}
function countUp(el) {
  if (reduceMotion()) { el.textContent = formatCount(el, 1); return; }
  const t0 = performance.now(), dur = 900;
  const tick = (now) => {
    const k = Math.min(1, (now - t0) / dur);
    el.textContent = formatCount(el, 1 - Math.pow(1 - k, 3));
    if (k < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

const revealTargets = document.querySelectorAll(".reveal, [data-draw]");
if (reduceMotion() || !("IntersectionObserver" in window)) {
  revealTargets.forEach((el) => el.classList.add("is-in"));
  document.querySelectorAll("[data-count]").forEach(countUp);
} else {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.classList.add("is-in");
      e.target.querySelectorAll("[data-count]").forEach(countUp);
      io.unobserve(e.target);
    }
  }, { threshold: 0.15, rootMargin: "0px 0px -8% 0px" });
  revealTargets.forEach((el) => io.observe(el));
}

/* ---------- 4. header links glide to their section ----------
   We animate the scroll ourselves (requestAnimationFrame + an ease-in-out curve) instead of
   using the browser's smooth scrollIntoView, which can be cancelled part-way when focus moves.
   Focus and the address bar are updated only after we arrive. If the person scrolls, taps or
   presses a key during the glide, we stop and let them take over. */
let glide = null; // the scroll animation in progress, if any

function stopGlide() {
  if (glide) { cancelAnimationFrame(glide.raf); glide = null; }
}
["wheel", "touchstart", "keydown", "mousedown"].forEach((type) =>
  addEventListener(type, (e) => { if (glide && !(type === "mousedown" && e.target.closest?.('a[href^="#"]'))) stopGlide(); }, { passive: true }));

function targetY(el) {
  const pad = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0; // room for the floating header
  const max = root.scrollHeight - innerHeight;
  return Math.max(0, Math.min(max, el.getBoundingClientRect().top + scrollY - pad));
}

function arrive(target, id) {
  if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
  target.focus({ preventScroll: true });
  try { if (location.hash !== `#${id}`) history.pushState(null, "", `#${id}`); } catch { /* address bar update is optional */ }
}

function glideTo(target, id) {
  stopGlide();
  const from = scrollY;
  const to = targetY(target);
  const distance = to - from;
  if (reduceMotion() || Math.abs(distance) < 2) {
    scrollTo({ top: to, behavior: "instant" });
    arrive(target, id);
    return;
  }
  // Longer trips take a little longer, between 450 and 1000 ms.
  const duration = Math.min(1000, Math.max(450, 300 + Math.abs(distance) * 0.35));
  const ease = (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2); // ease-in-out cubic
  const start = performance.now();
  const step = (now) => {
    const k = Math.min(1, (now - start) / duration);
    scrollTo({ top: from + distance * ease(k), behavior: "instant" });
    if (k < 1) { glide.raf = requestAnimationFrame(step); return; }
    glide = null;
    // Content can shift while fonts or reveals settle; land exactly on the section.
    scrollTo({ top: targetY(target), behavior: "instant" });
    arrive(target, id);
  };
  glide = { raf: requestAnimationFrame(step) };
  // If the browser isn't drawing frames (background tab), don't leave the person stranded.
  setTimeout(() => { if (glide && scrollY === from) { stopGlide(); scrollTo({ top: to, behavior: "instant" }); arrive(target, id); } }, 250);
}

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (e) => {
    const id = link.getAttribute("href").slice(1);
    const target = id && document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    glideTo(target, id);
  });
});

const navLinks = [...document.querySelectorAll(".site-nav a[href^='#']")];
const sections = navLinks.map((a) => document.getElementById(a.getAttribute("href").slice(1))).filter(Boolean);
if (sections.length && "IntersectionObserver" in window) {
  const spy = new IntersectionObserver((entries) => {
    for (const e of entries) {
      const link = navLinks.find((a) => a.getAttribute("href") === `#${e.target.id}`);
      if (!link) continue;
      if (e.isIntersecting) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    }
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach((s) => spy.observe(s));
}

/* ---------- 5. safety card page ---------- */
function renderCard() {
  const pages = document.getElementById("card-pages");
  if (!pages) return;
  // each printed page speaks its own language, whatever the screen language is
  pages.querySelectorAll("[data-card]").forEach((page) => {
    page.querySelectorAll("[data-sc]").forEach((el) => { el.textContent = tIn(page.dataset.card, el.dataset.sc); });
  });
  const both = document.getElementById("both-langs").checked;
  pages.querySelector('[data-card="en"]').hidden = !both && getLang() !== "en";
  pages.querySelector('[data-card="es"]').hidden = !both && getLang() !== "es";
}
if (document.getElementById("card-pages")) {
  document.getElementById("both-langs").addEventListener("change", renderCard);
  document.getElementById("print-btn").addEventListener("click", () => print());
  // "Back" returns to the countdown you came from (including the demo)
  const back = document.getElementById("back-link");
  try {
    const ref = new URL(document.referrer);
    if (ref.origin === location.origin && ref.pathname.endsWith("/app.html")) back.href = ref.href;
  } catch { /* no referrer: keep ./app.html */ }
  renderCard();
}

/* ---------- 6. offline: save the site on this device (sw.js) ---------- */
navigator.serviceWorker?.register("./sw.js").catch(() => { /* the site works without it, just not offline */ });
