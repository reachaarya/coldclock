# Weather, climate, emergency and outage sites with a premium-minimal look (inspiration for ColdClock)

**Method and limits.** I checked every site on 2026-12-13 by downloading its live homepage HTML and linked CSS, then pulling out design tokens: font families, weights, letter-spacing, border-radius and hex colors. For copy I used WebFetch. **I did not look at screenshots.** Phrases like "warm off-white background" come from CSS values, not from seeing the rendered page. Claims about how a page looks, as opposed to its token values, are inferences. Before borrowing anything, open each URL and look at it.

## Which weather, climate/energy/outage, and emergency sites are live and actually have this refined look?

### Takeaway
Out of about 22 candidates, **Base Power** (home outage backup) is the closest match. Its tokens include a greige `#F0EEEB`, an orange accent `#ED6C30`, the PP Neue Montreal neo-grotesk, pill buttons and a dark photo hero. Next come **Watch Duty** (warm off-white `#F3F3F0`, amber accent, mono uppercase eyebrows), **Electricity Maps** (warm stone neutrals, very tight tracking) and **SPAN** (near-black on off-white, 20px cards, battery "how long it will last"). **Weather Strip**, **tado°** and **Hello Weather** are partial matches: one for the warm palette and timeline, one for the heating-app cards, one for the dark mode. Most weather brands are not a match: Tomorrow.io, Zoom Earth, Mercury's site and Carrot are either dated, bold and blue, or could not be verified.

### Cited Findings

**Recommended shortlist (8), all returned HTTP 200 on 2026-12-13**

