# ColdClock: Full Build Plan

> **For Claude Code:** This file is the source of truth for the whole project. Read all of it before starting.
> Work on **one checkpoint at a time** (section 3). When a checkpoint's "Done when" list is met, **stop**,
> summarize what changed, and wait for the human to approve before starting the next one.
> Never skip ahead, never add features that aren't in this file, and never add a framework or npm dependency
> unless this file says to.

---

## 0. Quick facts

| | |
|---|---|
| **Project** | ColdClock |
| **One-line pitch** | When the power goes out in a winter storm, ColdClock tells you how many hours until your home becomes dangerously cold, and gives you a timed plan to stay safe. |
| **Event** | Hackstead: Winterfest (hackstead.devpost.com), online, ages 13–18 |
| **Theme** | Winter Emergency Services: "a website or mobile app that helps individuals, communities, and first responders prepare for, manage, and respond to winter-related emergencies" |
| **Deadline** | **Sun Dec 20, 2026, 4:00 PM CST.** Our own target is **submitting by 12:00 PM CST** |
| **Judging** | 1) Creativity: how original or surprising is the idea? 2) Does it work: can judges run it or see it working? 3) How well you explain it: clear video plus a description of what you built, how, and what you learned |
| **Submission needs** | Working project, 3–5 minute demo video, public code link, live link, description (what it does / what you used / what you learned / which AI tools were used and what was written by hand) |
| **Rules that matter** | All code written during the event (Dec 6–20). AI tools allowed **but must be disclosed** |
| **Stack** | Plain HTML + CSS + JavaScript (ES modules). **No framework, no build step, no npm runtime dependencies.** Node is only used to run tests |
| **Hosting** | GitHub Pages (free, public repo = code link + live link) |
| **Languages** | English + Spanish |

---

## 1. Why this project (use this in the video and Devpost)

The problem, with sources. **Only cite numbers from this table.** Every one has been checked.

| Fact | Source |
|---|---|
| The February 2021 Texas winter storm (Uri) killed **246 people** (official count) | Texas DSHS mortality report: https://www.dshs.texas.gov/sites/default/files/news/updates/SMOC_FebWinterStorm_MortalitySurvReport_12-30-21.pdf |
| **161 of those deaths (65.4%) were from cold exposure**, 158 of them hypothermia | same DSHS report |
| **107 of the 158 hypothermia victims were 60 or older** | same DSHS report |
| 25 deaths (10.2%) were chronic illness made worse by the storm (e.g., powered medical equipment lost power, oxygen/dialysis disrupted) | same DSHS report |
| **19 deaths from carbon monoxide** | same DSHS report |
| Dallas County 22 deaths, Collin County 2 | same DSHS report |
| **More than 1,400 ER / urgent care visits for carbon monoxide poisoning** in one week; **42% were children** | ProPublica: https://www.propublica.org/article/texas-carbon-monoxide-poisoning |
| A 1950s home in RMI's model stayed above 40°F for only **8 hours** with no heat in a severe cold event; a 1980s home 23 h; a 2009-code home 45 h | RMI "Hours of Safety": https://rmi.org/insight/hours-of-safety-in-cold-weather |
| Austin's 2021 after-action review found gaps in public shelter info, language access, and alert sign-ups | City of Austin AAR: https://www.austintexas.gov/sites/default/files/files/HSEM/2021-Winter-Storm-Uri-AAR-Findings-Report.pdf |

**Do NOT cite:** Uri "excess death" estimates (700+), "11 CO deaths" (outdated; the final count is 19), any January 2024 cold-wave toll, or any number not in this table.

**The gap ColdClock fills:** Weather apps tell you it's 12°F outside. Utility outage maps (often wrong in 2021) tell you when power *might* come back. **Nothing tells a family how long *their* house will stay safe, and what to do before it isn't.** That is the creative hook.

---

## 2. Scope

