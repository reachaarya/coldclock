// Prints the validation table for how.html (PLAN 12.2): RMI's published hours above 40°F for five
// home types, next to what ColdClock's real code gives for the same conditions (68°F start,
// about -10°F outside, no heat) using the back-calculated tau for each home.
// Run: node test/validate.mjs
import { simulate, timeToThreshold } from "../js/model.js";

const H = 3600;
const outdoor = [{ t: 0, tempF: -10 }, { t: 400 * H, tempF: -10 }];
const homes = [
  ["1950s", 8, 18], ["1980s", 23, 52], ["2009 code", 45, 101],
  ["Zero Energy Ready", 61, 137], ["Passive House", 152, 340],
];
console.log("| Home | RMI: hours above 40°F | tau (h) | ColdClock: hours above 40°F |");
console.log("|---|---|---|---|");
for (const [name, rmi, tau] of homes) {
  const pts = simulate({ startTempF: 68, tauHours: tau, outdoor, startTime: 0, hours: 200 });
  const h = timeToThreshold(pts, 40);
  console.log(`| ${name} | ${rmi} | ${tau} | ${h === null ? "> 200" : h.toFixed(1)} |`);
}
