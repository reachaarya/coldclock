# AI log

What AI wrote vs. what I wrote or decided. I use this to write the AI disclosure for Devpost in my own words.

## Checkpoint 0: Repo setup (Dec 13, 2026)
- Claude Code wrote: the folder skeleton, `package.json`, README stub, LICENSE, `.gitignore`. It also created the GitHub repo and pushed.
- I wrote / changed by hand: _(fill in)_
- Decisions I made: plain HTML/CSS/JS with no framework; GitHub Pages hosting; MIT license.
- What I learned: _(fill in)_

## Checkpoint 1: Design system + static mockups (Dec 13, 2026)
- Claude Code wrote:
  - `css/tokens.css`, `base.css`, `components.css` from PLAN.md section 6 (colors, type scale, spacing, buttons, inputs, chips, status strip, countdown block, plan items).
  - `css/landing.css`, `app.css`, `print.css` (page layouts, chart styles, print rules for the safety card).
  - Static mockups with fake data: `mockups/landing.html`, `setup.html`, `dashboard.html` (switch levels with `?level=calm|watch|warning|act`), `card.html`.
  - `assets/icon.svg` and the PNG exports (192, 512, maskable 512), plus `assets/og-image.png`, rendered with headless Chrome.
  - First it used Public Sans and IBM Plex Mono, then Geist. I rejected both looks, so it switched to **Inter** (one variable woff2, 73 KB, OFL license in `assets/fonts/OFL.txt`). One font for words and numbers, so temperatures and times no longer look like a different font from the text.
