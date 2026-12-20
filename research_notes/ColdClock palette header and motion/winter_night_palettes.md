# Winter-night, cold and warmth-in-the-cold palettes for ColdClock (second angle)

Method: on 2026-12-13 I fetched the live HTML and linked CSS of about 30 sites with a Python script and counted their hex values and CSS custom properties. I parsed the weather.gov hazard color table directly. All contrast ratios are WCAG 2.x relative-luminance ratios computed in Python (scratchpad `scripts/pal.py`), unrounded-up, to two decimals. Color-blind checks use the Machado et al. 2009 severity-1.0 matrices (protan/deutan/tritan) in linear RGB, with CIEDE2000 (ΔE00) distances. No screenshots were taken, so how glows and photos render is unverified. Sites that blocked the fetcher (HTTP 403 or TLS): Ventusky, Fjällräven, Snow Peak, Arc'teryx. Their palettes are **not** reported. carrotweather.com is only a redirect. The real page is meetcarrot.com/weather, which turned out to be plain black, white and blue.

## Which live sites/apps do winter, night sky, snow or weather palettes elegantly?

### Takeaway
The best "warm light in a cold night" systems are in **sleep and light products**, not weather brands. Hatch (navy plus warm cream plus gold), Calm (midnight blues plus a peach graph accent), Headspace's sleep pages (indigo plus a warm pink-cream page), Loftie (cream plus brown plus deep blue-greys) and Hello Weather (slate-ink plus gold) all show the look in their live CSS. Most weather apps, ski resorts and outdoor brands turn out to be monochrome black and white plus a red brand color, so they make poor palette sources.

