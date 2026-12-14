// "I'm OK" check-in text, sms: link, and calendar file (PLAN 10.6).
import { test } from "node:test";
import assert from "node:assert/strict";
import en from "../js/strings/en.js";
import { checkinMessage, smsLink, buildIcs, icsDate } from "../js/checkin.js";

const t = (key, vars = {}) => en[key].replace(/\{(\w+)\}/g, (_, k) => String(vars[k]));

test("message includes the text, the temperature, and the next check-in time", () => {
  const m = checkinMessage(t, { time: "4:08 PM", temp: 69, left: "5 h 17 min", line: 64, next: "7:08 PM" });
  assert.match(m, /^I'm OK at 4:08 PM\./);
  assert.match(m, /about 69°F/);
  assert.match(m, /5 h 17 min until 64°F/);
  assert.match(m, /by 7:08 PM, please call or come check on me\.$/);
});

test("with no countdown, the short message is used", () => {
  const m = checkinMessage(t, { time: "4:08 PM", next: "7:08 PM" });
  assert.equal(m, "I'm OK at 4:08 PM. If you don't hear from me by 7:08 PM, please call or come check on me.");
});

test("sms link encodes spaces and the degree sign, and keeps only phone digits", () => {
  const link = smsLink("(214) 555-0142", "Inside 69°F now");
  assert.equal(link, "sms:2145550142?&body=Inside%2069%C2%B0F%20now");
  assert.ok(smsLink("", "hi").startsWith("sms:?&body="));
});

test("ics: CRLF lines, calendar + alarm, UTC start ending in Z", () => {
  const ics = buildIcs({ uid: "abc", nowS: 1_800_000_000, startS: 1_800_010_800, summary: 'ColdClock: text "I\'m OK" to Maria', description: "Open ColdClock, then send your check-in.", alarm: "Time to check in with Maria" });
  assert.ok(ics.startsWith("BEGIN:VCALENDAR\r\n"));
  assert.ok(ics.endsWith("END:VCALENDAR\r\n"));
  assert.ok(!/[^\r]\n/.test(ics), "every line ends with CRLF");
  assert.match(ics, /BEGIN:VALARM\r\n/);
  assert.match(ics, /DTSTART:\d{8}T\d{6}Z\r\n/);
  assert.equal(icsDate(1_800_000_000), "20270115T080000Z");
  assert.match(ics, /DESCRIPTION:Open ColdClock\\, then send your check-in\./);
});