1. **Base Power**, https://www.basepowercompany.com/ (strongest match; home battery backup for outages)
   - Title "Save money. Stay powered. | Base Power". Hero H1 "Save money. Stay powered." Subhead: "Base brings affordable, reliable energy and whole-home backup to homes across Texas… battery backup that kicks in automatically." The one CTA is "See pricing for your home". — [Base Power](https://www.basepowercompany.com/)
   - Fonts declared with @font-face: **PP Neue Montreal** (main sans), plus "Clarendon Wide" (display) and "Dahlia Blues" (script). The most common colors are deep greens `#084D41` / `#1E4D2B`, warm greys `#54524F` / `#7F7D7A` / `#A9A8A7`, the **greige `#F0EEEB`** (the user's "#F2F0ED-ish"), near-black `#0B0E0F` / `#292826`, lime `#D0F585` / `#B2DD79`, and **orange `#ED6C30`**. Letter-spacing tokens include `-.03em`. Radii are 8 / 12 / 16 / 32px, `rounded-xl` (64 uses) and `rounded-full` (55 uses, so pills and circles). — [Base Power](https://www.basepowercompany.com/) (CSS/class extraction)
   - The H1 is white ("text-inverse") over a photo with a top-and-bottom black gradient scrim, `linear-gradient(to bottom, rgba(0,0,0,.64) 0%, transparent 40–46%, rgba(0,0,0,.62) 84–100%)`. It uses `font-semibold` (600), not light. There is also a translucent `bg-[#f0eeeb]/35` element, which is likely a glassy overlay. — [Base Power](https://www.basepowercompany.com/)
   - Stat copy: "$695" one-time backup, "$19/mo", "40,000+" homeowners, and "Days of backup". — [Base Power](https://www.basepowercompany.com/)

2. **Watch Duty**, https://www.watchduty.org/ (nonprofit wildfire, flood and outage alerts)
   - H1 "Real-Time Disaster Intelligence You Can Trust". Step labels are "Monitor / Prepare / Respond". CTAs: "Get the App", "Try now", "Use in Web Browser". Alerts "include power outages, red flag warnings, and anticipated water level changes in one feed". — [Watch Duty](https://www.watchduty.org/)
   - Design tokens from the Webflow CSS: headings and body in **Inter**, eyebrow/mono in **Roboto Mono**, and **IBM Plex Serif** as an accent. Colors: `--dark-primary #1A1A1A`, `--accent-primary #F2A900` (amber), `--background-secondary #F3F3F0` (warm off-white), `--tag-primary #C0C0B159` (translucent stone tag). Semantic extended colors: red `#DA1015`, orange `#FF7900`, blue `#0E61B3`, green `#00A85C`. Radii: xsmall .25rem, small .5rem, medium .75rem, large 1rem, xlarge 1.25rem, full 999px. Letter-spacing `.1em` appears 21 times (uppercase mono eyebrows) and `-.01em` / `-.03em` on headings. Weights are mostly 500. — [Watch Duty CSS](https://cdn.prod.website-files.com/695fe5e60e4fac5e59c2b8f9/css/watch-duty.webflow.shared.1b4f57bfc.min.css)

3. **Electricity Maps**, https://www.electricitymaps.com/ (live grid carbon data)
   - H1 "The world's most comprehensive electricity data platform". — [Electricity Maps](https://www.electricitymaps.com/)
   - Built in Framer. Fonts: **Inter** (main) plus "Formular" and "Fragment Mono". Weight 500 dominates (113 uses). Tracking is very tight on display sizes: `-.05em` (13), `-.06em` (13), `-.04em`, and up to `-0.08em`. Warm stone neutrals `#EBE7E1`, `#F5F4F2`, `#E6E5DF`, with `#0A0A0A` text. Accent `rgb(0,153,255)` blue, plus a green-to-amber data ramp (`#33B753`, `#97C85E`, `#E3C852`, `#F1DE00`, `#CA7524`). Radii 12 / 15 / 20px. — [Electricity Maps](https://www.electricitymaps.com/)
   - Accessibility flag: the Framer font sizes include **9px (12 uses) and 11px (32 uses)**. — [Electricity Maps](https://www.electricitymaps.com/)
   - The web app at app.electricitymaps.com returned a Cloudflare "Just a moment..." challenge to my fetch, so I could not inspect it. — [app.electricitymaps.com](https://app.electricitymaps.com/)

4. **SPAN**, https://www.span.io/ (smart electrical panel with battery backup)
   - H1 "Harness your power". Eyebrows include "Home battery system", "Storage & solar ready", "Controlled from anywhere". The copy says users can "instantly check how long your battery will last" and "power through outages with 40% longer battery life". — [SPAN](https://www.span.io/)
   - Tokens: **Graphik** (@font-face) with Space Grotesk as a secondary face. Mostly near-black `#1F1F1F` on off-white `#FAFAFA` (31 uses each), greys `#B0B0B1` / `#6F7070` / `#EFEFEF`, and a pink-red accent `#F72A63`. Radii 20px / 1.25rem (cards), 50% / 100% (circles), 4px. Weights skew bold (700 ×75, 600 ×46), so the type is heavier than the user's taste. App screenshots have no alt text. — [SPAN](https://www.span.io/)

5. **Weather Strip**, https://www.weatherstrip.app/ (iOS/Mac weather app)
   - H1 "Forecasts at a glance. Record-setting details." It has a week-long hourly forecast "strip", "Extreme weather warnings from NOAA, shown on the forecast timeline", 23 widget styles, and forecasts from Foreca, Apple Weather and NWS. — [Weather Strip](https://www.weatherstrip.app/)
   - Tokens: system font (`-apple-system`) with weights **300** and 500 and slight positive tracking (.01–.03em). Warm palette: sand `#E0CEBB`, peach `#FFF0E2`, burnt orange `#CB6B02`, deep red `#820000`, pale yellow `#FDFFAE`. Radii 24px / 26px (rounded device and card frames). Image files on the page include `cold-iphone.png`. — [Weather Strip](https://www.weatherstrip.app/)

6. **tado°**, https://www.tado.com/en (smart heating and thermostats)
   - Tokens: **Figtree** as both primary and headline font, base size 18px desktop / 16px mobile. Card radius tokens (`--components--cards--border-radius--br-regular/medium`) with literal values 16 / 20 / 24 / 32px, plus 300px and pill badges (`--badges--border-radius--br-pill`). Palette: near-blacks `#0C0C0C` / `#12111D`, **amber-orange `#FFA900` / `#FF9D00` / `#FFBE00`**, `#FAFAFA` / `#EFEFEF` surfaces, red `#FF2D46`. Weights 500 / 600 / 400 / 300. — [tado°](https://www.tado.com/en)

7. **Hello Weather**, https://helloweather.com/ (dark weather app site)
   - Tokens: **GT America** and **Saans** (both neo-grotesks), letter-spacing `-1px`. Colors: dark ink `#11151D` / `#13151D` / `#1E243C`, gold accent `#FFD586`, lavender `#E3E5FF`, and translucent whites `rgba(255,255,255,.5)`. Radii 1rem / 3rem / 1.5em, plus asymmetric chat-bubble radii (`2em 2em 0 2em`). H1s are short and plain ("Simple on the surface.", "Did we mention it looks great in dark mode?", "We'll protect your privacy forever."). — [Hello Weather](https://helloweather.com/)

8. **Rewiring America**, https://www.rewiringamerica.org/ (home electrification nonprofit; partial match)
   - Tokens: **GT America** plus **GT America Mono** and the serif **Quincy CF**. Cream `#FFFAE7`, yellow `#FADE7C`, lavender `#D7CBFA` / purple `#5936B6`. Letter-spacing `.025em` / `.05em` (mono labels). Radii include 1.5rem and 9999px pills. Weights include 200 and 300 for light display type. — [Rewiring America](https://www.rewiringamerica.org/)

**Candidates checked and rejected or not verifiable**
- **Lunar Energy** (https://www.lunarenergy.com/): live. IBM Plex Sans / TT Interphases, navy `#14273A` with yellow `#F3B30B`, weight 600 dominant, radii mostly 1rem / .625rem. Cool navy rather than warm greige, so it is a weaker match. — [Lunar Energy](https://www.lunarenergy.com/)
- **Tomorrow.io** (https://www.tomorrow.io/): live. Roboto / Roboto Condensed, heavy weights (700 / 600), 4–16px radii. Generic enterprise look. — [Tomorrow.io](https://www.tomorrow.io/)
- **Zoom Earth** (https://zoom.earth/): live. Museo Sans in weights 700 / 900, blue `#1A8CFF` / `#0A84FF` on dark `#141A22`. A useful map product, but the type is bold and rounded, not refined. — [Zoom Earth](https://zoom.earth/)
- **Pano AI** (https://www.pano.ai/): live. Inter, Webflow default blues (`#3898EC`, `#007ED3`), small radii. Not distinctive. — [Pano AI](https://www.pano.ai/)
- **Sense** (https://sense.com/): live. Circular font, orange `#F9461C`, warm `#F9F1EA`, navy `#042866`. Mostly WordPress defaults showed up, so this is only a partial match. — [Sense](https://sense.com/)
- **Ohme** (https://ohme-ev.com/): live, but only WordPress preset tokens could be extracted. Not assessed.
- **Mercury Weather** (https://mercuryweather.app/): returns 200, but it is a small page with an Inter, purple `#667EEA`→`#764BA2` gradient. I could not confirm it is the official app site. Excluded.
- **CARROT Weather**: `meteorologix.com/carrot/` redirects to `ww17.meteorologix.com` (a parked-domain pattern), and `carrotweather.com` serves only a "Redirecting..." stub. Not verified. Excluded.
- **Tesla Powerwall** (tesla.com/powerwall) returned 403 to automated fetches, so its visual style is unverified. Its app *function* is relevant: see the countdown section below.
- **Perimeter** (perimeterplatform.com): the connection failed. Not verified.
- I did not test Apple Weather (it has no standalone marketing page), Windy, Ventusky, Octopus Energy (downloaded but not analysed), Ecobee, Nest, Genasys, Zello or Ready.gov.

### Inferences
- Outage and backup **energy** startups (Base, SPAN, Lunar) and the **emergency nonprofit** Watch Duty match the user's taste far better than weather brands, which tend toward blue gradients, bold rounded type or map-first dark UIs.
- Base Power is close to a ready-made ColdClock palette: a greige background `#F0EEEB`, orange `#ED6C30`, near-black `#0B0E0F` and warm greys `#54524F` / `#7F7D7A`. The main difference is that Base sets headlines at 600. ColdClock should go lighter (300–400) and tighter (-0.03 to -0.05em, as on Electricity Maps).
- Watch Duty is the best emergency-tone reference. It pairs a neutral warm base and one amber accent with a separate set of semantic colors (red, orange, blue, green), which suggests a way to keep alert colors out of the brand palette.

### Gaps
- No screenshot-level verification. I could not confirm hero sizes, the actual rendered weights of specific headlines, glows, or the "superscript 24/7" detail on any site.
- I found no live site that combines every element of the user's reference (light 300-weight headline, greige background, peach glow, orange-dot eyebrow). The look ColdClock wants is a mix of these sites rather than a copy of any one.
- Showcase discovery (Godly, Land-book and similar) gave only generic roundups. [Subframe weather examples](https://www.subframe.com/tips/weather-website-design-examples) and [Azuro energy sites 2026](https://azurodigital.com/energy-website-examples/) came up but were not reviewed in depth.

## How do they display big numbers, status/alert levels, charts and cards, and keep urgency without being garish?

### Takeaway
Across these sites, urgency usually comes from **one warm accent** (amber `#F2A900` at Watch Duty, orange `#ED6C30` at Base, `#FFA900` at tado°) on a quiet warm-neutral or near-black base. Semantic red is held back for the true alarm state. Cards use generous radii (16–32px), and labels use uppercase mono with wide tracking (`.1em`).

### Cited Findings
- **Watch Duty** keeps alert hues as a separate "extended" palette (red `#DA1015`, orange `#FF7900`, blue `#0E61B3`, green `#00A85C`) apart from the brand amber `#F2A900` and the warm neutral `#F3F3F0`. Tags use a translucent stone fill `#C0C0B159`. Eyebrows and data labels use Roboto Mono with `.1em` tracking. — [Watch Duty CSS](https://cdn.prod.website-files.com/695fe5e60e4fac5e59c2b8f9/css/watch-duty.webflow.shared.1b4f57bfc.min.css)
- **Electricity Maps** encodes data with a sequential green → yellow → amber → brown ramp (`#33B753`, `#97C85E`, `#E3C852`, `#F1DE00`, `#CA7524`, `#632E06`) on warm stone neutrals `#EBE7E1` / `#F5F4F2`. Display type is tracked very tight (down to -0.08em). — [Electricity Maps](https://www.electricitymaps.com/)
- **Weather Strip** puts NOAA extreme-weather warnings on the same forecast timeline as the hourly forecast. The warning appears at the hour it is expected, not in a separate banner. Its palette runs sand → peach → burnt orange → deep red. — [Weather Strip](https://www.weatherstrip.app/)
- **Base Power** shows big plain numbers in copy ("$695", "$19/mo", "40,000+", "Days of backup") and uses `rounded-xl` cards with `rounded-full` pills. — [Base Power](https://www.basepowercompany.com/)
- **tado°** sets card radii as design tokens (regular and medium, with values of 16–32px) and pill badges as a token, so radius stays consistent across components. — [tado°](https://www.tado.com/en)
- **SPAN** uses 20px (1.25rem) cards and circular (50%) controls on `#FAFAFA` / `#1F1F1F`, with one hot accent `#F72A63`. — [SPAN](https://www.span.io/)

### Inferences (what ColdClock should borrow)
- **Palette:** background `#F0EEEB`–`#F3F3F0` (Base / Watch Duty), ink `#1A1A1A`–`#0B0E0F`, warm greys `#54524F` / `#7F7D7A`, one brand orange (about `#ED6C30`). Use the peach glow sparingly behind the countdown.
- **Status scale (calm / watch / warning / act-now):** follow Watch Duty and keep status colors separate from the brand orange. One possible ramp, adapted from the Electricity Maps and Weather Strip sequences: calm = muted green or stone, watch = amber (`#F2A900`-ish), warning = burnt orange (`#CB6B02`-ish), act-now = deep red (`#B3261E`/`#820000`-ish). Always pair the color with a text label and an icon, because color alone fails for color-blind users.
- **Countdown hero:** a light-weight (300) neo-grotesk number such as PP Neue Montreal, Inter or GT America. Set it large with tight tracking (-0.04 to -0.05em, as on Electricity Maps) and the units ("h", "min") smaller and lighter. Put the status pill (rounded-full, mono uppercase, `.1em` tracking) above it, Watch Duty style.
- **Indoor/outdoor chart:** follow Weather Strip and put alerts on the timeline. Mark the moment the indoor line crosses 64°F directly on the chart, so the chart and the countdown say the same thing.
- **Cards:** 20–24px radius (SPAN 20px, tado° 20–24px, Weather Strip 24–26px), off-white cards on the greige page, hairline borders at about `#1A1A1A21` (Watch Duty's border token).
- **Dark mode / night hero:** Hello Weather's ink `#11151D` / `#1E243C` with a gold `#FFD586` accent and translucent white `rgba(255,255,255,.5)`. Base's dark scrim gradient over a photo keeps white headline text readable.

### Gaps
- I did not verify how any of these sites render charts (axes, gridlines, line weights), because all of it lives in images or JS.
- I could not verify the in-app status tiles for Watch Duty (evacuation levels) or SPAN (backup time), because they sit behind app installs or logins.

## Are there beautiful "time remaining" countdown displays or status-tile dashboards?

### Takeaway
The closest real counterparts to ColdClock's countdown are battery-backup apps that estimate how long stored power will last: SPAN ("instantly check how long your battery will last") and Tesla's app (a "Back-up Time Remaining" item on the Home Screen). I could verify both features in text only, not as visual designs.

### Cited Findings
- SPAN's marketing copy: "instantly check how long your battery will last" and "power through outages with 40% longer battery life." — [SPAN](https://www.span.io/)
- Tesla's Powerhub residential manual lists **"Back-up Time Remaining"** among the Tesla app Home Screen items. — [Tesla Energy Library: Customer Tesla App View](https://energylibrary.tesla.com/docs/Public/More/Powerhub/Residential/UserManual/en-us/GUID-0967EA08-2E61-4868-A1D1-10191DFE4D86.html)
- The Tesla app records outage durations on a "Backup History" screen. — [Tesla: Go Off-Grid](https://tesla.com/support/energy/powerwall/mobile-app/go-off-grid)
- When Powerwall charge falls below 10%, it enters standby and stops powering the home, and the app sends a push notification if connected. — [Tesla: Best Practices During Power Outages](https://www.tesla.com/en_au/support/energy/powerwall/own/best-practices-during-power-outages)
- If connectivity drops, the app shows a "Limited Connectivity" banner while local power flow and charge level stay visible. — [Tesla: Connecting Network](https://tesla.com/support/energy/powerwall/own/connecting-network)
- Base Power markets "Days of backup" as a headline benefit. — [Base Power](https://www.basepowercompany.com/)

### Inferences
- The battery-app pattern (a single "time remaining" estimate plus a history log plus a threshold alert) maps directly onto ColdClock: "5 h 17 min until 64°F", an outage log, and push or print alerts at thresholds.
- Tesla's "Limited Connectivity" banner that keeps local data visible is a useful precedent for an outage app. ColdClock should keep working and stay readable offline (cached forecast, printable card).

### Gaps
- I found no verified live web example of a beautifully designed countdown-to-threshold display. The ones I found are inside apps and could not be inspected.
- No layouts of status-tile dashboards (large light values like "On" or "Closed") were verified on any of these sites.

### Accessibility notes for ColdClock (from the tokens above)
- **Avoid tiny text.** Electricity Maps uses 9px and 11px. Keep ColdClock body text at 16px or more, and eyebrows at 12px minimum (preferably 13–14px) even when uppercase and tracked.
- **Light weights only at display sizes.** Use 300 only at 40px or more. At small sizes, 300-weight text on greige can fall below WCAG contrast in practice. Use 400–500 for body text and labels.
- **Warm-grey contrast.** Warm greys like `#A9A8A7` or `#B0B0B1` on `#F0EEEB` are almost certainly under 4.5:1 (inference; not computed). Keep secondary text at `#54524F`-darkness or darker.
- **Orange contrast.** White text on `#ED6C30`, `#FF7900` or `#F2A900` probably fails 4.5:1 for normal text (inference; check with a contrast tool). Use black text on orange or amber pills, or darken the orange for CTAs that carry white text.
- **Alt text.** SPAN and Watch Duty ship app screenshots with no alt text (or only "watch duty alert"). ColdClock's chart and safety card need real text alternatives, such as a summary sentence of the countdown and the threshold crossing.
- **Photo heroes.** Base's dark gradient scrim (about 62–64% black at the top and bottom) is the pattern that keeps white text readable over a photo. Do the same on a night-sky hero.
