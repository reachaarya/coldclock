# ColdClock candidate palettes (warm premium-minimal), grounded in live sites

Method: on 2026-12-13 the live HTML and linked CSS of 29 sites were fetched with curl. Hex values and CSS custom properties were extracted with a script, so the hexes below come from the sites' own CSS, not from third-party extractors. No screenshots were taken. Rendered appearance (which token sits where on the page) is inferred from token names and was not seen. Contrast uses the WCAG 2.x relative-luminance formula, unrounded. Colour-blind checks use the Machado et al. (2009) severity-1.0 matrices (protan, deutan, tritan) in linear RGB, followed by CIEDE2000 ΔE. Scripts and full output: `C:/Users/reach/AppData/Local/Temp/claude/687731e358e35c01/b3d34a34-b394-4ae7-8edf-881609167475/scratchpad/` (`pal.py`, `try.py`, `final.py`, `final_out.txt`).

## Which live sites use warm-neutral + one-accent palettes well (beyond Oura/Base)?

### Takeaway
Six live sites have warm greige/oat neutral ramps with one accent: Mercury, Anthropic, Superhuman, Ramp, Family, Notion and Granola. Mercury and Family sit closest to the user's peach/orange reference. Anthropic and Ramp are the best models for "warm stone + near-black". Several premium names on the list are not warm (Rivian, Nothing, Linear, Arc, Things, Flighty, Pitch, Craft, Readwise are cool, neutral grey, blue or purple), and Aesop blocked automated fetches (HTTP 403 twice), so it could not be verified.

