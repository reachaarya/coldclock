// Language and formatting.
// - t("key", {vars}) looks a word up in js/strings/en.js or es.js. Missing Spanish falls back to English.
// - applyStrings() fills every element marked data-i18n="key" (text), data-i18n-aria="key"
//   (aria-label) or data-i18n-content="key" (meta tags). The HTML also carries the English text so
//   the page reads fine before JavaScript runs; test/strings.test.mjs fails if the two drift apart.
// - formatDuration / formatClock / formatNumber follow PLAN 10.1.

import en from "./strings/en.js";
import es from "./strings/es.js";
import { load, save } from "./store.js";

const TABLES = { en, es };
const LOCALES = { en: "en-US", es: "es-US" };

let lang = initialLang();

function initialLang() {
  const saved = load("lang");
  if (saved === "en" || saved === "es") return saved;
  const nav = (typeof navigator !== "undefined" && navigator.language) || "en";
  return nav.toLowerCase().startsWith("es") ? "es" : "en";
}

export function getLang() { return lang; }
export function locale() { return LOCALES[lang]; }

export function setLang(next) {
  lang = next === "es" ? "es" : "en";
  save("lang", lang);
  if (typeof document !== "undefined") {
    document.documentElement.lang = lang;
    applyStrings();
  }
}

export function t(key, vars = {}) {
  return tIn(lang, key, vars);
}

// The same lookup in a given language (the safety card prints both languages at once).
export function tIn(language, key, vars = {}) {
  const raw = (TABLES[language] ?? en)[key] ?? en[key] ?? key;
  const text = raw.replace(/\{(\w+)\}/g, (_, name) => (name in vars ? String(vars[name]) : `{${name}}`));
  // Spanish says "la 1:26" but "las 2:26"
  return language === "es" ? text.replace(/\b([Ll])as (?=1:\d)/g, "$1a ") : text;
}

export function applyStrings(root = document) {
  root.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
  root.querySelectorAll("[data-i18n-aria]").forEach((el) => el.setAttribute("aria-label", t(el.dataset.i18nAria)));
  root.querySelectorAll("[data-i18n-content]").forEach((el) => el.setAttribute("content", t(el.dataset.i18nContent)));
  const title = root.querySelector("title[data-i18n]");
  if (title) document.title = title.textContent;
}

// Hours -> { h, min } with minutes rounded (60 carries into the hour).
export function splitDuration(hours) {
  let h = Math.floor(hours);
  let min = Math.round((hours - h) * 60);
  if (min === 60) { h += 1; min = 0; }
  return { h, min };
}

// "45 min", "5 h 32 min", or "more than 3 days" past 72 h.
export function formatDuration(hours) {
  if (hours > 72) return t("dur.long");
  const { h, min } = splitDuration(Math.max(0, hours));
  if (h === 0) return `${min} ${t("dur.min")}`;
  return `${h} ${t("dur.h")} ${min} ${t("dur.min")}`;
}

// Clock time; the weekday is shown only if it isn't today. In Spanish it goes after the time,
// "12:02 a.m. (mar)", because the sentences say "antes de las {time}".
export function formatClock(unixS, nowS) {
  const d = new Date(unixS * 1000);
  const sameDay = new Date(nowS * 1000).toDateString() === d.toDateString();
  const time = { hour: "numeric", minute: "2-digit" };
  const show = (opts) => new Intl.DateTimeFormat(locale(), opts).format(d);
  if (sameDay) return show(time);
  return lang === "es" ? `${show(time)} (${show({ weekday: "short" })})` : show({ weekday: "short", ...time });
}

export function formatNumber(n) {
  return new Intl.NumberFormat(locale()).format(n);
}
