# ColdClock manual QA

## Plan rules: how to trigger each one (PLAN 11.1)

Use `app.html`, fill in setup, and look at "Your plan". "Cold ZIP" means a ZIP whose forecast
goes below 32°F in the next 24 hours. If no real place is that cold today, use the demo
(`app.html?demo=1`), which is always a hard freeze. The unit tests in `test/plan.test.mjs`
check the same rules with fixed numbers.

| Rule | Shows when | Inputs that trigger it | Where it appears |
|---|---|---|---|
| `co` | always | any setup | Right now, first, "Urgent" |
| `coAlarm` | always | any setup | Right now |
| `medical` | someone needs a powered medical device | tick "Someone who needs a powered medical device" | Right now, "Urgent" |
| `oneRoom` | always | any setup | Right now |
| `layers` | always | any setup | Right now |
| `charge` | power is out | "Yes, it's out now" | Right now |
| `pipes` | below 32°F outside in the next 24 h | demo, or a cold ZIP | Right now |
| `insulin` | medicine that must stay cold | tick "Medicine that must stay cold" (on in the demo) | Right now |
| `pets` | pets | tick "Pets" | Right now |
| `leave` | someone 65+, a baby, or a medical device, and the home crosses 64°F within 3 days | demo (someone 65+), or tick "Someone 65 or older" with a cold ZIP | "By [time]", 1.5 h before the fast-cooling estimate crosses 64°F; "Urgent" |
| `leaveNonVuln` | nobody in those groups, and the home crosses 50°F within 3 days | untick 65+, baby and medical; cold ZIP; "Mobile home, drafty, or built before 1960" makes it come sooner | "By [time]", 1.5 h before 50°F (same text as `leave`) |
| `fridge` | power is out | "Yes, it's out now"; pick "1 h ago" to see it at "By [time]" 3 h from now, or "6 h ago" to see it under Right now | 4 h after the outage started |
| `moderate` | home crosses 50°F within 3 days | demo, or a cold ZIP | Later, with its clock time |
| `severe` | home crosses 40°F within 3 days | demo, or a cold ZIP with a drafty home | Later, with its clock time, "Urgent" |
| `prepare` | preparing, power still on | "Not yet, I'm preparing" (also removes `charge` and `fridge`) | Right now |

## Other checks for this checkpoint

- [ ] Plan checkboxes stay ticked after reloading the page, and reset when the outage start changes (Edit my info, pick a new time).
- [ ] Add a reading 1 h or more after the outage start and at least 1°F below the setting: the countdown changes and the "Learned from your readings" sentence appears.
- [ ] Add two readings 30 min or more apart: "From 2 readings." is added.
- [ ] Add a reading above the thermostat setting: the heat-source message appears and the countdown restarts from that reading.
- [ ] Remove a reading with ×: the countdown goes back.
- [ ] Reading 140 or 10: "Enter a temperature between 20 and 90°F."
- [ ] Check-ins: name, phone and interval are remembered after reload. "Text "I'm OK"" opens the messages app with the text filled in (verify on iPhone and Android at Checkpoint 7). "Copy message" copies it. "Add reminder" downloads `coldclock-checkin.ics` and it opens in the phone's calendar with an alert.
- [ ] Safety card: "Print the card" gives 2 Letter pages (English, then Spanish) with "Both languages" on, 1 page with it off, in the page's language. `card.html?lang=es` opens in Spanish. "Back to my countdown" returns to the demo when you came from the demo.
- [ ] how.html: every source link opens (the CDC pages block automated checks, so click them by hand).

## Bugs found

- Checkpoint 4 assumed the line for households without someone at higher risk was 60°F. PLAN says 50°F (`dangerLine`). Fixed at Checkpoint 5: the lines table shows 50°F and 40°F only, and the chart always draws the 64/50/40°F bands.
- Checkpoint 6, found by measuring every page at 320 to 760px in both languages: the hidden screen reader table made the dashboard scroll sideways on phones (a cream strip on the right), and so did the tables on how.html. Fixed.
- Checkpoint 6: changing the language left error messages and weather alerts in the old language, and turned the "Couldn't get the weather forecast" screen into a loading message that never ended. Fixed.
- Checkpoint 6: Spanish times on another day read "antes de las mar 12:02 a.m."; now "antes de las 12:02 a.m. (mar)".