### 2.1 In scope (must ship by Dec 20)
1. **Landing page** (`index.html`): explains the problem and the idea, and links into the app.
2. **The app** (`app.html`):
   - Setup questions (location, power status, when the outage started, thermostat setting, optional indoor temperature, home type, who's home)
   - Countdown to the household's danger line, with a range
   - A chart of predicted indoor temperature vs. outdoor forecast
   - A timed action plan (rule-based, not AI)
   - "Leave by" time for vulnerable households
   - Add-a-reading → the app learns *this* home's cooling speed
   - "I'm OK" check-in text to a named person + calendar reminder (.ics)
   - Demo mode (works with no internet and no ZIP)
3. **Safety card** (`card.html`): one printable page, English + Spanish, works offline.
4. **How it works** (`how.html`): the science, the validation table, limitations, sources, AI disclosure.
5. **Offline support** (installable PWA, service worker).
6. **English + Spanish** for every screen.

### 2.2 Optional (only if Checkpoints 1–7 are done by Thursday night)
- ESP32-C3 USB temperature sensor + "simulate a sensor" demo button (Checkpoint 8).

### 2.3 Out of scope: do NOT build
- Accounts, logins, databases, servers
- AI/LLM features (the plan must work offline and be checkable; rules are better here)
- Thermostat integrations (Nest needs a $5 developer registration and Google approval to share; ecobee isn't accepting new developers; and a thermostat on Wi-Fi goes offline in an outage anyway). This goes in "What's next"
- Live warming-center map (there is no reliable public data feed; link to 2-1-1 instead)
- Scraping power outage sites (PowerOutage.us forbids it)
- App Store / Play Store (after the hackathon, section 14)

---

## 3. Checkpoints

Each checkpoint ends with: tests pass (`npm test`), the human checks it in a browser, a git commit, and a git tag (`cp1`, `cp2`, …).
Also append to `AI-LOG.md` (section 13.3) what Claude wrote and what the human wrote or decided.

| # | Checkpoint | Target day | Model | Effort |
|---|---|---|---|---|
| 0 | Repo setup | Sun Dec 13 | Sonnet 5.5 | low |
| 1 | Design system + static mockups | Sun–Mon | **Opus 5.5** | **high** |
| 2 | Cooling model + estimator + tests | Mon | **Opus 5.5** | **high** |
| 3 | Landing page | Tue | Sonnet 5.5 | medium |
| 4 | App: setup → forecast → countdown → chart | Tue–Wed | Sonnet 5.5 | high |
| 5 | App: action plan, readings, check-in, safety card, how.html | Wed | Sonnet 5.5 | high |
| 6 | Spanish, offline/PWA, accessibility | Wed–Thu | Sonnet 5.5 | medium |
| 7 | Deploy to GitHub Pages + real-device testing | Thu | Sonnet 5.5 | low |
| 8 | (Optional) ESP32 sensor | Thu | **Opus 5.5** | medium |
| 9 | Feature freeze, bug fixes, polish | Fri | Sonnet 5.5 (Opus 5.5 for hard bugs) | medium |
| 10 | Video script + Devpost write-up | Sat | **Opus 5.5** | medium |
| 11 | Submit | Sun by noon | (human) | – |

**Model rule of thumb:** Opus for judgment (design taste, math correctness, hardware debugging, writing judges read). Sonnet for building from this spec. Haiku for quick one-off questions. If Sonnet gets stuck on the same bug twice, switch to Opus.

**Cut order if behind schedule:** ESP32 sensor → calendar reminder → uncertainty band on chart → how.html validation table (keep limitations) → desktop two-column layout. **Never cut:** live link, demo mode, the countdown, the action plan, the CO warning, the video.

### Checkpoint 0: Repo setup
- Create the folder structure in section 5 with empty files.
- `package.json` with `"type": "module"` and `"scripts": { "test": "node --test test/" }`. If Node complains about a directory, list the test files explicitly.
- `README.md` stub, `LICENSE` (MIT), `.gitignore` (node_modules, .DS_Store).
- Initialize git, first commit "Checkpoint 0: project skeleton".
- **Done when:** the folder structure exists, `npm test` runs (0 tests is fine), and the repo is on GitHub (public).

### Checkpoint 1: Design system + static mockups
- Implement `css/tokens.css`, `css/base.css`, `css/components.css` exactly per section 6.
- Download and self-host fonts (section 6.3).
- Build **static HTML mockups with hard-coded fake data** (no JS logic yet): `mockups/landing.html`, `mockups/setup.html`, `mockups/dashboard.html` (one per status level: calm / watch / warning / act-now, switchable with a `?level=` query or four copies), `mockups/card.html`.
- Make the app icon (`assets/icon.svg`, plus 192 and 512 PNG exports) and the social image `assets/og-image.png` (1200×630).
- **Done when:** the human opens every mockup on a phone-width window (390px) and a desktop window (1280px) and approves the look. **Do not start Checkpoint 2 without approval.** The mockups folder is deleted at Checkpoint 9.

### Checkpoint 2: Cooling model + estimator + tests
- Implement `js/model.js` and `js/estimate.js` per section 8, and the tests in section 12.1.
- **Done when:** all tests pass, including the RMI check (τ = 18 h, 68°F start, −10°F outside → about 8.0 h to 40°F). The human can explain the formula in 30 seconds (Claude should write a 5-sentence plain-English explanation in `AI-LOG.md` for them to study).

### Checkpoint 3: Landing page
- Build `index.html` per section 7.1 using the approved design.
- **Done when:** every source link opens, it reads well at 390px and 1280px, and the "See a demo" button goes to `app.html?demo=1`.

### Checkpoint 4: App core
- Setup form (7.2), geocoding + forecast (section 9), estimator → countdown → chart (7.3, 10).
- Demo mode.
- **Done when:** entering a real ZIP (try 75024 and 75093) shows a countdown and chart, and `app.html?demo=1` works with Wi-Fi turned off.

### Checkpoint 5: Plan, readings, check-in, card, how
- Action plan rules (section 11), "Leave by", add-a-reading + τ re-fit, check-in text + .ics, `card.html`, `how.html`.
- **Done when:** the flow works end to end and every plan rule in section 11 can be triggered with some combination of inputs (write these combinations down in `docs/qa.md`).

### Checkpoint 6: Spanish, offline, accessibility
- All strings in `js/strings/en.js` and `js/strings/es.js`, no hard-coded English in HTML or JS.
- Service worker + manifest (section 9.6).
- Accessibility checklist (section 6.9).
- **Done when:** switching to Español changes every visible word; after one visit, turning off Wi-Fi and reloading still shows the app, the last countdown, and the card; Lighthouse Accessibility ≥ 95.

### Checkpoint 7: Deploy
- GitHub Pages from the `main` branch root. Live URL: `https://<username>.github.io/coldclock/`.
- Test on a real iPhone (Safari) and a real Android phone (Chrome) if possible: setup, countdown, SMS button, .ics download, add to home screen, offline.
- **Done when:** a friend who has never seen it finishes the flow on their phone in under a minute without help.

### Checkpoint 8 (optional): ESP32 sensor
- Firmware + Web Serial + simulated sensor (section 10.5).
- **Done when:** a real reading shows on the chart within 15 seconds of plugging in, OR the human decides to cut it. Either is fine.

### Checkpoint 9: Freeze + polish
- No new features. Fix bugs from `docs/qa.md`. Delete `mockups/`. Re-read every string for plain language (section 6.8). Have a Spanish speaker review `es.js`.
- **Done when:** zero known bugs and a full QA pass (section 12.3).

### Checkpoint 10: Video + Devpost
- Write `docs/video-script.md` and `docs/devpost.md` per section 13.
- **Done when:** the video is uploaded (unlisted YouTube) and the Devpost draft is saved with every link working.

### Checkpoint 11: Submit
- Human submits by noon Sun Dec 20. Open every link in a private window first.

---

## 4. Product overview: how it works for the user

1. **Open the app.** Answer up to 7 quick questions (about 30 seconds). Only location and "is the power out?" are required. Everything else has a sensible default.
2. **See the countdown:** "About 6 h 40 min until your home drops below 64°F," with a range ("could be 4 h 50 min to 9 h 10 min"), the clock time ("around 9:40 PM Tue"), and a status color.
3. **Follow the plan:** grouped into *Right now*, *Before [time]*, and *Later*. The most dangerous mistakes (carbon monoxide) are always first.
4. **Make it more accurate:** type in a thermometer reading any time. ColdClock re-learns how fast *this* home is cooling and updates everything.
5. **Stay connected:** write "I'm OK" texts ready to send to a named person; add calendar reminders for the next check-in.
6. **Print the safety card** before the storm; it also works with no internet.

**Two modes:**
- **Outage mode** ("my power is out now"): estimates the current indoor temperature from the thermostat setting and the time since the outage started (unless the user enters a measured temperature).
- **Prepare mode** ("not out yet, I'm getting ready"): "If your power went out right now…" Same countdown, starting from the thermostat setting at the current time. Good for people preparing before a storm.

---

## 5. File structure

```
coldclock/
├── index.html                 Landing page
├── app.html                   The tool
├── card.html                  Printable safety card (EN + ES)
├── how.html                   How it works: science, validation, limitations, sources, AI disclosure
├── manifest.webmanifest
├── sw.js                      Service worker (must be at root so its scope covers everything)
├── assets/
│   ├── icon.svg
│   ├── icon-192.png
│   ├── icon-512.png
│   ├── icon-maskable-512.png
│   ├── og-image.png           1200×630 social preview
│   └── fonts/                 self-hosted woff2 files (section 6.3)
├── css/
│   ├── tokens.css             colors, type, spacing (CSS variables only)
│   ├── base.css               reset, body, typography, links, focus
│   ├── components.css         buttons, inputs, chips, cards, section headers, status strip
│   ├── landing.css
│   ├── app.css
│   └── print.css              print rules for card.html
├── js/
│   ├── model.js               pure math: cooling simulation, thresholds, τ fitting
│   ├── estimate.js            pure: turns user inputs + forecast into a full result
│   ├── plan.js                pure: action plan rules
│   ├── checkin.js             pure: message text, sms: link, .ics file text
│   ├── forecast.js            fetch Open-Meteo, normalize, cache
│   ├── geo.js                 ZIP → lat/lon, browser geolocation
│   ├── alerts.js              NWS active alerts (best effort)
│   ├── chart.js               draws the SVG chart (no library)
│   ├── sensor.js              Web Serial + simulated sensor (Checkpoint 8)
│   ├── store.js               localStorage wrapper with try/catch
│   ├── i18n.js                t(), language switching, date/time formatting
│   ├── strings/en.js
│   ├── strings/es.js
│   ├── demo.js                demo forecast + demo household
│   ├── app.js                 wires the app page together (the only file that touches the DOM a lot)
│   └── landing.js             small: language toggle, live mini-countdown widget; also runs how.html and card.html (print, both languages)
├── firmware/
│   └── coldclock_sensor/coldclock_sensor.ino
├── test/
│   ├── model.test.mjs
│   ├── estimate.test.mjs
│   ├── plan.test.mjs
│   └── checkin.test.mjs
├── docs/
│   ├── qa.md                  manual test checklist + bug list
│   ├── video-script.md
│   └── devpost.md
├── mockups/                   Checkpoint 1 only; deleted at Checkpoint 9
├── AI-LOG.md                  what AI wrote vs what the human wrote/decided (for the disclosure)
├── CLAUDE.md
├── PLAN.md                    this file
├── README.md
├── LICENSE
└── package.json
```

**Architecture rule:** `model.js`, `estimate.js`, `plan.js`, `checkin.js` are **pure** (no DOM, no `fetch`, no `Date.now()` inside; time is always passed in). That makes them testable in Node and easy to explain. All DOM work lives in `app.js`, `chart.js`, `landing.js`.

---

## 6. Design system: make it look designed, not vibecoded

### 6.1 The concept
ColdClock should feel like **a lit window on a cold night**. Warm colors mean home and heat: cream surfaces, amber light, the indoor line on the chart. Cold colors mean the outside and the danger: the navy night, frost blues, the outdoor line. The landing page opens on one bold moment, a night-sky hero with the countdown glowing in it like a lit window. Everything after it is calm and light. The app is used by stressed people, older adults, and people on a phone with 9% battery. **Clarity still comes first.** (Research behind this: `reports/ColdClock palette header and motion.md`.)

### 6.2 What "vibecoded" looks like, and the rule that replaces it

| Don't (looks AI-generated) | Do instead |
|---|---|
| Purple/blue gradient washes, glowing blobs everywhere | Gradients only as (a) the night hero gradient, (b) radial glows at or below the token peaks, never (c) behind small text, on cards, or on buttons |
| Content chopped into identical cards with the same shadow | Radius follows hierarchy (12 / 16 / 24 / 32). Cards only where content is a unit; lists use hairlines |
| Centered hero + three identical icon "feature cards" | Asymmetric hero with a real demo countdown. Lists, not icon cards |
| Emoji in headings, sparkles, rockets | No emoji anywhere in the UI |
| ALL-CAPS eyebrow labels, `01 / 02` numbering on everything | Sentence case. Numbers only where there is a real sequence (the 7 setup questions, the 3 "how it works" steps) |
| Vague hype copy ("Revolutionize your safety with AI-powered insights") | Specific plain sentences with numbers ("A 1950s home can drop below 40°F in about 8 hours.") |
| "Powered by AI" badges | Say exactly what it does. There is no AI in the app |
| Lorem ipsum, fake testimonials, fake user counts | Only real data and real sources. **Never invent testimonials or stats** |
| Scattered fade-ins and endless loops | One orchestrated hero entrance, one-time section reveals, motion that answers an action. Only transform, opacity, color. Never loops (WCAG 2.2.2) |
| Dark mode with neon accents | Light sandstone pages; night navy only for the hero, the landing header and the help band |
| Generic stock illustrations | A drawn cooling-curve diagram and the real chart |

Details that make it feel crafted:
- Tabular numerals for every changing number so digits don't jump. Phone numbers (`.tel`) use normal figures.
- Real units always attached: "64°F", "5 h 17 min", "9:25 PM Tue".
- Source links next to stats, in small text: `[DSHS 2021]`.
- Line length for paragraphs ≤ 64 characters.
- Never use justified text.

### 6.3 Typography
- **Inter** (variable, weights 100–900, optical sizing; SIL Open Font License) for everything, numbers included. One file: `assets/fonts/inter-var.woff2`, license in `assets/fonts/OFL.txt`. `font-display: swap`, fallback `system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`.
- Weight 300 only at 36px and up (headline, countdown, big stats). 400 or heavier for anything you read. Never 200.
- Countdown digits are always ink, never orange or red. The status is carried by the strip and chip.
- **Do not load fonts from Google's CDN** (offline mode needs them local).

### 6.4 Type scale (root font-size 18px; never smaller than 16px for body text on mobile)

| Token | Size | Use |
|---|---|---|
| `--fs-xs` | 0.78rem (14px) | source tags, chart axis labels only |
| `--fs-sm` | 0.89rem (16px) | helper text, footnotes |
| `--fs-md` | 1rem (18px) | body |
| `--fs-lg` | 1.22rem (22px) | card titles |
| `--fs-xl` | 1.67rem (30px) | section titles |
| `--fs-2xl` | 2.44rem (44px) | page titles |
| `--fs-display` | clamp(2.6rem, 8.5vw, 5rem) | landing headline, weight 300 |
| `--fs-count` | clamp(4.4rem, 24vw, 8.5rem) | the countdown number, weight 300 |

Line-height: 1.55 body, 1.12 headings, 0.92 countdown.

### 6.5 Spacing and layout
- Spacing scale (use only these): 4, 8, 12, 16, 24, 32, 48, 64, 96 px → `--sp-1` … `--sp-9`.
- App content: `max-width: 1040px`, side padding 16px.
- Desktop app (≥ 1024px): countdown + leave-by in the night panel; below it two columns, left 7/12 (chart, tools), right 5/12 (plan). On phones the plan comes right after the night panel, then the chart.
- Landing container: `max-width: 1200px`.
- Tap targets ≥ 44×44px; buttons 48px pills; inputs 52px tall.

### 6.6 Colors and motion (`css/tokens.css`, "Winter Night")
- Surfaces: `--bg #F7F1E8` sandstone, `--surface #FFFDF8`, `--sunken #EFE6DB`, `--hairline #E2DBD3`, `--border-strong #8C857C` (control edges).
- Text: `--ink #1E2427`, `--text-2 #4F5F68`, `--muted #576067` (lightest allowed text).
- Brand: `--brand #1B3449` navy (primary buttons on light pages), `--amber #F6C27A` (buttons on the night hero only, navy text).
- Night: `--night #0B1A2C`, `--night-grad` (#040F1F → #0A1A34 → #13294B), `--night-glass rgba(11,26,44,.72)` (never lower), text `#F7F1E8` / `#B9C6D2`.
- Status ladder (fill / text-safe / tint): calm `#2E7D5B / #1F5E48 / #E0F0EA`, watch `#F0B23E / #7E4700 / #FBEEDB` (ink on the fill, never white), warning `#C2410C / #9A3412 / #FDE9DD`, act now `#8C1C1C / #8C1C1C / #FDE5E2`.
- Chart: indoor `#B4540A` (warm), outdoor `#3E6A8A` (cold), temperature bands `--band-warm/frost/cold/danger` with matching label colors.
- Motion tokens: easing `--ease-out`, `--ease-standard`, `--ease-in`, `--ease-calm`; durations 100 / 160 / 240 / 400 / 900 ms.

Rules: every text color meets WCAG AA on its background (ratios in the report). Status is **never shown by color alone**: always an icon and a word ("Calm", "Watch", "Warning", "Act now").

**Gradients are allowed only as (a) the night hero gradient, (b) radial glows with opacity at or below the peaks in the token list, and (c) never behind small text, on cards, or on buttons. No emoji, no big shadows, no generic icon cards. All animation uses only transform, opacity or color, only inside `prefers-reduced-motion: no-preference`, and never loops without an end or pause control.**

### 6.7 Components (`css/components.css`, `css/app.css`, `css/landing.css`)
- **Landing header:** a floating dark-glass pill (60px, 12px from the top, 20px at ≥ 768px), blur 14px. It turns solid `#11162A` once scrolled, with `prefers-reduced-transparency`, or in battery saver (`html.lite`). Wordmark left, three links in the middle at ≥ 900px, language pill + amber "Open the app" on the right.
- **App pages use the same pill header** (one component everywhere). On the dashboard it carries the status chip (icon + Calm / Watch / Warning / Act now), so the level stays visible while you scroll. Screen readers hear level changes from the hidden line in 6.9.
- **Night panel on every page:** landing hero, setup (title + 7-step progress that fills amber), dashboard (the countdown in cream on the night, the "Leave by" card as the warm lit window), safety card (print controls). Content below overlaps its bottom edge. Moving between pages uses a View Transition: the header pill stays put and the night panel morphs.
- **Language pill:** globe icon + the other language's name in that language ("Español" / "English").
- **Buttons:** 48px pills. Primary = navy on light pages. Amber = only on the night hero. Danger = act red, only for the leave-now action. Secondary = outline. Press scales to .97; hover effects only on devices that hover.
- **Inputs:** 52px, radius 12, 1.5px `--border-strong` edge. Error: act-red edge + icon + message, `aria-invalid="true"`.
- **Chips, segmented control (sliding thumb), choice rows (radio/checkbox cards), stepper** for the setup questions.
- **Setup dock:** the main action ("Start my countdown", amber) sits in a night pill that closes the form. It is in normal page flow, so it never covers a question.
- **Countdown:** in the dashboard's night panel: label, big 300-weight number, clock time, range, inside temp, weather alert. The 64 / 50 / 40°F times sit in a small table above the chart.
- **Leave-by card:** the lit window. Calm/Watch: cream card, navy button. Warning: cream card, orange button. Act now: the card turns solid deep red (#8C1C1C) with cream text and a cream button with red text, and glows once when it appears.
- **Plan:** a timeline (rail + one node per time). "Right now" has an amber node and a warm band; later times have hollow nodes. Items are rows split by hairlines, with a round checkbox (ticking strikes through the lead). Life-safety items get an "Urgent" tag (icon + word) and a red lead, not a colored box.
- **Help band:** night gradient rounded panel at the bottom of the dashboard with 2-1-1 and 911.
- **Source tag:** small inline link `[DSHS 2021]`, opens in a new tab.

### 6.8 Writing style (all copy, both languages)
- Plain language, about a 6th-grade reading level. Short sentences. Active voice. "You" and "your home."
- Lead with the action: "Move everyone into one small room." not "It is recommended that…"
- Numbers with units, always. Times as clock times + relative ("by 9:40 PM, in about 5 h").
- No jargon in the app: never say "tau", "time constant" or "Newton's law" in the app UI. Say "how fast your home loses heat." The science words live on `how.html`.
- Never promise safety. Always "estimate," "about," "could."
- Spanish: natural Latin American / US Spanish, using "tú." Have a native speaker review it.

### 6.9 Accessibility checklist
- `<html lang>` updates with the language toggle.
- Every input has a `<label>`. Groups use `<fieldset>` + `<legend>`.
- Visible focus styles on everything; full keyboard use (Tab order matches visual order).
- A visually hidden `aria-live` line next to the countdown announces the level and time left only when the **status level changes** or every 15 minutes (not every tick). It is assertive once, when the level becomes "Act now".
- The chart has `role="img"` and an `aria-label` that states the key result in words, plus a visually hidden table of the hourly predictions.
- Respect `prefers-reduced-motion`: content just appears, no movement (a 1ms safety net in `base.css`).
- Zoom to 200% without horizontal scrolling.
- Color is never the only signal (6.6).
- Target Lighthouse Accessibility ≥ 95.

### 6.10 Icons and images
- `assets/icon.svg`: a navy rounded-square (radius 14 of 64) with a light-blue clock ring, a white minute hand pointing up and an orange hour hand, plus a small bar on top (like a stopwatch button). Export 192/512 PNG and a maskable 512 with 20% safe padding.
- Line icons (only if needed, max 6): phone, thermometer, clock, house, warning triangle, printer. Hand-written SVG, 24×24, 2px stroke, `currentColor`.
- `og-image.png`: night hero gradient, wordmark, headline, and a cream "lit window" card with "5 h 17 min until this home drops below 64°F".

---

## 7. Pages and layouts

### 7.1 `index.html`: landing page

**Purpose:** in 20 seconds a judge understands the problem and clicks into the app.

Mobile wireframe (390px):
```
┌──────────────────────────────────┐
│ [■] ColdClock          Español   │  navy header
├──────────────────────────────────┤
│ When the power goes out in a     │  H1, 800, --fs-2xl
│ winter storm, how long until     │
│ your home is dangerous?          │
│                                  │
│ ColdClock turns your forecast    │  lead paragraph
│ and your home into a countdown,  │
│ and a plan.                      │
│                                  │
│ [ Start my countdown ]  signal   │
│ [ See a demo ]          secondary│
│                                  │
│ ┌──────────────────────────────┐ │  LIVE mini countdown widget
│ │ DEMO · Plano, TX freeze      │ │  (real component running demo data,
│ │ 6 h 40 min                   │ │   not an image)
│ │ until below 64°F             │ │
│ │ ╲___ chart sparkline         │ │
│ └──────────────────────────────┘ │
├──────────────────────────────────┤
│ 01 — The problem                 │
│ 246        people died in the    │  big mono numbers, left column
│            2021 Texas freeze     │
│            [DSHS 2021]           │
│ 65%        died from cold        │
│            exposure [DSHS 2021]  │
│ 1,400+     ER visits for carbon  │
│            monoxide in one week  │
│            [ProPublica]          │
│ Weather apps tell you it's 12°F  │
│ outside. Nobody tells you how    │
│ long YOUR house stays safe.      │
├──────────────────────────────────┤
│ 02 — How it works                │
│ 1 Tell it about your home  (30s) │
│ 2 It runs the forecast through   │
│   a heat-loss model              │
│ 3 You get a countdown + a plan   │
│ [simple drawn cooling-curve SVG] │
├──────────────────────────────────┤
│ 03 — Built for who's most at risk│
│ · Older adults living alone      │
│ · Babies                         │
│ · People on oxygen / dialysis    │
│ · Spanish speakers               │
│ · No internet: works offline     │
├──────────────────────────────────┤
│ 04 — The science                 │
│ One sentence + link to how.html  │
├──────────────────────────────────┤
│ 05 — Print the safety card       │
│ [card thumbnail] [Open card]     │
├──────────────────────────────────┤
│ footer: disclaimer, sources,     │
│ GitHub, AI disclosure, Built for │
│ Hackstead Winterfest by [name]   │
└──────────────────────────────────┘
```
Desktop (≥ 1024px): hero is two columns: text left (7/12), live widget right (5/12). "The problem" numbers in a 3-column row with the sentence underneath. Other sections keep a single readable column (max 68ch) aligned to the left edge.

The live widget uses the real `estimate.js` with demo data (section 10.6). It is a link to `app.html?demo=1`.

### 7.2 `app.html`: setup view

Shown when there's no saved setup, or when the user taps "Edit my info."

```
┌──────────────────────────────────┐
│ [■] ColdClock          Español   │
├──────────────────────────────────┤
│ 01 — Where are you?              │
│ ZIP code [ 75024    ]            │
│ [ Use my location ]  secondary   │
│ ↳ "Plano, TX" confirmation text  │
│                                  │
│ 02 — Is your power out?          │
│ [ Yes, it's out now ][Not yet, I'm preparing] │ segmented
│                                  │
│ 03 — When did it go out?  (only if Yes) │
│ chips: [Just now][1 h ago][3 h ago][6 h ago][Other…] │
│ Other… → datetime-local input    │
│                                  │
│ 04 — What was your heat set to?  │
│ [ 68 ] °F   stepper −/+          │
│ helper: "Check the thermostat.   │
│ Not sure? Most homes use 68–72." │
│                                  │
│ 05 — Temperature inside now      │
│ (optional, only if Yes)          │
│ [    ] °F                        │
│ helper: "From a battery          │
│ thermostat, baby monitor, clock, │
│ or any thermometer. Makes the    │
│ countdown more accurate."        │
│                                  │
│ 06 — What kind of home?          │
│ ( ) Mobile home, drafty, or built│
│     before 1960                  │
│ (•) Built 1960–1989   ← default  │
│ ( ) Built 1990–2009              │
│ ( ) Built 2010+ / well insulated │
│ helper: "Not sure? Keep 1960–1989│
│ (we'd rather warn you early)."   │
│                                  │
│ 07 — Who's home?                 │
│ [ ] Someone 65 or older          │
│ [ ] A baby under 1               │
│ [ ] Someone who needs a powered  │
│     medical device (oxygen, CPAP,│
│     dialysis)                    │
│ [ ] Medicine that must stay cold │
│     (like insulin)               │
│ [ ] Pets                         │
│                                  │
│ [ Start my countdown ]  signal   │
│ [ Try the demo ]  text link      │
└──────────────────────────────────┘
```
Validation: ZIP must be 5 digits (or location used). Setpoint 50–85°F. Measured temp 20–90°F. Outage start can't be in the future and can't be more than 72 h ago (if older, show "For outages longer than 3 days, please enter a measured temperature" and require field 05).

### 7.3 `app.html`: dashboard view

Mobile order (top to bottom):
```
┌──────────────────────────────────┐
│ [■] ColdClock          Español   │
├──────────────────────────────────┤
│ ▌WARNING  Leave by 7:40 PM.      │  status strip (level color)
├──────────────────────────────────┤
│ Plano, TX · Power out since 2:10 PM · Edit │  muted line + edit link
│ ⚠ Winter Storm Warning (NWS)     │  only if NWS alert exists
│ ┌──────────────────────────────┐ │
│ │ TIME UNTIL BELOW 64°F        │ │  countdown block
│ │ 5 h 32 min                   │ │
│ │ could be 3 h 50 min – 7 h 45 │ │
│ │ around 9:40 PM Tue           │ │
│ │ 64°F is the minimum safe     │ │
│ │ temperature for older adults,│ │
│ │ babies and medical needs.    │ │
│ │ Inside now: about 63°F (est.)│ │
│ └──────────────────────────────┘ │
│ Other lines                      │
│ 50°F moderate cold   ~ 4:10 AM   │
│ 40°F severe cold     not in 3 days│
│                                  │
│ ┌ LEAVE BY 7:40 PM ────────────┐ │  only for vulnerable households
│ │ Go to family/friends with    │ │
│ │ power or a warming center.   │ │
│ │ [ Call 2-1-1 ]  signal       │ │
│ └──────────────────────────────┘ │
│                                  │
│ 01 — Your plan                   │
│ RIGHT NOW                        │
│ ▌[ ] Carbon monoxide kills…      │  danger
│ ▌[ ] Check your CO alarm…        │
│ ▌[ ] Pick one small room…        │
│ BY 6:10 PM (in about 4 h)        │
│ ▌[ ] Fridge food…                │
│ BY 7:40 PM                       │
│ ▌[ ] Leave for a warm place…     │
│ LATER (if still home)            │
│ ▌[ ] Below 50°F…                 │
│                                  │
│ 02 — The next 2 days             │
│ [chart]                          │
│                                  │
│ 03 — Make it more accurate       │
│ Indoor °F now [   ] [Add]        │
│ "Learned from your readings: …"  │
│ (sensor buttons if Checkpoint 8) │
│                                  │
│ 04 — "I'm OK" check-ins          │
│ Name [    ] Phone [    ]         │
│ Every [3 h ▾]                    │
│ preview message                  │
│ [ Text "I'm OK" ] [ Add reminder ]│
│                                  │
│ 05 — Safety card                 │
│ [ Open / print the safety card ] │
│                                  │
│ Need a warm place? 2-1-1 | 911   │  navy band
│ footer                           │
└──────────────────────────────────┘
```
Desktop (≥ 1024px): left column sticky (status strip, location line, countdown, other lines, chart); right column (leave-by card, plan, accuracy, check-in, card).

**Behavior:**
- The countdown ticks every 30 seconds (relative to the saved start time). No seconds shown, because they create stress and add nothing.
- When the countdown passes 0 for the danger line, the block switches to "Your home may be below 64°F now. Add a reading to check." and status goes to ACT NOW. If that comes from a reading the person just typed in, it says "Your home is below 64°F now." instead.
- Plan checkboxes persist in storage per outage.
- "Edit" returns to setup with fields filled.

### 7.4 `card.html`: safety card
- One US Letter page when printed (`print.css`: margins 0.5in, no header/footer/buttons, black text on white, keep sections from splitting).
- Screen view: header with "Print" and "Back" buttons and a language toggle; a "Both languages" option prints English on the front half / Spanish on the back half (two pages).
- Sections (text in `strings`, section 11.3): Carbon monoxide · Stay warm · Hypothermia signs · Medicine and food · Important numbers (with blank lines to write their own contact + power company).
- Opens from the app and works offline (cached by the service worker).
- `card.html?lang=es` opens in Spanish.

### 7.5 `how.html`: how it works
Sections:
1. The idea in one paragraph.
2. The model: the formula (rendered as text, no math library), what τ means ("the time it takes the inside-outside temperature gap to shrink by about 63%"), and the cooling-curve diagram.
3. Where the numbers come from: RMI home types table, danger lines table.
4. **Validation table** (section 12.2): the model vs. RMI's published results, with a sentence on what it does and doesn't prove.
5. Limitations (honest list: section 8.7).
6. Sources (all links).
7. **AI disclosure + what I built** (from `AI-LOG.md`, written by the human in their own words).

---

## 8. The model (`js/model.js`, `js/estimate.js`)

### 8.1 Physics in one paragraph
With no heat, a house cools toward the outdoor temperature, quickly at first and then more slowly, like a mug of hot chocolate cooling toward room temperature. This is Newton's law of cooling for a "lumped" house: `T(t) = Tout + (T0 − Tout) · e^(−t/τ)`. **τ (tau)** is the home's time constant in hours: small τ = leaky house that cools fast. Because the outdoor temperature changes hour to hour, we step forward through the forecast in 10-minute steps and apply the formula to each step.

### 8.2 Constants

```js
export const THRESHOLDS = { vulnerable: 64, healthy: 60, moderate: 50, severe: 40 }; // °F
// 64°F: RMI minimum safe for vulnerable people (≈ WHO 18°C); 60: lower edge of safe for healthy adults;
// 50: moderate cold stress begins; 40: severe cold stress. Source: RMI Hours of Safety.

export const HOME_PRESETS = { drafty: 18, older: 32, mid: 55, newer: 100 }; // τ in hours
// ESTIMATES back-calculated from RMI "Hours of Safety" (1950s home ≈ 18 h, 1980s ≈ 52 h, 2009 code ≈ 101 h).
// "older" (1960–1989) is between the 1950s and 1980s values; we choose the cautious side.

export const RANGE = { preset: [0.7, 1.4], fittedMany: [0.85, 1.15], fittedOne: [0.75, 1.3] }; // τ multipliers
export const STEP_MIN = 10;          // simulation step, minutes
export const HORIZON_H = 72;         // how far ahead we predict
export const LEAVE_BUFFER_H = 1.5;   // leave this long before crossing the danger line
```

### 8.3 Pure functions in `model.js`

```js
// Outdoor °F at unix time t (seconds), linear interpolation between forecast hours, clamped at the ends.
export function outdoorAt(series /* [{t, tempF}] sorted */, t) { … }

// Step the house through time. Returns [{t, tempF, outF}] every stepMin minutes from startTime.
export function simulate({ startTempF, tauHours, outdoor, startTime, hours = HORIZON_H, stepMin = STEP_MIN }) {
  // for each step: out = outdoorAt(outdoor, t + stepMin*30)   // midpoint of the step
  //                T   = out + (T - out) * Math.exp(-(stepMin/60) / tauHours)
}

// Hours from points[0] until tempF ≤ threshold (linear interpolation between steps).
// Returns 0 if already at/below, null if it doesn't happen within the simulated window.
export function timeToThreshold(points, threshold) { … }

// Least-squares fit of τ from readings while unheated. readings: [{t, tempF}] (first one is the anchor).
// y_i = ln((T_i − Tout)/(T_0 − Tout)) = −h_i/τ  →  τ = −Σh² / Σ(h·y)
// Skip readings with h ≤ 0 or ratio outside (0, 1). Return null if < 2 usable points or no cooling.
// Clamp result to [3, 400].
export function fitTau(readings, outdoorF) { … }

// Average outdoor temp over [t1, t2] (13 evenly spaced samples).
export function averageOutdoor(series, t1, t2) { … }

// Which danger line matters for this household.
export function dangerLine(household) { // household: {older, baby, medical, insulin, pets}
  return (household.older || household.baby || household.medical) ? THRESHOLDS.vulnerable : THRESHOLDS.moderate;
}
```

### 8.4 `estimate.js`: from inputs to a full result
**Input:**
```js
{
  now,              // unix seconds (passed in, never Date.now() inside)
  mode,             // "outage" | "prepare"
  outageStart,      // unix seconds (outage mode only)
  setpointF,        // thermostat setting before the outage (default 68)
  measured,         // [{t, tempF}] readings the user entered (may be empty)
  homeType,         // "drafty" | "older" | "mid" | "newer"
  household,        // {older, baby, medical, insulin, pets}
  outdoor,          // [{t, tempF}] hourly, must cover from outageStart (or now) to now + 72 h
}
```

**Steps:**
1. `tauPreset = HOME_PRESETS[homeType]`.
2. **Anchor** (where the cooling starts):
   - outage mode: `anchor = {t: outageStart, tempF: setpointF}`
   - prepare mode: `anchor = {t: now, tempF: setpointF}`
3. **Choose τ** (`tauSource`):
   - Collect readings `R` = measured readings after `anchor.t`, sorted by time, that are **below** the anchor temp. (A reading at or above the setpoint means something is heating the home: a fireplace, sun, people. In that case don't fit; just restart the simulation from that reading.)
   - If `R.length ≥ 2` and they span ≥ 30 minutes → `tau = fitTau([anchor, ...R], averageOutdoor(outdoor, anchor.t, last(R).t))`, `tauSource = "fittedMany"`.
   - Else if the latest reading is ≥ 1 h after the anchor and ≥ 1°F below it → `tau = fitTau([anchor, last(R)], avgOut)` (also when there are several readings that don't span 30 minutes yet; changed at Checkpoint 8) (the formula works with one point), `tauSource = "fittedOne"`.
   - Else `tau = tauPreset`, `tauSource = "preset"`.
   - If fitting returns null → fall back to preset.
4. **Current indoor temp** (`nowTempF`, `nowSource`):
   - If the latest measured reading is within the last 20 minutes → use it (`"measured"`).
   - Else if there is any measured reading → simulate from that reading to now (`"projected"`).
   - Else → simulate from the anchor to now (`"estimated"`).
5. **Forecast run:** `points = simulate({startTempF: nowTempF, tauHours: tau, outdoor, startTime: now})`.
6. **Range:** run again with `tau × RANGE[tauSource][0]` (pessimistic) and `tau × RANGE[tauSource][1]` (optimistic). Keep their `timeToThreshold` results and their point arrays (for the chart band).
7. **Hours to each line** for `vulnerable`, `healthy`, `moderate`, `severe`, and `line = dangerLine(household)`.
8. **Leave by** (only if the household is vulnerable): `leaveByH = max(0, hoursTo.line_pessimistic − LEAVE_BUFFER_H)`. Use the **pessimistic** run for safety. If hoursTo.line_pessimistic is null → no leave-by.
9. **Status level** (section 10.2) from the *central* `hoursTo.line` and `nowTempF`.
10. **Flags:** `belowFreezingSoon = min outdoor in next 24 h ≤ 32`, `mildWeather = min outdoor in next 72 h ≥ 55` (show "ColdClock is for cold weather. Your forecast stays mild." and skip the countdown).

**Output:**
```js
{
  tau, tauPreset, tauSource,
  nowTempF, nowSource,
  points, pointsLow, pointsHigh,      // central, pessimistic (fast), optimistic (slow)
  line,                               // 64 or 50
  hoursTo: { vulnerable, healthy, moderate, severe, line },        // central
  hoursToRange: { line: [fastH, slowH] },
  leaveByH,                           // null or hours from now
  level,                              // "calm" | "watch" | "warning" | "act"
  belowFreezingSoon, mildWeather,
  minOutdoorF,
}
```

### 8.5 Reference code for the core math (Claude may use this as-is)

```js
export function outdoorAt(series, t) {
  if (!series.length) throw new Error("empty forecast");
  if (t <= series[0].t) return series[0].tempF;
  const last = series[series.length - 1];
  if (t >= last.t) return last.tempF;
  let lo = 0, hi = series.length - 1;               // binary search
  while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (series[mid].t <= t) lo = mid; else hi = mid; }
  const a = series[lo], b = series[hi];
  return a.tempF + ((t - a.t) / (b.t - a.t)) * (b.tempF - a.tempF);
}

export function simulate({ startTempF, tauHours, outdoor, startTime, hours = 72, stepMin = 10 }) {
  if (!(tauHours > 0)) throw new Error("tau must be positive");
  const points = [];
  const steps = Math.round((hours * 60) / stepMin);
  const decay = Math.exp(-(stepMin / 60) / tauHours);
  let T = startTempF;
  for (let i = 0; i <= steps; i++) {
    const t = startTime + i * stepMin * 60;
    points.push({ t, tempF: T, outF: outdoorAt(outdoor, t) });
    const out = outdoorAt(outdoor, t + stepMin * 30);
    T = out + (T - out) * decay;
  }
  return points;
}

export function timeToThreshold(points, threshold) {
  if (points[0].tempF <= threshold) return 0;
  for (let i = 1; i < points.length; i++) {
    if (points[i].tempF <= threshold) {
      const a = points[i - 1], b = points[i];
      const f = (a.tempF - threshold) / (a.tempF - b.tempF);
      return (a.t + f * (b.t - a.t) - points[0].t) / 3600;
    }
  }
  return null;
}

export function fitTau(readings, outdoorF) {
  if (readings.length < 2) return null;
  const r0 = readings[0];
  let sumHY = 0, sumHH = 0, used = 0;
  for (const r of readings.slice(1)) {
    const h = (r.t - r0.t) / 3600;
    const ratio = (r.tempF - outdoorF) / (r0.tempF - outdoorF);
    if (h <= 0 || !(ratio > 0) || ratio >= 1) continue;
    const y = Math.log(ratio);
    sumHY += h * y; sumHH += h * h; used++;
  }
  if (!used || sumHY >= 0) return null;
  return Math.min(400, Math.max(3, -sumHH / sumHY));
}
```

### 8.6 Worked example (put in `how.html` and the video)
North Texas, older home (τ = 32 h), heat was 68°F, power out at 2:00 PM, outdoor steady 20°F.
- Hours to 64°F: 32 · ln(48/44) ≈ **2.8 h** → about 4:50 PM.
- Hours to 50°F: 32 · ln(48/30) ≈ **15.0 h** → about 5:00 AM.
- Hours to 40°F: 32 · ln(48/20) ≈ **28.0 h**.
(Have Claude compute these with the real code in a test so the numbers in the video match the app exactly.)

### 8.7 Limitations (show on `how.html`; mention in video)
- One-number model of a whole house: it ignores which room you're in, sunlight warming the home in the day, body heat from people, and wind (wind makes homes cool faster; we have no good source for how much, so we don't adjust).
- Home-type presets are estimates from one modeling study (RMI), so we show a range and let readings correct it.
- Assumes no heat source. If you have a safe heat source, add readings and the app will see the slower cooling.
- It's a planning tool, not a safety guarantee. It never tells anyone it's safe to stay.

---

## 9. Data, storage, offline

### 9.1 Location (`js/geo.js`)
1. **ZIP → lat/lon:** `GET https://api.zippopotam.us/us/{zip}` → `places[0].latitude`, `places[0].longitude`, `places[0]["place name"]`, `places[0]["state abbreviation"]`.
2. **Fallback** if that fails: `GET https://geocoding-api.open-meteo.com/v1/search?name={zip}&count=1&countryCode=US&language=en` → `results[0].latitude/longitude/name/admin1`.
3. **"Use my location":** `navigator.geolocation.getCurrentPosition` (timeout 10 s, maximumAge 10 min). Show place name via reverse lookup? **No**; just show "Your location" to avoid another API.
4. Both geocoders are unverified for CORS: **test them in Checkpoint 4 first.** If both fail from the browser, bundle a ZIP centroid table for Texas only (`js/data/tx-zips.js`, from the Census ZCTA gazetteer file) and note it in the README.

### 9.2 Forecast (`js/forecast.js`)
```
GET https://api.open-meteo.com/v1/forecast
  ?latitude={lat}&longitude={lon}
  &hourly=temperature_2m
  &temperature_unit=fahrenheit
  &timeformat=unixtime
  &past_days=3
  &forecast_days=4
  &timezone=auto
```
- Normalize to `[{t: hourly.time[i], tempF: hourly.temperature_2m[i]}]`, drop nulls.
- `past_days=3` gives the outdoor history from the outage start (outage max 72 h back).
- Cache the response in storage with a timestamp; reuse if < 30 minutes old and the location matches.
- Credit "Weather data by Open-Meteo.com" with a link (required by CC BY 4.0). Open-Meteo's free tier is non-commercial; fine for a hackathon project.

### 9.3 Weather alerts (`js/alerts.js`), best effort
- `GET https://api.weather.gov/alerts/active?point={lat},{lon}` with header `Accept: application/geo+json`.
- Show only `features[].properties.event` (+ `headline` on tap) for events whose `event` contains Winter, Ice, Freeze, Cold, Blizzard, Wind Chill, or Snow.
- This endpoint/field use is **unverified**: if it errors, hide the alert box silently. Never block the app on it.

### 9.4 Storage (`js/store.js`)
- Wrap every `localStorage` call in try/catch (private mode can throw). If storage fails, the app still works for the session.
- Keys (prefix `cc:`):
  - `cc:lang` → "en" | "es"
  - `cc:setup` → `{zip, lat, lon, placeName, mode, outageStart, setpointF, homeType, household}`
  - `cc:readings` → `[{t, tempF, source: "manual" | "sensor"}]` (cleared when a new outage starts or setup's outageStart changes)
  - `cc:forecast` → `{lat, lon, fetchedAt, series}`
  - `cc:plan-done` → `{[outageStart]: [itemId,…]}`
  - `cc:contact` → `{name, phone, everyH}`
  - `cc:last` → last result summary for offline display `{savedAt, answers, line, nowTempF, hoursTo, leaveByH, belowFreezingSoon, mildWeather, minOutdoorF}`; `answers` ties it to one home and outage

### 9.5 Demo mode (`js/demo.js`)
- Triggered by `app.html?demo=1` or the demo button. **Never calls any API.**
- Place: "Plano, TX (demo freeze, not today's weather)".
- Outdoor series: from now − 72 h to now + 96 h hourly: `tempF = 14 + 7 * cos(2π * (localHour − 15) / 24)` (lows ~7°F before dawn, highs ~21°F mid-afternoon), similar to a hard North Texas freeze.
- Household: someone 65+ and insulin checked; home type 1990–2009; outage started 2 h ago; heat was set to 71°F. (Changed at Checkpoint 3: the original 1960–1989 / 68°F / 3 h ago was already below 64°F at every hour, so the demo was always "Act now". This version shows "Warning" with about 4.5–6 h left at most hours.)
- A visible "DEMO" label in the status strip at all times.

### 9.6 Offline / PWA
- `manifest.webmanifest`: name, short_name, start_url `./app.html`, scope `./`, display `standalone`, theme_color `#0B1A2C`, background_color `#F7F1E8` (the Winter Night tokens), icons (192, 512, maskable 512).
- `sw.js`:
  - Precache on install (versioned cache name `cc-v1`, bump on every deploy): all HTML, CSS, JS, fonts, icons.
  - Same-origin GET: **cache-first**, then network. On localhost it's network-first, so edits show up while developing.
  - API requests (Open-Meteo, zippopotam, weather.gov): **network-only** (the app caches the data itself in storage).
  - On activate, delete old caches.
- Offline behavior: if the forecast can't be fetched but `cc:forecast` exists for this location (even if old, as long as it still covers the present, about 4 days) → use it and show the banner "You're offline. Using the forecast from [time]." If nothing cached → show `cc:last` summary + the plan + the card link, and say "Connect once to update the countdown."
- GitHub Pages serves from `/coldclock/`, so **use only relative paths** everywhere (`./css/…`, not `/css/…`).

---

## 10. UI logic details

### 10.1 Formatting (`js/i18n.js`)
- Durations: `< 1 h` → "45 min"; else "5 h 32 min" (round minutes; if 60 → carry). Over 72 h → "more than 3 days".
- Clock times: `Intl.DateTimeFormat(locale, {weekday: "short", hour: "numeric", minute: "2-digit"})` with locale `en-US` / `es-US`. Show the weekday only if not today.
- Temperatures: whole °F in the UI (`Math.round`), one decimal only in the readings list.
- Never show more precision than we have.

### 10.2 Status levels
Based on central `hoursTo.line` (H) and whether we're past it:

| Level | Condition | Strip text (EN) | Color |
|---|---|---|---|
| `calm` | H > 12 or never in 72 h | "CALM: Your home should stay above {line}°F for a while. Get ready anyway." | ok |
| `watch` | 6 < H ≤ 12 | "WATCH: Make your plan now." | watch |
| `warning` | 2 < H ≤ 6 (or leave-by within 2 h) | "WARNING: Leave by {time}." (vulnerable) / "WARNING: It will get cold soon." | warn |
| `act` | H ≤ 2, or already below | "ACT NOW: Get somewhere warm." | danger |

For non-vulnerable households, also go to `act` when `hoursTo.severe ≤ 2` or `nowTempF ≤ 45`.

### 10.3 The chart (`js/chart.js`), hand-written SVG, no library
- `viewBox="0 0 720 320"`, responsive width 100%.
- Padding: left 48, right 16, top 16, bottom 40.
- **X axis:** from `min(anchor.t, first reading t, now − 2h)` to `now + span`, where `span = clamp((hoursTo.severe ?? hoursTo.moderate ?? 36) + 8, 24, 72)` hours. Ticks every 6 h labeled with short clock time ("6 PM", "Tue 12 AM"); a "NOW" vertical line (1.5px `--ink`, label above in mono).
- **Y axis:** `yMin = floor(min(min outdoor in range, 30) / 10) * 10`, `yMax = ceil(max(setpoint, max reading, 70) / 10) * 10`. Ticks every 10°F.
- **Background bands** behind everything (very light fills): ≥ 64 ok-bg, 50–64 watch-bg, 40–50 warn-bg, < 40 danger-bg. Dashed 1px lines at 64/50/40 with labels at the right edge in mono `--fs-xs`.
- **Past (before now):** if readings exist, plot them as 5px `--chart-reading` dots; the simulated past from the anchor as a thin dotted indoor line.
- **Future:** uncertainty band = polygon between `pointsLow` and `pointsHigh` filled `--chart-band`; central indoor line 3px `--chart-indoor`; outdoor forecast 2px dashed `--chart-outdoor`.
- **Marker** where the central line crosses the danger line: small circle + label "64°F · 9:40 PM".
- Text in SVG uses the same fonts (set `font-family` via CSS).
- Accessibility: `role="img"`, `aria-label` = "Predicted indoor temperature. Drops below 64°F around 9:40 PM Tuesday." + a visually hidden `<table>` with hourly predictions for the next 24 h.
- Redraw on resize only if the width bucket changes (no need, since the viewBox scales; just don't redraw).

### 10.4 Readings ("Make it more accurate")
- Input: °F, 20–90, one decimal allowed, + "Add" button. Each reading gets `t = now`.
- After adding: re-run `estimate` → update everything → show the τ message:
  - preset: "Using the typical cooling speed for your type of home. Add 2 readings at least 30 minutes apart to learn your home's real speed."
  - fittedOne: "Learned from your reading: your home is losing heat **faster/slower** than a typical [home type]." (faster if tau < preset × 0.9, slower if > × 1.1, else "about as fast as")
  - fittedMany: same sentence + "(from N readings)".
- Show the readings list (time + °F) with a remove (×) button per reading.
- A reading above the setpoint → message: "That's warmer than your heat was set to. Do you have a heat source? We'll start the countdown from this reading." (No fit.)

### 10.5 ESP32 sensor (Checkpoint 8, optional)
**Hardware:** Seeed XIAO ESP32-C3 + DS18B20 temperature sensor (waterproof probe version is fine). Wiring: DS18B20 VDD → 3V3, GND → GND, DATA → D2 (GPIO4), **4.7 kΩ resistor between DATA and 3V3**. Powered by USB from the laptop (the laptop runs on battery in an outage).

**Firmware** (`firmware/coldclock_sensor/coldclock_sensor.ino`): libraries `OneWire` and `DallasTemperature` (Arduino Library Manager). Every 10 s: request temperature, convert to °F, print one line of JSON over Serial at 115200 baud:
```
{"tempF":63.4,"ok":true}
```
If the sensor isn't found: `{"ok":false,"error":"no sensor"}`. Board: "XIAO_ESP32C3" in the Arduino IDE with the esp32 board package. Turn on "USB CDC On Boot" so Serial goes over USB.

**Web Serial (`js/sensor.js`):**
- Only shown if `"serial" in navigator` (Chrome/Edge desktop). Otherwise show "USB sensors need Chrome or Edge on a computer. You can still type readings."
- `requestPort()` → `open({baudRate: 115200})` → read through `TextDecoderStream`, split on `\n`, `JSON.parse` each line (ignore bad lines).
- Store a sensor reading at most once every 5 minutes (so readings don't flood storage), but show the live value on screen every 10 s.
- Disconnect button. Handle unplugging (catch the read error → "Sensor disconnected").

**Simulated sensor (demo only, works everywhere):**
- Button "Simulate a sensor (demo)". Runs a sped-up clock: **each real second = 10 simulated minutes**, for 36 seconds (6 simulated hours).
- The "true" house cools with `τ_true = 0.6 × preset` (a draftier house than the user thought) plus ±0.2°F noise, so the countdown visibly **gets shorter** as the app learns. This is the demo's "wow" moment.
- A banner shows "Demo clock: 1 second = 10 minutes."
- When it ends, leave the results on screen and offer "Reset demo."

### 10.6 Check-in (`js/checkin.js` pure + UI in app.js)
- Fields: name, phone, interval (2/3/4/6 h, default 3). Saved to `cc:contact`.
- Message (EN): `I'm OK at {time}. Inside it's about {temp}°F. ColdClock says about {left} until {line}°F. If you don't hear from me by {next}, please call or come check on me.` (ES in strings.) If there's no countdown: `I'm OK at {time}. If you don't hear from me by {next}, please call or come check on me.`
- **SMS link:** `sms:{phone}?&body={encodeURIComponent(msg)}` (the `?&body=` form is commonly used to work on both iOS and Android; **verify on both phones in Checkpoint 7** and adjust if needed). If no phone, `sms:?&body=…` (user picks the contact).
- "Copy message" button (Clipboard API, with fallback of selecting the text).
- **Calendar reminder:** "Add reminder" downloads `coldclock-checkin.ics`:
  ```
  BEGIN:VCALENDAR
  VERSION:2.0
  PRODID:-//ColdClock//EN
  BEGIN:VEVENT
  UID:{random}@coldclock
  DTSTAMP:{now UTC, YYYYMMDDTHHMMSSZ}
  DTSTART:{next check-in UTC}
  DURATION:PT10M
  SUMMARY:ColdClock: text "I'm OK" to {name}
  DESCRIPTION:Open ColdClock and send your check-in.
  BEGIN:VALARM
  TRIGGER:PT0M
  ACTION:DISPLAY
  DESCRIPTION:Time to check in with {name}
  END:VALARM
  END:VEVENT
  END:VCALENDAR
  ```
  Lines end with `\r\n`. The file is generated client-side with a Blob. (Phones handle the reminder even if the browser is closed, which is the point.)
- Be honest in the UI: "ColdClock can't send texts by itself. It opens your phone's messages app with the text ready to send."

### 10.7 Landing mini-widget (`js/landing.js`)
- Runs `estimate()` on demo data and renders a compact countdown (big mono number + one line + a 120×40 sparkline SVG of the indoor line). Updates every 30 s. Links to `app.html?demo=1`.

---

## 11. Action plan rules (`js/plan.js`)

`buildPlan(result, household, now)` returns `[{id, atH, level, textKey}]` sorted by `atH` then by level (danger first). Grouping in the UI: `atH < 0.25` → "Right now"; otherwise "By {clock time} (in about {duration})"; items after the danger line → "Later (if you're still home)".

### 11.1 Rules

| id | When it appears | atH | Level | Text key | Source |
|---|---|---|---|---|---|
| `co` | always | 0 | danger | `p_co` | CDC power outage page |
| `coAlarm` | always | 0 | info | `p_coAlarm` | CDC |
| `medical` | household.medical | 0 | danger | `p_medical` | DSHS (device deaths) |
| `oneRoom` | always | 0 | info | `p_oneRoom` | general practice (keep wording general) |
| `layers` | always | 0 | info | `p_layers` | CDC winter weather |
| `charge` | outage mode | 0 | info | `p_charge` | general |
| `pipes` | belowFreezingSoon | 0 | watch | `p_pipes` | Illinois Extension |
| `insulin` | household.insulin | 0 | watch | `p_insulin` | FDA |
| `pets` | household.pets | 0 | info | `p_pets` | general |
| `leave` | vulnerable && leaveByH != null | leaveByH | danger | `p_leave` | RMI 64°F line |
| `leaveNonVuln` | !vulnerable && hoursTo.moderate != null | max(0, moderate − 1.5) | warn | `p_leave` | RMI |
| `fridge` | outage mode | hours until outageStart + 4 h (≥ 0) | info | `p_fridge` | CDC (4 h fridge, 48/24 h freezer) |
| `moderate` | hoursTo.moderate != null | hoursTo.moderate | warn | `p_moderate` | CDC hypothermia signs |
| `severe` | hoursTo.severe != null | hoursTo.severe | danger | `p_severe` | CDC |
| `prepare` | prepare mode | 0 | info | `p_prepare` | general |

### 11.2 Plan text (English; Spanish versions go in `es.js`, reviewed by a native speaker)
- `p_co`: "Carbon monoxide kills. Never run a car in a garage, even with the door open. Never use a grill, camp stove or gas oven to heat your home. Keep a generator at least 20 feet from windows and doors. Headache, dizziness or nausea? Get everyone outside and call 911."
- `p_coAlarm`: "Make sure your carbon monoxide alarm has working batteries."
- `p_medical`: "Someone needs a powered medical device. Check how long its battery lasts. If it won't last, go somewhere with power now. Call the device supplier. Call 911 if anyone has trouble breathing."
- `p_oneRoom`: "Pick one small room in the middle of the house. Close the door, cover the windows with blankets, and keep everyone together there."
- `p_layers`: "Wear layers, a hat and socks, even indoors. Use blankets and sleeping bags. Eat and drink: food helps your body make heat."
- `p_charge`: "Charge phones and power banks while you can. Lower screen brightness to save battery."
- `p_pipes`: "It will drop below freezing outside. Let faucets drip and open the cabinet doors under sinks so pipes don't burst."
- `p_insulin`: "Keep the fridge closed. Unopened insulin can be kept at room temperature (59–86°F) for up to 28 days. Never use insulin that has frozen."
- `p_pets`: "Bring pets inside, into your warm room."
- `p_leave`: "Leave for a warm place: family or friends with power, or a warming center (call 2-1-1). Go early, before the roads and your home get worse."
- `p_fridge`: "After about 4 hours with no power, throw away meat, milk and leftovers from the fridge. A full freezer stays safe about 48 hours (24 if half full)."
- `p_moderate`: "Below 50°F inside. Watch for hypothermia: shivering, confusion, slurred speech, very sleepy. Don't let anyone sleep alone in the cold."
- `p_severe`: "Below 40°F inside: severe danger. Go somewhere warm now. Call 911 if anyone is confused, very sleepy, or has stopped shivering."
- `p_prepare`: "Before the storm: charge everything, find your nearest warming center (call 2-1-1), fill your car's gas tank, and print the safety card."

### 11.3 Safety card text
Sections and lines (EN; ES translated):
1. **Carbon monoxide (CO): the silent killer.** Never heat your home with a gas oven, grill, or camp stove. · Never run a car in a garage, even with the door open. · Generators go OUTSIDE, 20+ feet from doors and windows. · Headache, dizziness, nausea or confusion? Get outside. Call 911. · Poison Control: 1-800-222-1222.
2. **Stay warm.** Gather everyone in one small room. Cover windows. · Wear layers, hats and socks. Eat and drink water. · 64°F is the minimum safe temperature for older adults and babies. · Too cold? Go to friends, family, or a warming center (2-1-1).
3. **Hypothermia signs: call 911.** Shivering, tiredness, confusion, slurred speech, memory loss. · Babies: bright red, cold skin, very low energy. · Body temperature below 95°F is an emergency.
4. **Medicine and food.** Unopened insulin: OK at 59–86°F for up to 28 days. Never use frozen insulin. · Fridge food: safe about 4 hours without power. Keep doors closed. · Freezer: about 48 hours if full, 24 if half full.
5. **Important numbers.** Emergency: 911 · Warming centers and help: 2-1-1 · My check-in person: ________ · My power company: ________
Footer: "Sources: CDC, FDA, RMI. ColdClock gives general safety information, not medical advice."

---

## 12. Testing

### 12.1 Unit tests (`node --test`)
`model.test.mjs`:
- Constant outdoor: matches the closed form `τ·ln((T0−Tout)/(Tth−Tout))` within 0.05 h.
- Smaller τ crosses sooner.
- Threshold below outdoor temp → `null`.
- Already below → `0`.
- `fitTau` recovers τ = 25 from synthetic readings within 0.5; works with exactly one reading after the anchor; returns null for flat readings; clamps to [3, 400].
- `outdoorAt` interpolation and clamping.
- **RMI check:** τ = 18, start 68°F, outdoor −10°F → time to 40°F ≈ 8.0 h (±0.2).

`estimate.test.mjs`:
- Outage mode with no readings: `nowTempF` is below setpoint and above outdoor; `nowSource === "estimated"`.
- Prepare mode: `nowTempF === setpointF`.
- Two readings 1 h apart → `tauSource === "fittedMany"`.
- A reading above the setpoint → no fit, simulation restarts from it.
- Pessimistic hours ≤ central ≤ optimistic.
- Vulnerable household → line 64 and a `leaveByH`; non-vulnerable → line 50.
- Mild forecast (all ≥ 55°F) → `mildWeather === true`.
- Level boundaries: 12.01 h → calm, 12 → watch, 6 → warning, 2 → act.

`plan.test.mjs`:
- `co` is always first.
- `medical` appears only when `household.medical`.
- `pipes` appears only when `belowFreezingSoon`.
- `leave` time equals `leaveByH`.
- Prepare mode has `prepare` and no `fridge`.

`checkin.test.mjs`:
- Message includes the name-free text, temp, and next time.
- SMS link encodes spaces and the degree sign.
- ICS has CRLF line endings, `BEGIN:VCALENDAR`, a `VALARM`, and a UTC `DTSTART` ending in `Z`.

### 12.2 Validation table (for `how.html`, generated by a small script `test/validate.mjs` that prints a markdown table)
For each RMI home type (1950s, 1980s, 2009 code, Zero Energy Ready, Passive House): RMI's hours above 40°F (8, 23, 45, 61, 152) vs. ColdClock's hours using the back-calculated τ (≈ 18, 52, 101, 137, 340) under RMI's conditions (68°F start, about −10°F average outdoor). **Be honest in the text:** the presets were back-calculated from these same RMI numbers, so matching them shows the code is implemented correctly; it does not prove the model is accurate for every home. That's why the app learns from readings. (If the human runs a real overnight test with the ESP32 or a thermometer in a room with the heat off, add that result here.)

### 12.3 Manual QA (`docs/qa.md`)
Test matrix: iPhone Safari, Android Chrome, desktop Chrome, desktop Safari or Firefox. For each:
- [ ] Setup with ZIP 75024; with "Use my location"; with a bad ZIP (shows error)
- [ ] Outage mode with/without measured temp; prepare mode
- [ ] Each status level reachable (try home types and setpoints)
- [ ] Plan items all reachable (use the combinations listed)
- [ ] Add reading → message changes; remove reading
- [ ] Check-in SMS opens with the right text; .ics adds a calendar event with an alert
- [ ] Safety card prints on one page per language
- [ ] Español switches every word, including the chart labels and date formats
- [ ] Offline after first visit: app, last countdown, card
- [ ] Add to home screen; opens standalone
- [ ] 200% zoom, keyboard-only, screen reader reads the countdown
- [ ] Demo mode with Wi-Fi off

---

## 13. Delivering it to the judges

### 13.1 Demo video (3:00–3:30, screen recording of the **live** site + voice)

| Time | What's on screen | What you say (draft, rewrite in your own words) |
|---|---|---|
| 0:00–0:20 | Black screen with one line of text, then the app | "In February 2021, 246 people died in the Texas freeze. Most died of cold, and most of them were 60 or older. The question nobody could answer: how long is my house safe?" |
| 0:20–1:20 | Fill setup as a grandma in Plano: 65+, insulin, power out 3 h ago, heat at 68 → countdown | "Here's ColdClock. Four questions. It says this home drops below 64°F, the safe minimum for older adults, around 9:40 tonight, and she should leave by 7:40." |
| 1:20–1:50 | Scroll the plan | "Then a plan in order. Carbon monoxide first, because in that one week there were more than 1,400 CO poisonings in Texas, and 42% were kids." |
| 1:50–2:30 | Add a reading (or the ESP32 / simulated sensor), countdown shortens | "Every house is different. Add a thermometer reading, or plug in this ESP32 sensor I built, and ColdClock learns how fast *this* house is losing heat. This one's draftier than average, so the countdown just dropped by two hours." |
| 2:30–2:50 | Check-in SMS + safety card in Spanish + offline | "It writes an 'I'm OK' text to a family member, ready to send, works in Spanish, and works offline once loaded." |
| 2:50–3:20 | `how.html` formula + limitations + what's next | "Under the hood it's Newton's law of cooling, run through the real forecast. I wrote and tested the model; here's what AI helped with. It's an estimate, not a guarantee. Next: learning from smart thermostats before the outage." |

Rules: show something working by 0:30; record the real live URL; no slides except the first line; speak with energy; captions on.

### 13.2 Devpost write-up (`docs/devpost.md`)
Keep Devpost's template headings and add these:
- **Inspiration:** the 2021 freeze numbers (section 1 table only), a personal North Texas angle in the human's own words.
- **What it does:** 4 bullets matching section 4.
- **Why it's creative:** "Weather apps forecast the outdoors. ColdClock forecasts the inside of your house, and learns your house from one thermometer reading."
- **Does it work? Try it:** live link, `app.html?demo=1` link, "works offline," the test count ("N automated tests"), the validation table.
- **How we built it:** stack (plain HTML/CSS/JS, Open-Meteo, NWS, GitHub Pages, optional XIAO ESP32-C3 + DS18B20), architecture (pure model files + UI file).
- **What AI built vs. what I built:** see 13.3.
- **Challenges, What we learned, What's next** (smart thermostat history, push reminders in a native app, more languages, a real validation study with sensors in several homes).
- **Limitations:** from 8.7.

### 13.3 `AI-LOG.md`: honest disclosure (rules require it; it also scores under "How well you explain it")
After each checkpoint, append:
```
## Checkpoint N: <name> (date)
- Claude Code wrote: …
- I wrote / changed by hand: …
- Decisions I made: …
- What I learned: …
```
The human writes the final disclosure for Devpost **in their own words** from this log. Be specific (e.g., "I chose the danger lines and plan rules from CDC/RMI sources; Claude Code wrote the chart drawing code; I wrote the ESP32 firmware and debugged the wiring").

---

## 14. After the hackathon: app stores (not before Dec 20)
- The PWA can already be installed from the browser.
- To publish: wrap with **Capacitor** (keeps this same web code) → Xcode / Android Studio projects.
- Apple Developer Program: $99/year and an age requirement, so a parent/guardian would likely enroll. Google Play: one-time $25.
- Apple often rejects apps that are just a website in a wrapper. Add real native value first: scheduled local notifications for check-ins (Capacitor Local Notifications), a home-screen widget showing the countdown, background sensor connection over Bluetooth LE (ESP32-C3 supports BLE).
- Model/effort for that phase: Opus 5.5, high.

---

## 15. Definition of done (whole project)
- [ ] Live link works on phones and desktop, in English and Spanish, and offline after first load
- [ ] `app.html?demo=1` works with no internet
- [ ] All unit tests pass; validation table on `how.html`
- [ ] No invented numbers; every stat links to a source in section 1
- [ ] Looks like section 6 (no gradients, no emoji, no generic cards), approved by the human
- [ ] Lighthouse: Accessibility ≥ 95, Performance ≥ 90 on mobile
- [ ] Total page weight < 400 KB (fonts included), no third-party scripts, no trackers
- [ ] README with what it is, live link, how to run locally (`python3 -m http.server` then open `http://localhost:8000/`), how to run tests, sources, license
- [ ] Video uploaded, Devpost complete, AI disclosure written by the human
- [ ] Submitted before 12:00 PM CST Sun Dec 20
