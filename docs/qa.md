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

## Checkpoint 6: offline, Spanish, accessibility

- [ ] **Offline on a phone:** open the live site once, wait 5 seconds, turn on airplane mode, reopen `app.html`. The countdown, plan and safety card still work.
- [ ] **Lighthouse:** Chrome DevTools > Lighthouse > tick Accessibility > Analyze, on index, app, app?demo=1, card and how. Target 95 or more.
- [ ] **Spanish:** a native speaker reads every screen and the printed card.
- [ ] **Screen reader** (VoiceOver or TalkBack): the countdown is read once on load, then only when the level changes or every 15 minutes.

## Before every deploy

- [ ] Change `VERSION` in `sw.js` ("cc-v1" to "cc-v2", and so on). Without this, people who already visited keep the old files.
- [ ] `npm test` passes (it fails if a new file is missing from the offline list).

## Checkpoint 8: USB sensor (optional)

- [ ] **Real board:** flash `firmware/coldclock_sensor/coldclock_sensor.ino`, open the live site in Chrome or Edge on a computer, set up a home with the power out, then "Connect a USB sensor". A reading shows on the chart within 15 seconds of plugging in.
- [ ] Close the Arduino Serial Monitor first: only one program can use the USB port at a time.
- [ ] Pull out the probe's data wire: "it can't find the temperature probe". Unplug the board: "Sensor disconnected."
- [ ] Demo: "Simulate a sensor (demo)" plays for 36 seconds, the countdown drops, and "Reset demo" starts over.

Note: Chrome 159.0.8154.108 on the development PC crashes on plain math on a blank page, with no ColdClock code. It stops when Chrome's "Maglev" optimizer is off. Microsoft Edge on the same PC is fine, so browser checks and the demo video should use Edge there until Chrome is repaired.