### Cited Findings
- **Hatch** (sunrise lamp / sleep; the closest live match to "window light on a winter night"). Its CSS defines a navy scale: `--ccs-navy-1000 #0a1a34`, `--ccs-navy-900 #13294b` (also the `theme-color` and banner), `--ccs-navy-800 #193a63` and `--ccs-navy-100 #bfcad9`. It has deep night `#040f1f` / `#030d1c`, blue-grey `#8a98b1` and `--hdc-blue #596ea1`. Warm neutrals are `#faf8f4`, `#f1ebe1` and `#e3d5c5`. The promo badge is `#fff3d6` with text `#531d1e`, and the gold scale runs `#b9904a` → `#856427` — [hatch.co](https://www.hatch.co/)
- **Calm** (the meditation app with a night-sky hero). Its palette variables include `--calm-palette-midnight-blue #002152`, `--calm-palette-footer-blue #1b2250`, `blue7 / button-blue #1a3e6f`, `blue6 #1c3655` and `jay-blue #5c90dc`. The chart colors are `graph-blue #75b2f0` and **`graph-orange #f39871`**. Error is `#b3003d` and success `#316500` — [calm.com](https://www.calm.com/)
- **Headspace /sleep** adds night indigos `#201f52`, `#101340`, `#2a2d55`, `#545f82` and violet `#5431a5` on top of the brand's warm-pink page `#f9f4f2`, warm text `#44423f` / `#2d2c2b` and yellow `#ffce00` — [headspace.com/sleep](https://www.headspace.com/sleep); [headspace.com](https://www.headspace.com/)
- **Rise Science** (sleep): `--midnight-blue #040024`, `--midnightpurple #1b1437` and brand violet `#721cff`. The violet reads as "tech purple", the generic look to avoid — [risescience.com](https://www.risescience.com/)
- **Hello Weather**: `--color-l0 #13151D`, `--color-l1 #11151d`, `--color-ink #1e243c`, `--color-ink-light #39415e`, `--color-input #8592b6`, `--color-gold #ffd586` and `--color-lavender #e3e5ff`. Its accents on dark are `#8fe1ff`, `#fee491`, `#ffc79e` and `#7cebec`, used with translucent whites (`rgba(255,255,255,.03/.5/.8)`) — [helloweather.com](https://helloweather.com/)
- **Loftie** (bedroom clock): cream `--color-base-100 #FCF7ED` / `#f2eee7` / `#e4e1da`, ink `#191919`, brown primary `#522D27` (hover `#482823`) and orange `#d05500`. Its night tones are `#272d45`, `#3a3d52`, `#3d3568` and `#9fb3d4`, and it uses translucent cream `rgba(251,247,237,.85)` — [loftie.com](https://loftie.com/)
- **Mysa** (Canadian smart thermostat, a winter-heating domain match): warm page `#fbfaf6` / `#fffaf4` (`theme-color #fbfaf9`), warm greys `#3f3a36` and `#77716a`, amber `#f89b1d` with darker `#b65d00`, green `#026a30` and warm shadows `rgba(42,35,28,.18)` — [getmysa.com](https://getmysa.com/en-us)
- **ecobee** (thermostat) keeps two neutral ramps side by side: warm "carbon" (`#f6f6f6` … `#2a2827`, `#191817`) and cool gray (`#f3f6f8` … `#202936`, `#111827`), plus a teal "bastion" ramp (`#ebf9f2` … `#132a27`) and yellow `#edcd3f` — [ecobee.com](https://www.ecobee.com/en-us/)
- **Oak** (meditation): warm off-white `--background #f7f5ef` with sage `#505b42`. It is calm, but green-led rather than wintry — [oak.spa](https://www.oak.spa/)
- **Endel** is essentially black and white (`#000`, `#191919`, `#262626`, `#bfbfbf`) plus orange `#ff7a00`. That gives a dark hero but no night-blue palette — [endel.io](https://endel.io/)
- **Sleep Cycle**: a white/black shadcn base, orange `--color-orange #ff5900`, and night tones `#121a28`, `#2d3852` and `#10272a` with warm `#f4d7b9` / `#ffe7a4` — [sleepcycle.com](https://sleepcycle.com/)
- **Mercury Weather**: its live site uses a purple gradient (`--mw-bg-0 #667eea` → `#764ba2`, dark `#0b1020` → `#1b1240`). That is the generic "vibecoded" gradient, so avoid it — [mercuryweather.app](https://mercuryweather.app/)
- **Weather Strip**: warm sand `#e0cebb`, `#fff0e2`, `#cb6b02` and deep red `#820000` on greys — [weatherstrip.app](https://www.weatherstrip.app/)
- **Apple iOS page**: the global nav uses translucent light `rgba(250,250,252,.8)` and translucent dark `rgba(22,22,23,.8)` (`.88` variants), with nav text `rgba(255,255,255,.8)` on dark and `rgba(0,0,0,.8)` on light, and hover to pure white or black — [apple.com/os/ios](https://www.apple.com/os/ios/)
- Outdoor and ski sites are monochrome plus red: Norrøna `#fcfcfc` / `#1d1d1d`; Aspen Snowmass page `#f7f9fb`, ink `#111111`, muted `#707278`, red `#f0001c`; Suunto `#ef3340`; Polar `#e51d34`; Patagonia `#ef4923`; Windy red `#9d0300` — [norrona.com](https://www.norrona.com/us/en); [aspensnowmass.com](https://www.aspensnowmass.com/); [suunto.com](https://www.suunto.com/); [polar.com](https://www.polar.com/en); [patagonia.com](https://www.patagonia.com/home/); [windy.com](https://www.windy.com/)
- SpaceWeatherLive (aurora) uses stock Bootstrap colors (`#0d6efd`, `#198754`, `#dc3545`) plus a dark `#0c141f`, so it offers nothing distinctive — [spaceweatherlive.com](https://www.spaceweatherlive.com/)

### Inferences
- Three distinct, well-grounded directions come out of this: (A) **Hatch-style "lamplit navy"**, (B) **Calm/Headspace-sleep "blue-hour indigo + peach"** and (C) **Hello Weather/Mysa "slate + gold/ember on stone"**. The user rejected a "flat navy + cream" look, and the difference here comes from (1) a graded night gradient instead of one flat navy, (2) a single warm radial glow, (3) dark glass pill navigation and (4) a cream page that only ever sits below the hero. The palettes below are specified on those terms.
- Premium sleep brands get their "cold night + warm light" feeling from **navy/indigo at L* ≈ 8–18 paired with a warm off-white text** (`#F8F5EF`-type, not pure white) and one gold or peach accent. Every site above that does this pairs a cool dark with a *warm* light.

### Gaps
- Apple Weather has no standalone marketing page with inspectable weather-palette CSS. The iOS page only gave me nav tokens. Arc browser themes, Garmin, Aura, Balance's night mode and the aurora-forecast apps were not inspected (Balance redirected to themindcompany.com, which shows a pastel scale, not night colors).
- I took no screenshots, so I cannot confirm which hexes appear in heroes versus footers.

## The three palettes (exact hex values and computed contrast)

### Takeaway
All three palettes pass WCAG AA for every text pair listed, after the fixes below. The fixes the computation forced: the glass nav over a warm glow needs **≥72% dark tint** (55% fails for secondary nav text), a warm accent pill fill cannot be found by its boundary on a light page (1.35–2.02:1) so it needs its label or a border, and the yellow "watch" fill must carry **ink text, never white** (2.22:1).

### Cited Findings
- WCAG 1.4.3 requires 4.5:1 for normal text and 3:1 for large text, and 1.4.11 requires 3:1 for UI component boundaries and meaningful graphics. Ratios are not rounded up — [W3C 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html); [W3C 1.4.11](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)
- Source hexes are grounded as cited in the section above (Hatch, Calm, Headspace, Hello Weather, Mysa, Loftie).

### Palette A: "Lamplit Night" (Hatch + Calm + Loftie)
Night navy hero, warm parchment body, amber window-light glow. Closest in spirit to the meditation-app reference.

| Role | Hex | Contrast (computed) | Grounding |
|---|---|---|---|
| Page (light) | `#F8F5EF` | — | Hatch `#faf8f4`, Loftie `#fbf7ed` |
| Surface / surface-2 / sunken | `#FFFFFF` / `#FCFAF6` / `#EFE9DF` | decorative steps | Hatch `#f1ebe1` |
| Hairline (decorative) / border-strong (3:1) | `#E2DBCE` / `#8A8070` | border 3.57 page, 3.89 white | |
| Ink | `#0E1A2E` | 16.00 page / 17.41 white / 14.42 sunken | navy-black ties to the hero |
| Text | `#2A3346` | 11.62 / 12.65 / 10.47 | |
| Secondary text | `#4A5366` | 7.09 / 7.72 / 6.39 | |
| Muted (lightest allowed) | `#5E6577` | 5.36 / 5.83 / 4.83 | |
| Night hero gradient | `#040F1F` → `#0A1A34` → `#13294B` (top→bottom) | | Hatch navy-1000/900, `#040f1f` |
| Night surface (white 6% / 10%) | `#192840` / `#233148`; hairline (white 14%) `#2C3A50` | | |
| Text on night / secondary / muted | `#F8F5EF` / `#BFCAD9` / `#8E9CB5` | on `#0A1A34`: 15.95 / 10.47 / 6.26; on `#13294B`: 13.34 / 8.76 / 5.24; on `#233148`: 12.03 / 7.89 / 4.72 | Hatch `#bfcad9`; the muted value was lightened from Hatch `#8a98b1`, which fails at 4.49 on a 10% surface |
| Accent (lamplight amber pill) | `#F2A541`, hover `#F7BA63`, label `#0A1A34` | label 8.46 / 10.05 on hover; fill vs night 8.46 | Hatch gold, Hello Weather gold |
| Accent as text, light | `#8A5300` (hover `#6E4200`) | 5.82 page / 6.33 white (hover 7.90 / 8.60) | |
| Accent as text, night | `#FFC978` | 11.47 / 9.59 on `#13294B` | |
| Warm glow on night | core `#FFD9A0`, body `#FFB35C` at ≤40% | white text over the 40% mix (`#6C5744`): 6.26; secondary over the 25% mix: 6.12 | |
| Light-page glow (peak) | `#FFE7C2` | text-2 6.42, muted 4.85 | |
| Nav on dark hero | `rgba(10,26,52,.72)` + `backdrop-filter: blur(14px)`, 1px `rgba(255,255,255,.14)`, text `#F8F5EF`, inactive `#BFCAD9`; solid fallback `#10213D` | worst case over the glow: 8.56 / 5.62 (**at 55% tint inactive fails, 3.59**); fallback 14.77 | Apple nav uses .8 alpha |
| Nav on light pages | `rgba(248,245,239,.8)` + blur, text ink | 15.65; text-2 6.94 | |
| Chart: indoor line | `#9A4A08` (solid, 2.5px) | ≥3.43 against every band | changed from `#B45309`, which was 2.94 on the danger band |
| Chart: outdoor line | `#3B5B8C` (dashed) | ≥3.76 against every band | |
| Chart: forecast range band | `#F2A541` at 22% (≈`#FCEBD5`) | indoor line on it 5.36 | |
| Bands ≥64 / 64–50 / 50–40 / <40 °F | `#FBF3E4` / `#EBF2FA` / `#CCDAF0` / `#BDBCE8` | L* 96 → 95 → 87 → 78 | warm → frost → blue → indigo |
| Band edge/label colors | `#8A5300` / `#2F5F8F` / `#2B4C86` / `#463A8C` | on own band 5.74 / 5.90 / 5.99 / 5.13 | |

### Palette B: "Blue Hour" (Calm + Headspace sleep + Hello Weather)
Indigo-violet night, warm blush-cream body, peach glow. The most "meditation app" of the three. Most distinct from the rejected navy + cream look.

| Role | Hex | Contrast |
|---|---|---|
| Page | `#F9F4F2` (Headspace page) | — |
| Surface / surface-2 / sunken | `#FFFFFF` / `#FDFAF8` / `#F0E8E4` | |
| Hairline / border-strong | `#E6DCD7` / `#8D7F86` | border 3.49 / 3.81 |
| Ink / text / text-2 / muted | `#1A1838` / `#33304F` / `#4D4A68` / `#625E7A` | page 15.63 / 11.48 / 7.72 / 5.66; sunken 14.10 / 10.36 / 6.96 / 5.11 |
| Night gradient | `#0B0A24` → `#14123A` → `#201F52` (Headspace `#201f52`) | |
| Night surfaces / hairline | `#222046` (6%), `#2C2A4E` (10%) / `#353356` | |
| On night: text / text-2 / muted | `#F9F4F2` / `#C9C6E4` / `#9D99C4` | on `#14123A`: 16.35 / 10.77 / 6.61; on `#2C2A4E`: 12.43 / 8.19 / 5.03 |
| Accent (peach pill) | `#F39871` (Calm graph-orange), hover `#F6AD8D`, label `#1A1838` | 7.75 / 9.16; fill vs night 8.10 |
| Accent text light / night | `#A3401B` (hover `#843215`) / `#F8B497` | 5.82 page, 6.35 white / 10.16 night |
| Glows | night: `#F39871` ≤40% with core `#FFD2BC`; optional cold aurora wisp `#7CEBEC` ≤12% (Hello Weather); light page `#FCE0D3` | white over 40% peach 7.15; text-2 on light glow 6.71, muted 4.92 |
| Nav dark | `rgba(20,18,58,.72)` + blur; fallback `#1B1945` | 9.53 / 6.28 over glow (55%: 4.21 FAIL); fallback 15.14 |
| Nav light | `rgba(249,244,242,.8)` + blur | ink 15.22, text-2 7.51 |
| Indoor / outdoor line | `#A63C17` (changed from `#B8441B`, which was 2.95 on the danger band) / `#4A4E8C` dashed | indoor ≥3.48 on all bands (6.40 on white, 5.41 on range); outdoor ≥4.14 |
| Range band | `#F39871` at 22% (≈`#FCE8E0`) | |
| Bands ≥64 / 64–50 / 50–40 / <40 | `#FFF1EA` / `#EEEFF9` / `#D4D7F1` / `#C0BAE8` | labels `#A3401B` / `#45508F` / `#3B3F86` / `#4B3592` → 5.75 / 6.56 / 6.60 / 5.14 on own band |

### Palette C: "Frost & Ember" (Hello Weather + Mysa + Base Power continuity)
Graphite-slate night, cool-neutral stone body, gold lamplight. The closest to the earlier report's greige + orange spec, so the switch is low-risk.

| Role | Hex | Contrast |
|---|---|---|
| Page | `#F2F0EC` | — |
| Surface / surface-2 / sunken | `#FFFFFF` / `#FAF9F6` / `#E6E3DD` | |
| Hairline / border-strong | `#D9D5CE` / `#878079` | 3.42 / 3.89 |
| Ink / text / text-2 / muted | `#11151D` (Hello Weather l1) / `#272B35` / `#464B57` / `#5C616C` | page 16.06 / 12.44 / 7.67 / 5.46; sunken 14.27 / 11.05 / 6.82 / 4.85 |
| Night gradient | `#0B0E14` → `#11151D` → `#1E243C` (Hello Weather ink) | |
| Night surfaces / hairline | `#1F232B` / `#292C34` / `#32363D` | |
| On night: text / text-2 / muted | `#F2F0EC` / `#B7BDCB` / `#8D94A6` | on `#11151D`: 16.06 / 9.71 / 6.02; on `#292C34`: 12.27 / 7.42 / 4.60 |
| Accent (gold pill) | `#FFC864`, hover `#FFD68A`, label `#11151D` | 11.92 / 13.26 |
| Accent text light / night | `#A63E0E` (ember, hover `#86310A`) / `#FFB27A` | 5.56 page, 6.33 white / 10.36 night |
| Glows | night: `#F89B1D` (Mysa amber) ≤40% with core `#FFE2A8`; light `#FCE3C8` | white over 40% 6.90; text-2 on light glow 7.05, muted 5.02 |
| Nav dark | `rgba(17,21,29,.72)` + blur; fallback `#171C27` | 9.22 / 5.57 (55%: 3.71 FAIL); fallback 14.98 |
| Nav light | `rgba(242,240,236,.8)` + blur | 15.75 / 7.52 |
| Indoor / outdoor line | `#11151D` ink (strongest) / `#44628A` dashed (changed from `#4F6E96`, which was 2.97) | indoor ≥9.66; outdoor ≥3.30 |
| Range band | `#F89B1D` at 22% (≈`#FDE9CD`) | indoor on it 15.42 |
| Bands ≥64 / 64–50 / 50–40 / <40 | `#FAF3E8` / `#E7EFF5` / `#C6D8E8` / `#B9B9E2` | labels `#8A4B06` / `#2E5E80` / `#2A4E78` / `#433A8A` → 6.17 / 5.96 / 5.85 / 5.02 |

### Shared status levels (all three palettes)
| Level | Fill (chip/icon) + label | Text-safe on page/white | Tint (text on tint) | On-night text |
|---|---|---|---|---|
| Calm | `#0F766E` teal-pine, **white** label 5.47 | `#115E59` 6.66–7.58 | `#DDF2EC` (6.50) | `#5EEAD4` (11.73–12.36) |
| Watch | `#E3A21A` gold, **ink** label 8.23 (white fails at 2.22). The fill is only 1.95:1 against the page, so give the chip a 1.5px `#A16207` border or bar | `#854D0E` 6.02–6.85 | `#FBF0D2` (6.03) | `#FCD34D` (12.03–12.68) |
| Warning | `#C2410C` orange, white 5.18 (ink fails at 3.53) | `#9A3412` 6.42–7.31 | `#FDE7D8` (6.12) | `#FDBA74` (10.29–10.84) |
| Act now | `#9F1239` crimson, white 8.02 | `#881337` 8.41–9.57 | `#FDE3E8` (7.89) | `#FDA4AF` (9.18–9.67) |

### Inferences
- A warm accent pill sitting on a light page fails 1.4.11 as a *boundary* (A 1.89, B 2.02, C 1.35). Its visible label still identifies the button, but the earlier report's rule should hold: **ink pills (white text 17–18:1) on light pages, warm accent pills only on the night hero**, where they reach 8.1–11.9:1.
- The nav fails come from text over a warm glow. A dark glass nav needs ≥72% tint. At 80% every secondary nav text passes at 6.75 or better.

### Gaps
- Glow-over-photo contrast was computed against flat color mixes, not real photos.

## How do they make a temperature scale (cold → dangerous) beautiful and readable without a traffic light?

### Takeaway
The official US cold-hazard palette uses **cool hues that get deeper and more violet as danger rises**, and saves warm and red hues for other hazards. ColdClock's chart bands should follow that idea: warm cream (safe) → frost → blue → indigo/violet (danger). Urgency then comes from depth, and the warm-to-red ramp stays reserved for status chips.

### Cited Findings
- The weather.gov hazard map table (parsed from the raw HTML) lists: Cold Weather Advisory **Paleturquoise `#AFEEEE`**, Frost Advisory Cornflowerblue `#6495ED`, Extreme Cold Watch CadetBlue `#5F9EA0`, Winter Storm Watch Steelblue `#4682B4`, Winter Weather Advisory Mediumslateblue `#7B68EE`, Freeze Warning **Darkslateblue `#483D8B`**, Extreme Cold Warning **Blue `#0000FF`**. Warm and magenta colors go to other hazards: Blizzard Warning Orangered `#FF4500`, Winter Storm Warning Hotpink `#FF69B4`, Ice Storm Warning Darkmagenta `#8B008B` — [weather.gov/help-map](https://www.weather.gov/help-map). (The AI summarizer of that page swapped several rows. The values here come from my own HTML parse.)
- NWS HeatRisk (the heat analogue) runs green → yellow → orange → red → magenta for levels 0–4 — [WPC HeatRisk](https://www.wpc.ncep.noaa.gov/heatrisk/understanding.html)
- WPC's Winter Storm Severity Index uses Limited / Minor / Moderate / Major / Extreme. Secondary sources disagree on its colors over time (one 2020 report says blue → yellow → orange → red → purple, and an older guide ends in dark red) — [WSSI factsheet](https://www.wpc.ncep.noaa.gov/wwd/wssi/WSSI-factsheet.pdf); [Dayton Daily News](https://www.daytondailynews.com/news/national-weather-service-announces-winter-storm-severity-index/XVSLWASPGVBJPOCOVXHY6W5LLA)
- Calm's own chart tokens pair a cool `graph-blue #75b2f0` with a warm `graph-orange #f39871`, a two-temperature chart pairing from a premium brand — [calm.com](https://www.calm.com/)

### Inferences
- The band tints step in lightness: L* about 96 / 95 / 87 / 78 (A), 96 / 95 / 87 / 77 (B), 96 / 94 / 86 / 76 (C). Adjacent ΔE00 is 7.7–13.9 in normal vision and **6.8–8.6 under deutan/protan**. That is enough to see but subtle, so every band needs a **text label on its edge line** ("64°F · cool", "50°F · cold", "40°F · danger"), using the label colors above (≥5.0:1).
- The first band boundary (≥64 cream → 64–50 frost) is the weakest in lightness (ΔL* ≈ 1–2) and relies on a hue change, warm to cool. That suits the story: the 64°F line is where the home stops being warm. Draw that threshold as a labeled dashed line in the band's label color.
- A warm indoor line falling into ever-deeper blue bands tells "warmth leaking into cold" without a red/green traffic light.

### Gaps
- Windy's and Ventusky's temperature legend hexes could not be read (Windy only through user forum posts; Ventusky returned 403). Apple Weather's temperature-bar gradient is not published as CSS.

## Color-blind safety of status and accent (simulation results)

### Takeaway
The first-draft ramp (green, amber `#A16207`, orange, red) **collapsed for deuteranopes**: watch vs warning ΔE00 = 1.1, effectively identical. Fixing it meant separating the levels by **lightness**: a light gold watch (L* 71) with ink text, a mid orange warning (L* 46) and a dark crimson act-now (L* 34). After the fix the closest status pair is 16.5 (deutan) and 8.6 (tritan, warning vs act-now).

### Cited Findings
- Simulation: Machado, Oliveira & Fernandes 2009 matrices, severity 1.0, applied in linear sRGB, with ΔE00 between simulated fills (computed here; method only, no external claim).
- Final pairwise ΔE00 for the status fills: normal min 22.4 (warning/act); protan min 17.4 (calm/act); deutan min 16.5 (warning/act); tritan min 8.6 (warning/act).
- Accent vs watch gold (computed): A `#F2A541` 6.0 normal / 3.0 deutan / 1.5 tritan (**collides**); B `#F39871` 20.7 / 9.3 / 3.6; C `#FFC864` 9.9 / 9.2 / 9.6.

### Inferences
- In Palette A the amber accent and the gold Watch status cannot be told apart by color alone. Keep the amber accent off the dashboard (night hero and glow only, ink pills on the dashboard), and give every status chip an icon, a word and a distinct shape (Watch gets a left bar).
- Warning vs act-now stays the closest pair for tritanopes (8.6), so act-now should also change *layout* (a full-width band, a darker card), as the earlier report specified.

### Gaps
- No real-user or device test. The simulation uses an sRGB display model only.

## Warm accents and glows on cold backgrounds; dark-hero + light-body hybrid

### Takeaway
On live sites the warm accent is small and rare: one gold or peach token (Hello Weather gold, Calm graph-orange, Hatch gold badge `#fff3d6`), always on a cool dark, with warm off-white instead of pure-white text. The hybrid layout works when the nav switches between dark and light translucent glass and the light body is a *warm* off-white, so the cut from navy feels like stepping indoors.

### Cited Findings
- Hello Weather uses one gold (`--color-gold #ffd586`) plus translucent whites (`rgba(255,255,255,.03 / .5 / .8)`) on `#11151d` — [helloweather.com](https://helloweather.com/)
- Hatch pairs navy `#13294b` (theme-color, banner) with cream `#faf8f4` / `#f1ebe1` and a gold badge `#fff3d6` with text `#531d1e`, and uses translucent white separators `#ffffff1a` on navy — [hatch.co](https://www.hatch.co/)
- Apple defines both light and dark global-nav glass (`rgba(250,250,252,.8)` and `rgba(22,22,23,.8)`, with .92 / .88 variants) and switches nav text from `rgba(0,0,0,.8)` to `rgba(255,255,255,.8)` per section — [apple.com/os/ios](https://www.apple.com/os/ios/)
- Loftie uses translucent cream overlays (`rgba(251,247,237,.85/.7/.3)`) over imagery and a dark `rgba(62,68,90,.9)` slate — [loftie.com](https://loftie.com/)
- Mysa tints its shadows warm (`rgba(42,35,28,.18)`) instead of using grey — [getmysa.com](https://getmysa.com/en-us)

### Inferences
- Glow recipe: one radial gradient, core at 40% or less (`#FFD9A0` / `#FFE2A8` / `#FFD2BC`), fading to transparent, placed low in the hero like a lit window. Over that 40% mix, warm-white text keeps 6.26–7.15:1.
- For the transition from dark hero to light body, end the night gradient on its lightest stop (`#13294B`, `#201F52` or `#1E243C`) and then cut to the page color. A cut was chosen over a long gradient because ColdClock's CLAUDE.md design rules forbid gradients in UI. Note that CLAUDE.md says "No gradients" outright, so **even the hero gradient and glow may conflict with PLAN.md §6** and should be checked there. A flat night `#0A1A34` / `#14123A` / `#11151D` with no glow is the compliant fallback, and every contrast figure above still holds for it.
- Apply Mysa's warm-shadow idea when a shadow is needed: `rgba(14,26,46,.08)` (A) etc.

### Gaps
- I found no published case study of dark-to-light hero transitions on these sites. The transition guidance is synthesis.
