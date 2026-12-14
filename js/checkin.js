// "I'm OK" check-ins: the text message, the link that opens the phone's messages app, and a
// calendar file (.ics) that reminds you to check in again.
//
// ColdClock can't send texts by itself. An "sms:" link opens the phone's own messages app with
// the text already typed; the person presses send. The calendar file is a standard format every
// phone calendar understands, so the reminder rings even if the browser is closed.
//
// Pure: no DOM, no Date.now(). Words come in through `t` (the i18n lookup) so this file has no
// English or Spanish in it.

// t: (key, vars) => string. vars: { time, temp, left, line, next }. If `left` is missing
// (no countdown), the short message is used.
export function checkinMessage(t, { time, temp, left, line, next }) {
  return left
    ? t("chk.msg", { time, temp, left, line, next })
    : t("chk.msgShort", { time, next });
}

// sms: link. The "?&body=" form is the one that works on both iPhone and Android.
export function smsLink(phone, message) {
  const to = String(phone || "").replace(/[^\d+]/g, "");
  return `sms:${to}?&body=${encodeURIComponent(message)}`;
}

// Unix seconds -> 20261213T183000Z (UTC, as calendars expect).
export function icsDate(unixS) {
  return new Date(unixS * 1000).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

// Calendar text needs commas, semicolons, backslashes and newlines escaped.
function icsText(s) {
  return String(s).replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
}

// Lines longer than 75 bytes are folded (continued on the next line after a space).
function fold(line) {
  const out = [];
  let rest = line;
  while (new TextEncoder().encode(rest).length > 75) {
    let cut = 75;
    while (new TextEncoder().encode(rest.slice(0, cut)).length > 75) cut--;
    out.push(rest.slice(0, cut));
    rest = " " + rest.slice(cut);
  }
  out.push(rest);
  return out.join("\r\n");
}

// { uid, nowS, startS, summary, description, alarm } -> the .ics file as a string (CRLF lines).
export function buildIcs({ uid, nowS, startS, summary, description, alarm }) {
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//ColdClock//EN",
    "BEGIN:VEVENT",
    `UID:${uid}@coldclock`,
    `DTSTAMP:${icsDate(nowS)}`,
    `DTSTART:${icsDate(startS)}`,
    "DURATION:PT10M",
    `SUMMARY:${icsText(summary)}`,
    `DESCRIPTION:${icsText(description)}`,
    "BEGIN:VALARM",
    "TRIGGER:PT0M",
    "ACTION:DISPLAY",
    `DESCRIPTION:${icsText(alarm)}`,
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ].map(fold).join("\r\n") + "\r\n";
}