### Cited Findings
- **Mercury** (live, 200). Its CSS has a full "beige-base" ramp: `#fcfcfa` 50, `#f6f5f2` 100, `#efeee9` 150, `#e0ded7` 200, `#c8c4b8` 300, `#767165` 500, `#5a5548` 600, `#3a3831` 700, `#201f1c` 900. It also has an "orange-magic" accent ramp: `#fecdb7` 200, `#ffb392` 300, `#fc9b6f` 400, `#c45000` 600, `#a44200` 700, `#863400` 800. A warm dark "orange-base" ramp ends at `#1c1715` (950). Ink is `#272735`, which is cool. — [Mercury](https://mercury.com/)
- **Family** (wallet, live). `--gray-light:#f2f0ed`, the same greige as the user's #F2F0ED reference. Also `--beige:#FBFAF9`, `--graphic-stone:#F2EBE0`, `--orange:#FF5310`, `--orange-dark:#ff2b00`, `--color-text:#343433`. Status colours are kept separate: `--color-valid:#00C454`, `--color-invalid:#FF4E4E`, `--color-warning:#F6C30F`. — [Family](https://family.co/)
- **Anthropic** (live). A warm gray ramp: `#faf9f5` 050, `#f5f4ed` 100, `#f0eee6` 150, `#e8e6dc` 200, `#d1cfc5` 300, `#87867f` 500, `#5e5d59` 600, `#3d3d3a` 700, `#262624` 800, `#1f1e1d` 850, `#141413` 950. Accents: `--color-clay-primary:#d97757`, `--color-clay-interactive:#c6613f`, `--color-oat:#e3dacc`. It also has cold secondaries in the same system: `--color-sky:#6a9bcc`, `--color-periwinkle-deep:#184f95`, plus `--color-olive:#788c5d`. — [Anthropic](https://www.anthropic.com/)
- **Superhuman** (live). Warm neutrals `--neutral-0:#fcfaf7`, `-5:#f7f5f2`, `-10:#f2f0eb`, `-20:#dedbd5`, `-40:#8d8a86`, `-60:#73716d`, `-80:#474543`, `-100:#141413`. These sit alongside separate blue (`#1173a8`), green (`#148072`), orange (`#c25000`) and red (`#cd0037`) ramps. — [Superhuman](https://superhuman.com/)
- **Ramp** (live). `--grayLight:#f4f2f0`, `--grayMedium:#d2cecb` (also `--border-primary`), `--grayDark:#6e6a68`, `--text-primary:#0c0a08`, `--cream:#f3f1eb`, `--ink:#1a1919`. An orange `#E96516` also appears in its CSS. — [Ramp](https://ramp.com/)
- **Notion (Calendar page)** (live). A warm "tatami" gray ramp `#f9f9f8 / #f6f5f4 / #dfdcd9 / #a39e98 / #78736f / #615d59 / #494744 / #31302e / #191918` and an orange ramp `#ff6d00 / #dd5b00 / #ab4a00`. — [Notion Calendar](https://www.notion.com/product/calendar)
- **Granola** (live). "oats" neutrals `#fcfcf8 / #f7f7f2 / #f2f2ec / #eaebe5 / #d5d5d2 / #818179 / #4e4d4b / #292929`, with a lime accent `#D1E043`. The header is a `navbar-pill`. — [Granola](https://www.granola.ai/)
- **Cosmos** (live). `--color-paper:#f7f5f3`, warm grays `#6e6a69` / `#9a9796`, and separate red `#bd3c1f`, amber `#cf9200` and green `#007a3b`. — [Cosmos](https://www.cosmos.so/)
- **Headspace** (live). Warm `#F9F4F2` background with `#2D2C2B` / `#44423F` text and `#E2DED9` / `#C6C1B9` neutrals. Its accents are blue `#0040EA` and yellow `#FFCE00`. — [Headspace](https://www.headspace.com/)
- **Eight Sleep** has warm greys alongside a blue accent: `#F9F8F7`, `#EDEAE8`, `#DEDBD9`, `--color-grey-4:#696765`, `--color-subdued:#151312`, `--color-accent:#4158ee`, and a promo-bar ink `#E6BE8C`. — [Eight Sleep](https://www.eightsleep.com/)
- **Watch Duty** confirmed again: `--background-secondary:#f3f3f0`, `--accent-primary:#f2a900`, `--dark-primary:#1a1a1a`, `--border-primary:#1a1a1a21`, and separate extended colours red `#da1015`, orange `#ff7900`, blue `#0e61b3`, green `#00a85c`. — [Watch Duty](https://www.watchduty.org/)
- **Oura** confirmed again: cream/sandstone `#F7F1E8`, `#EDE9E4`, `#E2DBD3`, plus a slate ramp `--color-slate-100:#d7e2e8`, `-200:#4f5f68`, `-500:#1b3449`, `-600:#1d2c38`, `-700:#1a232c`, `-900:#1e2427`. — [Oura](https://ouraring.com/)
- **Base Power** confirmed again: `--bpc-color-grey-5:#f0eeeb`, `-80:#54524f`, `-100:#292826`, `--bpc-color-orange-60:#ed6c30`, `-90:#742c0b`, `-5:#fbe3d8`. It also has a blue ramp `--bpc-color-blue-100:#07314b`, `-80:#06507e`. — [Base Power](https://www.basepowercompany.com/)
- **Not warm or not a fit (verified live):** Rivian is mostly white/grey (`#F2F2F2`, `#494949`) with slate blues `#73859F` / `#8BA8BD` and one warm `#E6E5DF` ([Rivian](https://rivian.com/)). Nothing uses pure black and white ([Nothing](https://nothing.tech/)). Linear uses `#08090A` ([Linear](https://linear.app/)). Arc uses white/black with a red primary ramp ([Arc](https://arc.net/)). Teenage Engineering uses neutral greys `#e5e5e5`…`#272727` and an orange `#f05a24` ([TE](https://teenage.engineering/)). Readwise uses dark navy `#151c23` / `#1E2C43` ([Readwise](https://readwise.io/read)). Pitch is purple ([Pitch](https://pitch.com/)), Flighty is blue on black ([Flighty](https://flighty.com/)), Craft is blue ([Craft](https://www.craft.do/)), Things is blue/grey ([Things](https://culturedcode.com/things/)), Calm is blue ([Calm](https://www.calm.com/)), and mymind is orange `#FF5924` on white/black ([mymind](https://mymind.com/)). Kinfolk is mostly white with `--panel-bg:#DBDED5` ([Kinfolk](https://www.kinfolk.com/)). Polestar ships very little inline CSS: `#D9D9D6`, `#343B41` ([Polestar](https://www.polestar.com/us/)). Are.na uses neutral greys with `--colors-alert:#E15100` ([Are.na](https://www.are.na/)).
- **Aesop** returned HTTP 403 to both curl user agents, so its palette was not verified. — [Aesop](https://www.aesop.com/)

### Inferences
- The most common pattern in warm-premium systems (Anthropic, Superhuman, Mercury, Notion, Base) is **one warm neutral ramp of 10–14 steps plus several semantic hue ramps**. The brand accent is one of those ramps, not a one-off hex. ColdClock can borrow this structure directly.
- Mercury's orange ramp includes the only "burnt orange" found that is dark enough for white text (`#c45000`, 4.67:1) while still reading as orange. Base's `#ed6c30` and Family's `#FF5310` cannot carry white text.

### Gaps
- Aesop, and Kinfolk's real palette (much of its styling is likely image-based), are unverified. Mobbin, Godly, Land-book and Refero were not consulted in this pass, because the sites' own CSS was used instead.

## Should a winter-safety app lean warm or mix in cold tones? (plus the four candidate palettes)

### Takeaway
Mix them, with a defined role for each: **warm = home, heat, safety, brand; cold = outside air, night, and the threat**. Several live warm-neutral systems already carry a cold secondary: Oura's cream with a slate ramp, Base Power's greige and orange with `#07314b` blue, Anthropic's oat with sky/periwinkle, Superhuman's warm neutrals with blue, and Eight Sleep's warm greys with `#4158ee`. On the chart, the indoor line is warm and the outdoor line is cold-slate, which makes the meaning visible without a legend. Status colours must not reuse the brand accent: Watch Duty keeps its amber brand apart from its red/orange/blue/green alerts, and Family keeps orange apart from valid/invalid/warning.

### Cited Findings
- Cream + slate pairing: Oura `#F7F1E8` / `#EDE9E4` with `--color-slate-100:#d7e2e8` … `-900:#1e2427`, and `-500:#1b3449`. — [Oura](https://ouraring.com/)
- Greige + orange + deep blue in one system: Base `#f0eeeb`, `#ed6c30`, `#07314b`, `#06507e`. — [Base Power](https://www.basepowercompany.com/)
- Warm oat + cold secondaries: Anthropic `#e3dacc` oat, `#6a9bcc` sky, `#184f95` periwinkle-deep. — [Anthropic](https://www.anthropic.com/)
- Night/navy references for the dark hero: Calm `--calm-palette-midnight-blue:#002152`, `--footer-blue:#1b2250`, `--button-blue:#1a3e6f`. Readwise `#151c23`, `#1E2C43`. — [Calm](https://www.calm.com/); [Readwise](https://readwise.io/read)
- Brand accent kept separate from alerts: Watch Duty (above). Family `--color-valid / --color-invalid / --color-warning` are separate from `--orange`. — [Watch Duty](https://www.watchduty.org/); [Family](https://family.co/)

### The four candidates (all values checked by `final.py`)
Shared rules: text never goes below 4.5:1. Hairlines are decorative (about 1.3:1). Every meaningful boundary uses `--border-strong` (3:1 or more). The status levels follow a **lightness ladder** so they stay distinct under colour blindness: calm L*≈46, watch L*≈72–80 (light amber with ink text), warning L*≈36–46, act-now L*≈13–31. Each status always comes with an icon and a word.

#### A. "Ember": warm stone + burnt orange
Sources: Base Power (greige, orange glow `#fbe3d8`), Mercury (beige ramp, `#c45000`/`#a44200`/`#fc9b6f`, dark `#1c1715`), Family (`#f2f0ed`). Closest to the user's peach-glow SaaS reference.

| Token | Hex | Checks |
|---|---|---|
| page bg | `#F2F0ED` | |
| surface / card | `#FFFFFF` | |
| surface-2 (sunken) | `#E9E6E1` | |
| hairline | `#DEDBD5` | decorative |
| border-strong | `#8A837B` | 3.29 bg / 3.74 card |
| ink | `#1C1917` | 15.38 bg / 17.49 card / 14.05 s2 |
| secondary text | `#54524F` | 6.85 / 7.79 / 6.26 |
| muted text | `#6B645B` | 5.13 / 5.83 / 4.69 |
| accent / hover | `#C45000` / `#A44200` | white text 4.67 / 6.25. Accent as a UI shape on bg 4.11 |
| accent as text | `#A44200` | 5.50 bg / 6.25 card / 5.02 s2 |
| accent-on-dark | `#FC9B6F` | 8.50 on dark. Dark text on it 8.50 |
| header/nav | transparent over the glow. After scroll, `rgba(242,240,237,.85)` + blur, ink text (ink on the 85% mix over the dark section 11.28) | |
| dark section | `#1C1715`. Text `#F6F5F2` 16.29, text-2 `#C8C4B8` 10.18 | |
| glows | `#FBE3D8` (ink 14.22, text-2 6.33, muted 4.75), `#FDE0D0` (muted 4.65) | |
| chart | indoor `#C45000` (4.67), outdoor slate `#5A6B7B` (5.49), range band `#FBE3D8`, threshold `#8A837B` dashed (3.74) | |
| calm | fill `#1F7A4D` (white 5.32), text `#17603C` (6.65 bg / 7.57 card / 6.49 tint), tint `#E3F1E7` | |
| watch | fill `#E8A317` (**ink** text 8.06), text `#7A5200` (6.08 / 6.92 / 6.10), tint `#FBF0D2` | |
| warning | fill `#A51D2D` crimson (white 7.46), text `#A51D2D` (6.56 / 7.46 / 6.18), tint `#FCE4E6` | |
| act-now | fill `#4A1020` oxblood (white 15.15), text `#4A1020` (13.32 / 15.15 / 12.05), tint `#F6E0E4` | |

#### B. "Ink": warm stone + black, orange only for urgency (the Domus look)
Sources: Ramp (`#f4f2f0`, `#d2cecb`, `#6e6a68`), Anthropic (`#141413`, `#faf9f5`, `#5e5d59`, `#e8e6dc`, `#e3dacc`), Watch Duty (accent kept apart from alerts).

| Token | Hex | Checks |
|---|---|---|
| page bg / surface / surface-2 | `#F4F2F0` / `#FFFFFF` / `#FAF9F5` | |
| hairline / border-strong | `#D2CECB` / `#8A837B` | border 3.35 / 3.74 |
| ink | `#141413` | 16.51 / 18.43 / 17.50 |
| secondary | `#5E5D59` | 5.90 / 6.59 / 6.26 |
| muted | `#66625F` (**replaces** Ramp's `#6E6A68`, which fell to 3.86–4.32 on the glows) | 5.41 / 6.04 / 5.73. On glows 4.87–4.88 |
| accent (primary pill) / hover | `#141413` / `#30302E` | white 18.43 / 13.22 |
| accent-on-dark | `#FAF9F5` cream pill, ink text | 17.50 |
| header/nav | same colour as the page (`#F4F2F0`), ink text 16.51. Black pill CTA in the nav | |
| dark section | `#141413`. Text `#FAF9F5` 17.50, text-2 `#C2C0B6` 10.10 | |
| glows (landing only, subtle) | `#EDE6DC`, `#F5E4D6` (text-2 5.32, muted 4.87) | |
| chart | indoor ink `#141413`, outdoor `#87867F` (3.65), band `#E8E6DC`, **threshold line `#C2410C`** (5.18). Orange appears only where urgency is meant | |
| calm | `#2E7D5B` (white 5.00) / text `#1F5E48` (6.83 / 7.63 / 6.47) / tint `#E0F0EA` | |
| watch | `#F0B23E` (ink 9.78) / `#7E4700` (6.74 / 7.53 / 6.58) / `#FBEEDB` | |
| warning | `#C2410C` (white 5.18) / `#9A3412` (6.54 / 7.31 / 6.38) / `#FFEDD5` | |
| act-now | `#8C1C1C` (white 9.14) / `#8C1C1C` (8.18 / 9.14 / 7.61) / `#FDE5E2` | |

#### C. "Winter Night": warm sandstone + night navy/slate (fits the night-sky hero)
Sources: Oura (`#F7F1E8`, `#E2DBD3`, slate `#1e2427`, `#4f5f68`, `#1b3449`, `#d7e2e8`), Calm (`#002152` / `#1b2250` night blues), Base (`#07314b`).

| Token | Hex | Checks |
|---|---|---|
| page bg / surface / surface-2 | `#F7F1E8` / `#FFFDF8` / `#EFE6DB` | |
| hairline / border-strong | `#E2DBD3` / `#8C857C` | 3.25 / 3.59 |
| ink | `#1E2427` | 13.99 / 15.45 / 12.73 |
| secondary | `#4F5F68` | 5.90 / 6.52 / 5.37 |
| muted | `#576067` (**replaces** `#5E676D`, which was 4.38 on the glow) | 5.71 / 6.31 / 5.20. Glows 4.87 |
| accent (navy pill) / hover | `#1B3449` / `#10243A` | white 12.85 / 15.72 |
| accent-on-dark | lamplight amber `#F6C27A` | 10.78 on night. Night-colour text on it 10.78 |
| header/nav | floating glass pill over the hero: `rgba(11,26,44,.72)` + blur, text `#F7F1E8`. Worst case over a pure-white photo area is 6.25. **At .55 alpha it drops to 3.51 over white, so do not go below .72** | |
| dark section / night hero | `#0B1A2C`. Text `#F7F1E8` 15.61, text-2 `#B9C6D2` 10.07. "Window glow" amber at ≤25% alpha gives text 8.65 and text-2 5.59 | |
| glows (light pages) | icy `#D7E2E8` + peach `#F6DCC4` (text-2 5.03, muted 4.87) | |
| chart | indoor ember `#B4540A` (4.90), outdoor cold `#3E6A8A` (5.69), band `#D7E2E8`, threshold ink `#1E2427` dashed | |
| status | same as B (calm `#2E7D5B`, watch `#F0B23E`, warning `#C2410C`, act `#8C1C1C`; tints `#E0F0EA` / `#FBEEDB` / `#FDE9DD` / `#FDE5E2`). All pass: see final_out.txt | |

#### D. Wildcard: "Hearth & Frost", dark-first warm charcoal with an ice-blue accent
Rationale: outages happen at night on low phone batteries, so a dark UI is easier on dark-adapted eyes and uses less power on OLED screens (an inference; not measured here). The accent is cold (frost) so that all four statuses can stay warm or hot. Sources: Anthropic's dark slate ramp (`#141413`, `#1f1e1d`, `#262624`, `#30302e`, `#c2c0b6`, `#9c9a92`), Mercury `#1c1715`, Linear (`#08090A` dark canvas).

| Token | Hex | Checks |
|---|---|---|
| page bg / surface / surface-2 | `#141413` / `#1F1E1D` / `#262624` | |
| hairline / border-strong | `#30302E` / `#6E6C66` | 3.51 / 3.17 |
| ink | `#FAF9F5` | 17.50 / 15.80 / 14.39 |
| secondary / muted | `#C2C0B6` / `#9C9A92` | 10.10 / 6.54 (lowest is muted on s2, 5.38) |
| accent (frost pill, **dark text**) / hover | `#9DBCE0` / `#B5CDE8` | `#141413` text 9.40 / 11.29. White text fails, so never use it |
| header/nav | `#141413` at 80% + blur, text `#FAF9F5` 17.50 | |
| deeper section | `#0F0F0E` | text 18.20 |
| glows | ember `#3E2216` (muted 5.16), frost `#1B2533` (muted 5.48) | |
| chart | indoor warm `#F2D7A6` (11.93), outdoor `#7FA3C9` (6.33), band `#262624`, threshold `#C2C0B6` | |
| calm | `#3FA372` (dark text 5.88) / `#6FCF9C` / `#16271E` | |
| watch | `#F5C451` (11.32) / `#F5C451` / `#2A2213` | |
| warning | `#EE7D3B` (6.70) / `#F59A6E` / `#2C1B13` | |
| act-now | `#D93A3A` (white **4.55**, barely passes) / `#F7868A` (7.66) / `#2E1517` | |

### Flags found and fixed during checking
- First drafts failed and were replaced: A muted on glow `#FECDB7` (4.07), so the glow became `#FDE0D0`. B muted `#6E6A68` on the glows (3.86 / 4.32), so muted became `#66625F`. C muted `#5E676D` on the glows (4.38), so it became `#576067`. D glow `#5A2A14` (muted 4.20), so it became `#3E2216`. D's first accent was ember `#F08A4B`, which was ΔE 3.9 from the warning orange (it collided), so it became frost `#9DBCE0`. A's first status set reused orange for warning (ΔE 8.6 from the accent, 4.0 under deutan), so warning became crimson `#A51D2D` and act-now oxblood `#4A1020`.
- **Still flagged, with a required fix:** the light amber **watch fill** (`#E8A317` / `#F0B23E`) is only 1.68–1.91:1 against the light pages, which fails 3:1 as a UI shape. Give watch chips a 1.5px border in the watch text colour (`#7A5200` / `#7E4700`, 6.1–6.7:1), or rely on the ink label and icon. Dark text on the amber passes (8.06–9.78).
- White text on mid-oranges never works: on Base `#ED6C30` and Family `#FF5310` it is about 3:1 or lower. Every palette above uses `#C45000`/`#C2410C` or darker for white text.

### Colour-blind distinguishability (CIEDE2000; normal / protan / deutan / tritan)
- A: accent–warning 22/18/15/10, warning–act 20/17/22/21. The weakest pair is calm–warning under deutan (ΔE 9, flagged), so icons and words are mandatory. Every other pair is ≥10.
- B and C: the accent is ink or navy, ≥18 from every status under all simulations. The weakest is warning–act at 17/16/16/13.
- D: the weakest are calm–warning under protan (11) and watch–warning under deutan (11). Frost accent vs calm under tritan is 16.
- Rough reading: ΔE00 below ~10 is risky for chips seen at a glance. All final pairs are ≥11 except A calm–warning deutan (9). The lightness ladder makes the level order readable even in greyscale.

### Inferences
- Recommended order for this user: **C** (matches the night-sky reference, uses warm and cold meaningfully, and its navy accent never collides with status colours), then **B** (Domus-like, safest for status separation), then **A** (most like the peach-glow SaaS reference, but brand orange has to be policed away from statuses), then **D** (a strong dark mode, or the default after dark).
- A and D work as light/dark pairs (both use Mercury/Anthropic warm ramps), and so do C and a navy-tinted D.

### Gaps
- No real hero photo was tested; the glass-nav numbers assume worst-case white and mid-sky (`#9FB4C8`) backdrops.
- The Machado simulation is a model. Checking in Chrome DevTools' vision-deficiency emulation is still advised.
- The OLED battery benefit of dark mode was not sourced in this pass.

## How do these sites colour their header/nav?

### Takeaway
Three patterns dominate. A **transparent nav over the hero that gains a background on scroll** (Base, Mercury, Cosmos). A **sticky nav in the page colour** (Oura, Ramp, Notion). A **floating pill nav** (Granola). A dark bar appears only on dark-themed sites.

### Cited Findings
- Base Power: `<nav class="… fixed top-0 bg-transparent … transition-[background-color]">`, so it is transparent over the photo hero and the background colour animates in later. — [Base Power](https://www.basepowercompany.com/)
- Mercury: desktop nav has the class `bg-transparent-transparent` with `transition-theme`. — [Mercury](https://mercury.com/)
- Cosmos: `sticky top-0` header, mobile header `bg-transparent`. — [Cosmos](https://www.cosmos.so/)
- Oura: `sticky top-0` header with `data-header-inverse="false"` and `transition-all duration-500`. This suggests it switches to an inverted (light-on-dark) style over dark sections. — [Oura](https://ouraring.com/)
- Ramp: `<header class="fixed inset-x-0 top-0 …">`, with `--nav-button-color:#fff` (white nav text over its hero). — [Ramp](https://ramp.com/)
- Granola: `<nav data-scrolled="false" class="navbar-pill … h-14">`, a floating pill that changes state on scroll. — [Granola](https://www.granola.ai/)
- Notion: header and nav share a `sectionBackground` class, the same colour as the section. — [Notion Calendar](https://www.notion.com/product/calendar)
- Readwise: `--navbar-background: rgba(0,0,0,.85)`, a dark translucent bar on a dark site. — [Readwise](https://readwise.io/read)

### Inferences
- For ColdClock: on the landing page, use a transparent or glass pill over the night hero (C), switching to page colour plus 85% opacity and blur after scroll. On the dashboard, use a solid page-colour sticky bar (no glass), because status must stay legible. The glass alpha must be ≥.72 for dark glass, as computed above.

### Gaps
- Scroll-state colours are only implied by class names and attributes. The actual post-scroll backgrounds were not seen without rendering.