- Checkpoint 9: after typing in a reading below the line, the app still said "may be below 64°F now. Add a reading to check." It now says "Your home is below 64°F now." Fixed.
- Checkpoint 9: the app page jumped while loading, because the footer started at the top (layout shift 0.278, now 0). Fixed.
- Checkpoint 9: the rooftops stopped short of the right edge on every page. Fixed.
- Checkpoint 9: the "Act now" glow animated a shadow, which the design rules don't allow. It now uses only opacity and scale. Fixed.
- Checkpoint 9: some sentences promised too much or were out of step with the app: texts "on a schedule" (the app writes them, you send them), "One page" for a card that prints on two sides, a fridge message that said the power had been off 4 hours before it had, and "readings" when there was one. Spanish times at 1 o'clock said "las 1:26" instead of "la 1:26". Fixed.

## Checkpoint 6: offline, Spanish, accessibility

- [ ] **Offline on a phone:** open the live site once, wait 5 seconds, turn on airplane mode, reopen `app.html`. The countdown, plan and safety card still work.
- [ ] **Lighthouse:** Chrome DevTools > Lighthouse > tick Accessibility > Analyze, on index, app, app?demo=1, card and how. Target 95 or more.
- [ ] **Spanish:** a native speaker reads every screen and the printed card.
- [ ] **Screen reader** (VoiceOver or TalkBack): the countdown is read once on load, then only when the level changes or every 15 minutes.

## Checkpoint 9: full QA pass (PLAN 12.3), Dec 19, 2026

Desktop checks ran in Microsoft Edge with scripts that fill in the real form. "Phone-size" means an
Edge window 390px wide, not a real phone.

| Check | Desktop Edge | iPhone Safari | Android Chrome |
|---|---|---|---|
| Setup with ZIP 75024 and 75093; bad ZIP 00000 shows an error; "Use my location" allowed and denied | Pass | To do | To do |
| Outage with and without a typed temperature; prepare mode | Pass | To do | To do |
| All four levels reachable; mild weather message | Pass | To do | To do |
| Every plan rule can be triggered (15 of 15) | Pass | To do | To do |
| Add a reading, remove it, reading out of range, reading above the thermostat | Pass | To do | To do |
| Check-in text has the right words and number; calendar file has an alert; copy button | Pass (file and link checked) | To do: opens Messages and Calendar | To do: opens Messages and Calendar |
| Card prints 2 pages with both languages, 1 page with one | Pass | To do | To do |
| Español changes every word, dates and errors | Pass | To do | To do |
| Offline after one visit: app, last countdown, card, demo | Pass | To do | To do |
| Add to home screen, opens on its own | Not tested | To do | To do |
| 200% zoom (no sideways scroll, 320 to 760px), keyboard only, contrast | Pass | To do: VoiceOver | To do: TalkBack |
| Screen reader text: on load, on level change, every 15 minutes | Pass (text checked, not heard) | To do | To do |
| Demo with no internet | Pass | To do | To do |

**Not tested:** desktop Safari and Firefox (not installed here), and desktop Chrome (broken on this PC, see the note at the end).

**Speed, on a simulated slow phone** (1.6 Mbps, 4x slower processor, nothing saved): main content shows in 1.1 to 2.1 seconds, layout shift is 0, and each page downloads 224 to 291 KB, all from our own site. This is not a Lighthouse score. Run Lighthouse in a working Chrome or Edge to get one.

**Source links:** all open except the two CDC pages, which block automated checks. Click those by hand.

## Before every deploy

- [ ] Change `VERSION` in `sw.js` ("cc-v1" to "cc-v2", and so on). Without this, people who already visited keep the old files.
- [ ] `npm test` passes (it fails if a new file is missing from the offline list).

## Checkpoint 8: USB sensor (optional)

- [ ] **Real board:** flash `firmware/coldclock_sensor/coldclock_sensor.ino`, open the live site in Chrome or Edge on a computer, set up a home with the power out, then "Connect a USB sensor". A reading shows on the chart within 15 seconds of plugging in.
- [ ] Close the Arduino Serial Monitor first: only one program can use the USB port at a time.
- [ ] Pull out the probe's data wire: "it can't find the temperature probe". Unplug the board: "Sensor disconnected."
- [ ] Demo: "Simulate a sensor (demo)" plays for 36 seconds, the countdown drops, and "Reset demo" starts over.

Note: Chrome 159.0.8154.108 on the development PC crashes on plain math on a blank page, with no ColdClock code. It stops when Chrome's "Maglev" optimizer is off. Microsoft Edge on the same PC is fine, so browser checks and the demo video should use Edge there until Chrome is repaired.