- Redesign ("Winter Night"), after I asked for more research:
  - Claude ran deep research (`reports/ColdClock visual design inspiration.md`, `reports/ColdClock palette header and motion.md`, notes in `research_notes/`) on real sites, color palettes, headers and motion. It checked every text color against WCAG AA with a script.
  - Idea: "a lit window on a cold night". Warm colors (cream, amber, the indoor chart line) mean home and heat. Cold colors (navy night, frost blues, the outdoor line) mean outside and danger. The landing page opens on a night-sky hero with the demo countdown glowing in it like a window. The rest of the site is calm and light.
  - Headers: the landing page has a floating dark-glass pill that turns solid when you scroll. The app has a plain sticky bar with the status strip (Calm / Watch / Warning / Act now) stuck under it, so the level is always visible.
  - Motion (`mockups/motion.js`, CSS in `landing.css` / `app.css`): the hero rises in once, sections fade up once when you scroll to them, the stats count up, and the chart lines "draw" themselves. Only transform, opacity and color animate. People who turn on "reduce motion" get no movement, and nothing loops forever.
  - Second pass (I said the app pages didn't match the landing page): every page now uses the same glass pill header and opens on the same night panel with the window glow and rooftops. The dashboard puts the countdown itself in the night and makes the "Leave by" card the lit window. Setup got a 7-step progress bar that fills amber as you answer, and a floating night "Start my countdown" dock. Moving between pages uses a View Transition so the header stays put and the night panel morphs instead of a hard cut. Shared pieces moved to `components.css`.
  - Third pass (my feedback): the plan became a timeline instead of a stack of pink/orange boxes, the "Leave by" button color now follows the level (navy, orange, then a solid red card with a cream button at Act now), and the setup button bar no longer floats over the questions.
  - Rules changed on purpose: PLAN.md section 6 and CLAUDE.md now allow gradients (only the night hero and soft glows) and this motion. Before, they said "no gradients" and "one motion only".
- How the mockup chart was made: the dashboard chart isn't hand-drawn. Claude wrote a small throwaway script that runs the real cooling formula from PLAN 8.5 (τ = 50 h, heat at 71°F, power out at 2:10 PM, demo freeze forecast) and writes out the SVG. So the curve, the shaded range and the "5 h 17 min / 9:25 PM" numbers in the mockup agree with each other.
- Layout choices worth knowing:
  - On a phone, the dashboard is one column in the wireframe order (countdown, leave-by, plan, then chart). On desktop (1024px and wider) it's two columns, with the countdown and chart on the wider left side. The same HTML does both, using CSS `display: contents` and `order`.
  - The chart's viewBox is 720 wide, so on a phone it shrinks to about half size. To keep labels readable there, the CSS makes chart text bigger and hides every other time label below 600px.
- I wrote / changed by hand: _(fill in)_
- Decisions I made: _(fill in: did you approve the look? anything you changed?)_
- What I learned: _(fill in)_

## Checkpoint 2: Cooling model + estimator + tests (Dec 13, 2026)
- Claude Code wrote:
  - `js/model.js`: the physics as small pure functions (`outdoorAt`, `simulate`, `timeToThreshold`, `fitTau`, `averageOutdoor`, `dangerLine`), using the reference code from PLAN 8.5. Plain-English comment at the top.
  - `js/estimate.js`: turns the user's answers and the forecast into the full result (inside temp now, tau, three forecast runs, hours to each line, leave-by, status level, freezing/mild flags). Plain-English comment at the top.
  - `test/model.test.mjs` and `test/estimate.test.mjs`: 31 tests in total, everything in PLAN 12.1 plus a few extras. All pass.
- **The formula in 5 sentences (study this for the judges):**
  1. When the power goes out, a house cools toward the outdoor temperature, fast at first and then slower, like a mug of hot chocolate cooling to room temperature.
  2. That is Newton's law of cooling: inside = outside + (start − outside) × e^(−hours / τ), where τ ("tau") is one number that describes how leaky the house is.
  3. A drafty 1950s home has τ around 18 hours, and a new well-insulated home has τ around 100 hours; we got these from RMI's "Hours of Safety" study.
  4. Because the real forecast changes hour to hour, ColdClock applies the formula in small 10-minute steps, using the forecast temperature for each step, and finds when the inside crosses 64°F, 50°F and 40°F.
  5. If you type in a reading from a thermometer, ColdClock works backward from how fast your home actually cooled to learn your home's own τ, so the countdown gets more accurate.
- Numbers from the real code (use these in the video and on how.html):
  - Worked example (PLAN 8.6: older home τ = 32 h, heat at 68°F, 20°F outside): **2.78 h** to 64°F, **15.04 h** to 50°F, **28.02 h** to 40°F.
  - RMI check (τ = 18 h, 68°F start, −10°F outside): **8.00 h** to 40°F. RMI says 8 h. Honest note: τ = 18 was back-calculated from that same RMI number, so this proves the code is right, not that the model fits every home.
- Judgment calls Claude made where PLAN was not exact (check these):
  - A reading at or above the starting temperature means something heated the home. The latest such reading becomes the new start of the cooling, and tau is only learned from readings after it.
  - To get "inside now" from an older reading, Claude added one small pure helper, `projectTo`. It does the same 10-minute stepping but ends exactly at "now".
  - The level rules are a separate pure function, `levelFor`, so the exact boundaries (12.01 h calm, 12 watch, 6 warning, 2 act) can be tested directly.
  - In "preparing" mode the heat is still on, so readings are ignored and the inside temperature is the thermostat setting.
  - `minOutdoorF` is the lowest outdoor temperature in the next 72 h.
- Still open: the PLAN 9.5 demo household (older home, 68°F, out 3 h ago, demo freeze) is already at **62.9°F**, below 64°F, so the demo would always show "Act now". This must be decided before Checkpoint 4 builds `js/demo.js`.
- I wrote / changed by hand: _(fill in)_
- Decisions I made: _(fill in)_
- What I learned: _(fill in)_

## Checkpoint 3: Landing page (Dec 13, 2026)
- Claude Code wrote:
  - `index.html`: the approved landing design, now real. Every word comes from `js/strings/en.js` / `es.js`.
  - `js/landing.js`: language toggle, the live demo widget, the motion, and smooth scrolling for the header links. Plain-English comment at the top.
  - `js/i18n.js` (`t()`, language switching, duration and clock formatting per PLAN 10.1), `js/store.js` (localStorage in try/catch), `js/demo.js` (demo freeze forecast + household), and the landing strings in English and Spanish.
  - `test/strings.test.mjs`: checks that English and Spanish have the same keys and placeholders, and that the English text in the HTML matches `en.js`. 35 tests pass.
- How the live widget works: it runs the real `estimate()` on the demo freeze. The demo outage starts 2 h before you opened the page and the widget re-runs every 30 s, so the countdown really ticks down. It is a link to `app.html?demo=1`.
- Header links (my request): clicking "How it works", "Who it's for" or "Safety card" glides down to that section instead of jumping, moves keyboard focus there, and the link for the section on screen is highlighted. With "reduce motion" on, it jumps instantly.
  - Bug I found: the first version used the browser's built-in smooth scroll. It only glided on the first click, and after that it jumped and just faded the section in. Fix: `landing.js` now animates the scroll itself, frame by frame with an ease-in-out curve (450 to 1000 ms, longer for longer trips). Focus and the address bar update only after it arrives, and it stops if you scroll or press a key. Tested with four clicks in a row (down, further down, back up, same link again): every one eases in and out and lands the section just under the header.
- Decisions Claude made (check these):
  - **Demo household changed** (PLAN 9.5 updated): 1990–2009 home, heat at 71°F, power out 2 h ago. The original (1960–1989, 68°F, 3 h ago) was already 62.9°F, below 64°F at every hour, so the widget would always have said "Act now".
  - The HTML keeps the English words as a fallback so the page reads fine before JavaScript loads. `en.js` is still the source, and the strings test fails if they drift.
  - Spanish is Claude's draft. A native speaker must review it (Checkpoint 6).
  - `app.html`, `card.html` and `how.html` are still empty, so links to them open blank pages until Checkpoints 4 and 5.
- Checked: all 5 outside links (DSHS PDF, ProPublica, RMI, Open-Meteo, GitHub) return 200. Screenshots at 390px and 1280px, in English and Spanish.
- I wrote / changed by hand: _(fill in)_
- Decisions I made: _(fill in)_
- What I learned: _(fill in)_

## Checkpoint 4: App core (Dec 13, 2026)
- Claude Code wrote:
  - `app.html`: one page with two views. **Setup** (the 7 questions) and the **dashboard** (countdown, leave-by card, temperature lines, chart). Same night/lit-window design as the approved mockups.
  - `js/app.js`: runs the page (plain-English comment at the top). It saves your answers (`cc:setup`) so setup is asked once. It re-runs the estimate every 30 s so the countdown really ticks. "Edit my info" brings setup back with your answers filled in.
  - `js/geo.js`: ZIP to location. Tries zippopotam.us first and Open-Meteo's geocoder second. "Use my location" asks the browser and just says "Your location" (no extra lookup).
  - `js/forecast.js`: Open-Meteo hourly forecast (3 days back, 4 ahead). It is cached for 30 minutes. If the network fails, the last saved forecast is used and the dashboard says "You're offline. Using the forecast from [time]."
  - `js/alerts.js`: National Weather Service alerts, cold-weather events only. Any error just means no alert box; it never blocks the app.
  - `js/chart.js`: the chart, hand-written SVG with no library (plain-English comment at the top explains every line and band). It also writes a hidden 24-hour table and a one-sentence summary for screen readers.
  - App words in `en.js` and `es.js` (Spanish is a draft for native review). `test/strings.test.mjs` now also checks `app.html`. 37 tests pass.
- Checked:
  - Both outside location services accept requests from a browser (CORS), so the Texas ZIP table in PLAN 9.1 step 4 isn't needed.
  - **ZIP 75024** and **ZIP 75093** were each typed into the real form in headless Chrome with live data. Both showed Plano, TX, a countdown (about 2 h at the time, heat 68°F, out 3 h, someone 65+), the "Warning" level, "Leave now", the lines table and the chart.
  - **`app.html?demo=1` with all network blocked** still shows the full dashboard. The demo never calls an API.
  - Empty form: shows the ZIP, outage-time and thermostat errors and moves focus to the ZIP box. "Edit my info" refills every answer.
  - Screenshots at 1280px and 390px, English and Spanish. I fixed two chart label overlaps ("Now" vs the 64°F marker, "Outside" vs the band names) and let the long Spanish 2-1-1 button wrap.
- Decisions Claude made (check these):
  - `estimate()` now also returns `anchor` and the readings it used, so the chart can draw the cooling since the outage started. It is still pure.
  - "When did it go out?" is required during an outage. Guessing "just now" would make the countdown look longer than it is.
  - Households that don't need the 64°F line get the same lit card, with the level message instead of a "Leave by" time.
  - The plan, readings, check-in and safety card sections are Checkpoint 5, so the dashboard has one column for now.
  - The chart title is "The next few days", because the chart shows 1 to 3 days depending on how fast the home cools.
- I wrote / changed by hand: _(fill in)_
- Decisions I made: _(fill in)_
- What I learned: _(fill in)_

## Checkpoint 5: Plan, readings, check-ins, card, how (Dec 13, 2026)
- Claude Code wrote:
  - `js/plan.js` (pure, plain-English comment at the top): the 15 plan rules from PLAN 11.1 and their timing, plus grouping into "Right now", "By [time]" and "Later". The plan text is PLAN 11.2 word for word.
  - `js/checkin.js` (pure, comment at the top): the "I'm OK" message, the `sms:` link, and the `.ics` calendar reminder (CRLF lines, an alarm, UTC times).
  - Dashboard (`app.html`, `js/app.js`): now laid out like the approved mockup. The plan is a timeline on the right, first on phones; its checkboxes are saved per outage. On the left: the chart, "Make it more accurate", "I'm OK" check-ins and the safety card link.
    - "Make it more accurate": add or remove readings, see what the app learned about your home's cooling speed, and get the heat-source message for warm readings.
    - Check-ins: name, phone and interval are saved, with a live message preview, "Text", "Copy" and "Add reminder".
  - `card.html`: the safety card (PLAN 11.3). Each printed page is in its own language, whatever language the screen is in. "Both languages" prints English then Spanish (2 Letter pages, checked by printing to PDF). `?lang=es` opens it in Spanish, and "Back" returns to the countdown you came from.
  - `how.html`: the idea, the model (formula, what τ means, the cooling diagram), the worked example, where the numbers come from, the validation table, limitations, sources, and an AI disclosure.
  - `test/validate.mjs` prints the validation table (PLAN 12.2). `docs/qa.md` lists inputs that trigger each plan rule.
  - Tests: `plan.test.mjs` (10 tests) and `checkin.test.mjs` (4 tests). The strings test now also covers `card.html` (each language page) and `how.html`. 54 tests pass.
- Checked (headless Chrome):
  - **Demo dashboard:** the plan shows Right now / By 12:09 AM (leave) / By 12:20 AM (fridge) / Later (50°F, 40°F).
  - **Readings:** a 140°F reading is rejected. A 65°F reading taught the app that the demo home cools faster than a typical 1990–2009 home, and the countdown went from 4 h 42 min to 21 min. A 75°F reading showed the heat-source message.
  - **Check-ins:** the message, SMS link and saved contact all update.
  - **Pages:** both new pages at 1280px, the dashboard at 390px, and the card printed to PDF.
- Bug found and fixed: at Checkpoint 4 I assumed the line for households without someone at higher risk was 60°F. PLAN says 50°F. The lines table no longer lists 50°F twice, and the chart always shows the 64/50/40°F bands.
- Validation numbers from the real code (`node test/validate.mjs`), as hours above 40°F: 1950s 8.0 (RMI 8), 1980s 23.1 (23), 2009 code 44.9 (45), Zero Energy Ready 60.9 (61), Passive House 151.2 (152). These match because τ was derived from RMI's numbers. how.html says so.
- Decisions Claude made (check these):
  - **landing.js runs the card and how pages too:** to avoid adding a file PLAN doesn't list, `landing.js` also runs `how.html` and `card.html` (PLAN section 5 updated).
  - **Generated pages:** `card.html` and `how.html` were generated from the string tables, so their fallback text can't drift (the strings test enforces it).
  - **Sources:** the Austin after-action report link now returns 404, so it isn't listed. The two CDC links block automated checks; please click them once.
  - **AI disclosure:** how.html states the facts (built with Claude Code from a written plan, one approved checkpoint at a time) and links to this log. PLAN 7.5 asks for your own words here, so add a sentence or two.
  - **Demo:** readings and plan ticks live in memory only, so trying the demo never touches your own saved data.
- I wrote / changed by hand: _(fill in)_
- Decisions I made: _(fill in)_
- What I learned: _(fill in)_

## Checkpoint 6: Spanish, offline, accessibility (Dec 14, 2026)
- Claude Code wrote:
  - `sw.js` (plain-English comment at the top): saves all 32 files the site needs on the first visit, then loads them from the device, so every page opens with no internet. Weather, ZIP and alert requests are never saved there.
  - `manifest.webmanifest`, so ColdClock can be added to a phone's home screen. It's linked from all four pages.
  - "Last countdown" fallback (`resultFromSaved` in `js/estimate.js`, still pure): with no usable forecast, the app shows the last result with the time that has passed taken off, plus the plan and the safety card link.
  - A hidden line that tells screen readers the level and time left. It speaks on load, when the level changes, and every 15 minutes.
  - Tests: new `test/offline.test.mjs`, plus "no hard-coded words" and clock-format tests. 66 tests pass.
- Checked (headless Chrome, served from a subfolder like GitHub Pages):
  - **Offline:** one visit, then the server was stopped, every host name was blocked and Chrome was restarted. All four pages and the demo opened, and the countdown kept counting. Also tested: a 2-hour-old forecast, only the last countdown, and nothing saved.
  - **Spanish:** pressing "Español" on every page leaves only brand names, source titles and "min" unchanged, including error messages.
  - **Width:** no sideways scrolling at 320, 360, 390, 560, 640 (200% zoom) and 760px, on five screens in both languages.
  - **Accessibility rules, by script:** text contrast (all four levels), names on every control, focus outlines, heading order, duplicate IDs, tap sizes.
  - "Copy message", the reminder file, and printing (2 pages with both languages, 1 page with one).
- **Not checked:** the Lighthouse score. Lighthouse isn't installed and couldn't be run from here. No real phone or screen reader was used either. The steps are in `docs/qa.md`.
- Bugs found and fixed: see "Bugs found" in `docs/qa.md`. Also, a saved forecast stops being used once it no longer covers the present (about 4 days); before, the app would have kept assuming the last known temperature.
- Decisions Claude made (check these):
  - **Colors in the manifest:** PLAN listed the old palette, so I used the Winter Night colors and updated PLAN 9.6.
  - **While developing:** on localhost the service worker tries the network first, so edits show up on reload.
  - **Tab order:** the plan now comes before the chart for keyboard and screen reader users, matching what phones show.
  - **Weather alerts:** the National Weather Service text stays in English, because that's how it's published.
- I wrote / changed by hand: _(fill in)_
- Decisions I made: _(fill in)_
- What I learned: _(fill in)_

## Checkpoint 7: Deploy (Dec 19, 2026), waiting on phone tests
- Claude Code did:
  - Turned on GitHub Pages (main branch, root). Live: https://reachaarya.github.io/coldclock/
  - Added an empty `.nojekyll` file, so GitHub publishes the files as they are and doesn't run its Jekyll site builder over the Markdown docs. Put the live link in the README.
- Checked on the live site (headless Chrome and curl):
  - Every page, script, style, icon and font returns 200 with the right type. The social preview image uses the live address. A missing page returns 404.
  - Real setup with ZIP 75024 (Plano, TX), "3 h ago" and "Someone 65 or older": countdown, Watch level, chart, 7 plan steps, 168 forecast hours. No errors.
  - Chrome reports no manifest or install problems, so "Add to home screen" should be offered.
  - Offline worker: on one run it was active, controlling the page, with all 32 files saved.
- **Not checked:** the full offline reload on the live site. During testing, the Chrome copy I start from the command line stopped being able to save anything to its offline storage. That happened on the live site and on my local server, where the same code passed at Checkpoint 6. Installed Chrome is 159.0.8154.108, but the tests ran 159.0.8154.58, so a half-applied Chrome update is the likely cause. The offline steps are for a real phone (`docs/qa.md`).
- Waiting on the human: iPhone and Android tests (setup, countdown, SMS button, .ics, add to home screen, offline), and a friend finishing the flow in under a minute.
- I wrote / changed by hand: _(fill in)_
- Decisions I made: _(fill in)_
- What I learned: _(fill in)_

### Checkpoint 7 follow-up (Dec 19, 2026)
- The full offline reload on the live site now passes, in Microsoft Edge: one visit, network cut, browser restarted, and all four pages and the demo opened with the countdown running.
- Chrome on the development PC also crashes on plain math on a blank page, so its earlier failures say nothing about ColdClock.

## Checkpoint 8 (optional): USB temperature sensor (Dec 19, 2026)
- Claude Code wrote:
  - `firmware/coldclock_sensor/coldclock_sensor.ino` (wiring and Arduino settings in the comment at the top): reads the DS18B20 probe every 10 seconds and sends one line of JSON over USB.
  - `js/sensor.js` (plain-English comment at the top): reads those lines in Chrome or Edge, ignores bad ones, saves a reading at most every 5 minutes, and simulates a sensor for the demo.
  - "Make it more accurate" card: connect, disconnect, live temperature, and messages for a missing probe or an unplugged board. In the demo, "Simulate a sensor (demo)" plays 6 hours in 36 seconds. The simulated home cools faster than its preset, so the countdown drops as the app learns.
  - Tests: new `test/sensor.test.mjs`. 71 tests pass.
- Checked (Microsoft Edge):
  - **With a fake USB board:** a reading reached the chart in under half a second; garbage and the 185°F glitch were ignored; a reading 1 minute later wasn't saved and one 5 minutes later was; a missing probe, unplugging and disconnecting all worked.
  - **Simulation:** the countdown went from 6 h 4 min to 2 h 35 min on the first reading, then kept falling until the home was below 64°F.
  - Both languages, seven widths, text contrast, and offline with the new file list.
- **Not checked:** the real board. The firmware hasn't been compiled or run.
- Decisions Claude made (check these):
  - **Changed a math rule:** PLAN learned from a single reading only when there was exactly one, so adding a second one within 30 minutes threw away what the first had taught. Now the latest reading is used until the readings span 30 minutes. PLAN 8.4 and the tests are updated.
  - **Readings list:** newest first, with only the latest 5 shown until you open "Show all".
  - **Offline version** is now `cc-v2`, so returning visitors get these files.
- I wrote / changed by hand: _(fill in)_
- Decisions I made: _(fill in)_
- What I learned: _(fill in)_

## Checkpoint 9: Freeze and polish (Dec 19, 2026)
- Claude Code did:
  - Re-read every string in both languages and fixed the ones that were unclear or promised too much (listed in `docs/qa.md`, "Bugs found").
  - Ran the full QA pass from PLAN 12.3 in Microsoft Edge. Results and what still needs a real phone are in `docs/qa.md`.
  - Fixed the bugs it found: the message after a reading below the line, the page jumping while it loads, rooftops that stopped short, and a glow that broke the animation rule.
  - Wrote the full `README.md`.
  - Deleted `mockups/` and its leftover CSS. The committed files are still in git history. `mockups/styles.html` was never committed, so it went to the Recycle Bin.
  - Offline version is now `cc-v3`, so returning visitors get these files.
- 71 tests pass.
- Changed in PLAN.md to match the app: the app writes "I'm OK" texts and you send them, the fridge message, and the message after a reading below the line.
- **Not checked:** real iPhone and Android, Safari, Firefox, a Lighthouse score, the two CDC links, and the Spanish by a native speaker.
- Left as is: the chart lines "draw" themselves once using a line-dash animation. That isn't strictly transform, opacity or color, but it was in the approved design.
- I wrote / changed by hand: _(fill in)_
- Decisions I made: _(fill in)_
- What I learned: _(fill in)_

## Checkpoint 10: Video script and Devpost text (Dec 19, 2026), waiting on the human
- Claude Code wrote:
  - `docs/video-script.md`: a script of about 3 minutes 30 seconds, with what to click and what to say. The steps were rehearsed on the live site in Microsoft Edge.
  - `docs/devpost.md`: text for each Devpost heading. Facts come from PLAN section 1, the site, the tests and this log.
- Changed from the PLAN draft: it had lines like "this ESP32 sensor I built" and "I wrote and tested the model". This log doesn't support those, so the script says what is true today and lists what can only be said if it happens.
- Waiting on the human: record and upload the video, and fill in every **[FILL IN]** in `docs/devpost.md` (inspiration, AI disclosure, what you learned) in your own words.
- I wrote / changed by hand: _(fill in)_
- Decisions I made: _(fill in)_
- What I learned: _(fill in)_
