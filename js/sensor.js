// Thermometer readings from a USB sensor, and a simulated sensor for the demo.
//
// In plain English:
// - The real sensor is a small ESP32 board with a temperature probe (firmware/coldclock_sensor).
//   Every 10 seconds it sends one line of text over USB, like {"tempF":63.4,"ok":true}.
//   Chrome and Edge on a computer can read that with Web Serial. The person picks the board
//   in the browser's own list, so the site can't reach any device without permission.
// - Readings are shown live, but saved at most once every 5 minutes so storage doesn't fill up.
//   Saved readings feed the same estimator as typed ones, so ColdClock learns how fast this
//   home really cools.
// - The simulated sensor (demo only) pretends to be a house that cools faster than its preset:
//   tau is 0.6 x the preset, plus a little noise. Played at 1 second = 10 minutes, the countdown
//   visibly shrinks as the app learns.
//
// No page code here: app.js draws the buttons and messages. connectSerial needs a browser.

import { projectTo } from "./model.js";

export const BAUD = 115200;
export const STORE_EVERY_S = 5 * 60;
export const SIM = { stepS: 600, steps: 36, tauFactor: 0.6, noiseF: 0.2 }; // 36 x 10 min = 6 h

// One line from the board -> { tempF } | { error: "noSensor" } | null (anything else is ignored).
export function parseLine(line) {
  let msg;
  try { msg = JSON.parse(String(line).trim()); } catch { return null; }
  if (!msg || typeof msg !== "object") return null;
  if (msg.ok === false) return { error: "noSensor" };
  const v = Number(msg.tempF);
  // Same limits as typed readings. 185°F is also the DS18B20's power-on value, a known glitch.
  if (msg.ok !== true || !Number.isFinite(v) || v < 20 || v > 90) return null;
  return { tempF: Math.round(v * 10) / 10 };
}

// Save this reading? Only if the last saved sensor reading is 5 minutes old or more.
export function shouldStore(readings, t) {
  const last = readings.filter((r) => r.source === "sensor").reduce((m, r) => Math.max(m, r.t), -Infinity);
  return t - last >= STORE_EVERY_S;
}

// The demo's "true" house at time t: cooling from the start of the outage with a draftier tau.
export function simulatedReading({ startTempF, startT, tauPreset, outdoor, t, random = Math.random }) {
  const trueF = projectTo({ startTempF, tauHours: tauPreset * SIM.tauFactor, outdoor, startTime: startT, endTime: t });
  return Math.round((trueF + (random() * 2 - 1) * SIM.noiseF) * 10) / 10;
}

// Ask for the board, then call onReading(tempF) / onNoSensor() per line and onClosed(byUser) at
// the end (byUser=false means it was unplugged). Resolves { disconnect }. Rejects if the person
// closes the picker (NotFoundError) or the port can't be opened.
export async function connectSerial({ onReading, onNoSensor, onClosed }) {
  const port = await navigator.serial.requestPort();
  await port.open({ baudRate: BAUD });
  const decoder = new TextDecoderStream();
  const piped = port.readable.pipeTo(decoder.writable).catch(() => {});
  const reader = decoder.readable.getReader();
  let byUser = false;
  (async () => {
    let buf = "";
    try {
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        buf = (buf + value).slice(-2000); // a board that never sends a newline can't fill memory
        const lines = buf.split("\n");
        buf = lines.pop();
        for (const line of lines) {
          const r = parseLine(line);
          if (r?.error) onNoSensor();
          else if (r) onReading(r.tempF);
        }
      }
    } catch { /* unplugged: the read fails */ }
    reader.releaseLock();
    await piped;
    await port.close().catch(() => {});
    onClosed(byUser);
  })();
  return { disconnect: () => { byUser = true; return reader.cancel().catch(() => {}); } };
}
