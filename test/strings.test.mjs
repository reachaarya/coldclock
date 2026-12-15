// Keeps the words honest: en.js and es.js have the same keys and placeholders, every key used in
// the HTML exists, and the English text written into the HTML (the no-JavaScript fallback)
// matches en.js exactly, so the two can never drift apart.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import en from "../js/strings/en.js";
import es from "../js/strings/es.js";

const PAGES = ["index.html", "app.html", "card.html", "how.html"];
const placeholders = (s) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join(",");
const decode = (s) => s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\s+/g, " ").trim();

test("en and es have exactly the same keys", () => {
  assert.deepEqual(Object.keys(es).sort(), Object.keys(en).sort());
});

test("every string has the same {placeholders} in both languages, and no empty strings", () => {
  for (const k of Object.keys(en)) {
    assert.equal(placeholders(es[k]), placeholders(en[k]), k);
    assert.ok(en[k].trim() && es[k].trim(), `empty: ${k}`);
  }
});

for (const page of PAGES) {
  const html = readFileSync(new URL(`../${page}`, import.meta.url), "utf8");

  test(`${page}: every data-i18n key exists and its fallback text matches en.js`, () => {
    const found = [...html.matchAll(/data-i18n="([^"]+)"[^>]*>([^<]*)</g)];
    assert.ok(found.length > 5);
    for (const [, key, text] of found) {
      assert.ok(key in en, `missing key ${key}`);
      assert.equal(decode(text), en[key], `text for ${key}`);
    }
  });

  test(`${page}: aria-label and meta content fallbacks match en.js`, () => {
    for (const [, attrs] of html.matchAll(/<[a-z]+([^>]*data-i18n-(?:aria|content)="[^"]+"[^>]*)>/g)) {
      const aria = attrs.match(/data-i18n-aria="([^"]+)"/);
      if (aria) {
        assert.ok(aria[1] in en, `missing key ${aria[1]}`);
        const label = attrs.match(/aria-label="([^"]*)"/);
        if (label) assert.equal(decode(label[1]), en[aria[1]], `aria for ${aria[1]}`);
      }
      const content = attrs.match(/data-i18n-content="([^"]+)"/);
      if (content) assert.equal(decode(attrs.match(/ content="([^"]*)"/)[1]), en[content[1]], `content for ${content[1]}`);
    }
  });
}

// The safety card prints each page in its own language, so its text uses data-sc="key" and the
// fallback must match that page's language table.
test("card.html: each printed page matches its own language", () => {
  const html = readFileSync(new URL("../card.html", import.meta.url), "utf8");
  const tables = { en, es };
  const pages = [...html.matchAll(/<article[^>]*data-card="(en|es)"[^>]*>([\s\S]*?)<\/article>/g)];
  assert.equal(pages.length, 2);
  for (const [, lang, body] of pages) {
    const found = [...body.matchAll(/data-sc="([^"]+)"[^>]*>([^<]*)</g)];
    assert.ok(found.length > 20);
    for (const [, key, text] of found) assert.equal(decode(text), tables[lang][key], `${lang} ${key}`);
  }
});

// Anything visible in the HTML must be translatable: text outside a data-i18n / data-sc element
// is only allowed for the brand name, units, symbols and proper names that are the same in Spanish.
const SAME_IN_BOTH = new Set(["ColdClock", "°F", "Open-Meteo.com", "English", "Español"]);
for (const page of PAGES) {
  test(`${page}: no hard-coded words`, () => {
    const html = readFileSync(new URL(`../${page}`, import.meta.url), "utf8")
      .replace(/<!--[\s\S]*?-->|<style[\s\S]*?<\/style>|<script[\s\S]*?<\/script>/g, "");
    const loose = [...html.matchAll(/<([a-z0-9]+)([^>]*)>([^<]+)/gi)]
      .filter(([, , attrs]) => !/data-(i18n|sc)="|class="window-/.test(attrs)) // window-*: the widget, filled by landing.js
      .concat([...html.matchAll(/<(\/[a-z0-9]+)()>([^<]+)/gi)])
      .map(([, , , text]) => decode(text.replace(/&[a-z]+;/g, " ")))
      .filter((text) => /\p{L}{2}/u.test(text) && !SAME_IN_BOTH.has(text));
    assert.deepEqual(loose, []);
    // the same for labels read by screen readers
    for (const [tag] of html.matchAll(/<[a-z]+[^>]*\s(?:aria-label|alt|title|placeholder)="[^"]*\p{L}{2}[^"]*"[^>]*>/gu)) {
      assert.match(tag, /data-i18n-aria=/, tag);
    }
  });
}

test("clock times: weekday only on another day, and after the time in Spanish", async () => {
  const { formatClock, setLang } = await import("../js/i18n.js");
  const at = (d, h, m) => Math.floor(new Date(2026, 11, d, h, m).getTime() / 1000);
  const plain = (s) => s.replace(/\s/g, " ").replace(/a\. m\./, "a.m."); // Node versions differ in spacing
  const now = at(14, 22, 0);
  setLang("en");
  assert.equal(plain(formatClock(at(14, 23, 5), now)), "11:05 PM");
  assert.equal(plain(formatClock(at(15, 0, 2), now)), "Tue 12:02 AM");
  setLang("es");
  assert.equal(plain(formatClock(at(15, 0, 2), now)), "12:02 a.m. (mar)");
  setLang("en");
});
