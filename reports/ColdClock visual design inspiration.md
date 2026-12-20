# Borrow Oura's calm, Base Power's countdown honesty

ColdClock should build its look from **six live sites**. **Oura** and **Eight Sleep** supply the warm, light-weight premium base: cream and greige canvases, weight-300 display type, pill buttons, 20–24px cards and hairlines instead of shadows. **Base Power** is the closest match in both domain and palette (greige `#F0EEEB`, orange `#ED6C30`, a neo-grotesk, pills, a dark photo hero), and its "~4.2 hours" backup estimate is the nearest real precedent for "5 h 17 min until 64°F". **Watch Duty** shows how an emergency product keeps alert colors apart from its brand accent. **Electricity Maps** and **Linear** cover tight display tracking and a disciplined dark mode. No live site combines all of the user's references. Nobody found pairs a 300-weight headline with a greige canvas, a peach glow and an orange-dot eyebrow, so ColdClock is a blend, not a copy. For type, **Inter Variable (OFL 1.1, ~73 KB Latin woff2 with optical sizes)** is the one free font that is safe to commit to a public repo and also has a real Light weight, a Display cut, tabular figures and Spanish coverage. The rest of this report is a spec you can turn straight into CSS tokens. It uses a `#F2F0ED` stone page with `#1C1917` ink (15.38:1). Orange `#C2410C` is the only orange that carries white text (5.18:1). The status ramp runs green, amber, orange, red, and every level has a text-safe shade. The main risk in this aesthetic is the faint greige "quiet" text that premium sites use, which fails WCAG at 2.2–3.4:1. For a safety app, that risk outweighs the look.

A caveat on method: the researchers read CSS tokens, page copy and third-party design-token extractions. They did not look at screenshots. Rendered weights, glows and layouts are unverified, so open each URL before you borrow from it.

## Six sites cover the look; two more cover the function

The table lists, for each site, what to borrow and what to leave out. Oura and Eight Sleep set the tone. Base Power and Watch Duty set the domain. The others each fill one gap.

| Site | Borrow exactly this | Leave this |
|---|---|---|
| **Oura** [ouraring.com](https://ouraring.com/) | Cream/sandstone surface steps (`#fefaef`, `#f7f1e8`, `#efe6db`). 24px hero cards and 12px small cards. A 48px ink pill primary (`#1e2427` on `#f7f1e8`) with a cream hairline secondary. Elevation from hairlines and surface steps, not shadows. A big stat with a superscript footnote ("86%¹", n=3,501) ([Oura](https://ouraring.com/); [shadcn Oura](https://www.shadcn.io/design/oura)). Its app's "glance → focused → exploratory" data-viz tiers ([Instrument](https://instrument.com/work/oura-app)) | The quiet greys `#a8a5a0` (2.19:1) and `#838280` (3.42:1) as text. Amber `#ffb648` as text (1.55:1) |
| **Eight Sleep** [eightsleep.com](https://www.eightsleep.com/) | Temperature as a bare hero number ("64°", "68°"), with "°F" kept only in sentences ("Cooling to 68°F"). A value next to a small status word ("96 · in range"). Duration format "1h 20m" ([Eight Sleep](https://www.eightsleep.com/)). Weight-300 display at -0.02em, tracking loosened at small sizes, `tnum` on, a single soft shadow `rgba(0,0,0,.08) 0 8px 32px`, pills at 9999px, 20px containers ([Refero](https://styles.refero.design/style/e4e8fe86-47ed-4ddd-a6c6-2c28eae9aabe)) | Ash `#a0a0a0` text (2.47:1). Pure-black full-bleed sections on the dashboard |
| **Base Power** [basepowercompany.com](https://www.basepowercompany.com/) | Greige `#F0EEEB`, orange `#ED6C30`, warm greys `#54524F`. 8/12/16/32px radii, plus `rounded-full` for pills and circles. A dark photo hero with a top-and-bottom scrim, `linear-gradient(to bottom, rgba(0,0,0,.64) 0%, transparent 40%, rgba(0,0,0,.62) 84%)` ([Base Power](https://www.basepowercompany.com/)). In the app, backup time is a marked estimate ("~4.2 hours"), it says what it is based on (live usage), and it says how to extend it (switch off loads) ([Base help](https://help.basepowercompany.com/en/articles/10196033)) | Semibold (600) headlines. Go lighter |
| **Watch Duty** [watchduty.org](https://www.watchduty.org/) | The emergency tone. Warm off-white `#F3F3F0`, one brand amber `#F2A900`, and a **separate** semantic alert palette (red, orange, blue, green). Uppercase mono eyebrows at `.1em` tracking. Translucent stone tags `#C0C0B159`. Hairline `#1A1A1A21`. Radii .25–1.25rem plus 999px ([Watch Duty CSS](https://cdn.prod.website-files.com/695fe5e60e4fac5e59c2b8f9/css/watch-duty.webflow.shared.1b4f57bfc.min.css)) | Weight-500 headings |
| **Electricity Maps** [electricitymaps.com](https://www.electricitymaps.com/) | Very tight display tracking (-0.04 to -0.06em). Warm stone neutrals `#EBE7E1` / `#F5F4F2`. A sequential green → amber → brown ramp as a model for status escalation ([Electricity Maps](https://www.electricitymaps.com/)) | Its 9px and 11px text, and tracking tighter than -0.04em |
| **Linear** [linear.app](https://linear.app/) | The night-hero base: blue-tinted near-black `#010102`, a surface ladder `#0f1011` → `#191a1b`, and hierarchy from surface lift and hairlines, with "no atmospheric gradient, no spotlight card" ([shadcn Linear](https://www.shadcn.io/design/linear)) | `#62666d` text on its canvas (3.62:1) |
| Weather Strip [weatherstrip.app](https://www.weatherstrip.app/) | NOAA warnings drawn **on the forecast timeline** at the hour they apply. Use this for the 64°F crossing on ColdClock's chart. A sand → peach → burnt orange → deep red palette, and 24–26px radii ([Weather Strip](https://www.weatherstrip.app/)) | System-font body |
| Hello Weather [helloweather.com](https://helloweather.com/) | Dark-mode accents: ink `#11151D` / `#1E243C`, a gold `#FFD586` highlight, translucent whites, and short plain headlines ([Hello Weather](https://helloweather.com/)) | Chat-bubble radii |
| SPAN / tado° | Copy only. SPAN: "instantly check how long your battery will last" ([SPAN](https://www.span.io/)). tado°: conversational heads ("Left home in a hurry?") and the "22%¹" footnoted stat ([tado°](https://www.tado.com/)). tado° also stores card radii and pill badges as tokens ([tado° en](https://www.tado.com/en)) | SPAN's 700-weight type |
| Teenage Engineering [teenage.engineering](https://teenage.engineering/) | Weight restraint: display never above 300, hairlines only ([shadcn TE](https://www.shadcn.io/design/teenage-engineering/raw)) | 0px radius, weight-100 body |

Two references are functional rather than visual. Tesla's app puts **"Back-up Time Remaining"** on the home screen ([Tesla Energy Library](https://energylibrary.tesla.com/docs/Public/More/Powerhub/Residential/UserManual/en-us/GUID-0967EA08-2E61-4868-A1D1-10191DFE4D86.html)). When connectivity drops, it shows a **"Limited Connectivity" banner but keeps local data visible** ([Tesla](https://tesla.com/support/energy/powerwall/own/connecting-network)). Both carry over directly to an outage app that has to keep working offline. Weather brands made a poor pool: Tomorrow.io, Zoom Earth and Pano AI all use bold weights and blue gradients, which is the generic look to avoid ([Tomorrow.io](https://www.tomorrow.io/); [Zoom Earth](https://zoom.earth/)). The researchers found **no live, inspectable web example of a well-designed countdown-to-threshold display**, so the countdown treatment below is a synthesis.

## Inter Variable is the only free font that does every job

Use **Inter v4, variable, with the optical-size axis**, as the single family for the whole app. It is **SIL OFL 1.1**, so you can self-host it, subset it and commit it to a public GitHub repo, as long as `OFL.txt` sits next to the files ([rsms.me/inter](https://rsms.me/inter/); [Fontsource API](https://api.fontsource.org/v1/fonts/inter)). The `opsz` axis (14–32) gives a Display cut for big light headlines and a Text cut, with a taller x-height and ink traps, for 16–18px body ([rsms.me/inter](https://rsms.me/inter/)). The paid Helvetica Now Display family sells the same split. Inter has a real 300, a `tnum` feature for steady clock digits, and á é í ó ú ñ ü ¿ ¡ in its Latin subset. It is also the most-cited free match for both Neue Montreal and Helvetica Now ([fontalternatives Neue Montreal](https://fontalternatives.com/alternatives/neue-montreal/with/neo-grotesque/); [fontalternatives Helvetica Now](https://fontalternatives.com/alternatives/helvetica-now/with/neo-grotesque/)). To self-host it, run `npm i @fontsource-variable/inter` and copy `files/inter-latin-opsz-normal.woff2` (**72.9 KB**) into `/fonts`. If you would rather not ship optical sizes, static Latin 300 and 400 files total about **48 KB** ([Fontsource CDN](https://cdn.jsdelivr.net/fontsource/fonts/inter:vf@latest/latin-opsz-normal.woff2)). One catch: Fontsource's subset keeps `tnum` but strips Inter's `cv`/`ss` alternates. If you want those, use `InterVariable.woff2` from the [v4.1 GitHub release](https://github.com/rsms/inter/releases/tag/v4.1), which is larger.

The runner-up is **Geist** (OFL, 100–900, `tnum`, a **29.4 KB** variable file). It draws on Swiss type and Suisse Int'l and reads as more distinctive "premium tech", but it has no optical sizes ([vercel/geist-font](https://github.com/vercel/geist-font)). **Host Grotesk** (OFL, 300–800, 20 KB) has fixed-width digits by default. Several fonts are ruled out. **Satoshi, General Sans, Switzer and Cabinet Grotesk** use Fontshare's FFL 2.0, which forbids distribution "through … repository … publicly accessible servers" and forbids subsetting ([Fontshare FFL in download zip](https://api.fontshare.com/v2/fonts/download/satoshi)). The **Neue Montreal trial** is for personal, non-commercial use only ([Pangram Pangram FAQ](https://pangrampangram.com/faq)). Albert Sans and DM Sans have proportional digits and no `tnum`, so a ticking clock would jitter. Instrument Sans, Schibsted, Familjen and Golos have no Light weight.

```css
@font-face{font-family:"Inter";src:url(/fonts/inter-latin-opsz-normal.woff2) format("woff2");
  font-weight:100 900;font-style:normal;font-display:swap;}
/* keep /fonts/OFL.txt in the repo */
```

## The spec: tokens you can paste

All contrast ratios below use the WCAG 2.x relative-luminance formula, and none are rounded up. "4.499:1 would not meet the 4.5:1 threshold" ([W3C 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)). The research notes computed most of them. The night-mode and on-white status values were recomputed for this report. Re-check final hexes in WebAIM before shipping.

### Palette with contrast

The neutral set adapts Base Power's greige and Tailwind's stone ramp. The research found one hard cliff: **any greige lighter than `#716A62` fails 4.5:1 on the page**.

| Token | Hex | On page `#F2F0ED` | On card `#FFFFFF` | Use |
|---|---|---|---|---|
| `--bg` | `#F2F0ED` | — | — | Page |
| `--surface` / `--surface-2` / `--sunken` | `#FFFFFF` / `#FAF8F5` / `#E7E3DE` | 1.14 / — / 1.12 | — | Cards, alt panels, pressed. Decorative steps only; they carry no meaning |
| `--ink` | `#1C1917` | **15.38** | 17.49 | Headlines, numerals, primary pill |
| `--text` | `#44403C` | 9.03 | 10.27 | Body, checklist |
| `--text-2` | `#57534E` | 6.71 | 7.63 | Secondary text, units |
| `--eyebrow` | `#5E5850` | 6.18 | 7.03 | Uppercase labels |
| `--muted` | `#6B645B` | 5.13 | 5.83 (4.57 on sunken) | The lightest allowed text |
| `--border-strong` | `#8A837B` | 3.29 | 3.74 | Outlined/circle button borders, chart threshold (meets 3:1 non-text) |
| `--hairline` | `#D6D3D1` | 1.31 | — | Decorative dividers only |
| `--accent` | `#C2410C` | 4.55 (as text, barely) | 5.18 (white text on it) | Orange pill fill, meaningful dots |
| `--accent-text` | `#9A3412` | 6.42 | 7.31 | Orange as text, links |
| `--accent-bright` | `#F97316` | 2.46 (fail) | — | Eyebrow dot (decorative), glow. Ink on it = 6.24 |
| `--glow-max` | `#FDD5BC` | — | — | Peak glow behind any text. Ink 12.84, text 7.54, text-2 5.60 |

Mid-oranges around `#DC4A0A` are a dead zone where neither white (4.18) nor ink (4.19) passes, so pick a side. Use `#C2410C` with white text, or `#F97316` with ink text, and never white on `#EA580C` or anything brighter.

**Night hero tokens.** These follow Linear and Hello Weather. They were computed for this report and have not been tested on a real photo. `--night:#0B1020` takes white text at 18.93. `--night-text-2:#B8BCC8` is 9.98. `--night-accent:#FDBA74` (peach, as text or dot) is 11.23. The glass fallback `#11162A` takes white at 17.92.

### Status levels

Each level needs **three values**: a solid fill for chips and icons, a darker text-safe shade, and a tint. Calm green `#15803D` and watch amber `#B45309` fail as text on the page at 4.41:1. Tinted cards are also **invisible as boundaries**, because each tint sits 1.01–1.07:1 against the page. Every status card therefore needs a 3:1 border, a side bar or a solid chip.

| Level | `--x` solid (white text) | `--x-text` on page / on white | `--x-tint` (text on tint) |
|---|---|---|---|
| Calm | `#15803D` (5.02) | `#166534` 6.27 / 7.13 | `#DCFCE7` (6.49) |
| Watch | `#B45309` (5.02) | `#92400E` 6.23 / 7.09 | `#FEF3C7` (6.37) |
| Warning | `#C2410C` (5.18) | `#9A3412` 6.42 / 7.31 | `#FFEDD5` (6.38) |
| Act now | `#B91C1C` (6.47) | `#991B1B` 7.31 / 8.31 | `#FEE2E2` (6.80) |

This ramp follows Watch Duty's practice of keeping a semantic alert palette apart from the brand color ([Watch Duty CSS](https://cdn.prod.website-files.com/695fe5e60e4fac5e59c2b8f9/css/watch-duty.webflow.shared.1b4f57bfc.min.css)). The brand orange and the Warning orange are the same hex, which creates a real collision. The fix is to make **dashboard CTAs ink pills**, and to allow an orange-filled pill only in the landing-page hero, which never shows a status. On the dashboard, brand orange then appears only as the eyebrow dot and the glow.

### Type scale

The weight floors come from APCA. Lc 60 content text needs at least 36px at weight 300, and Lc 75 body text needs 24px/300 or 18px/400 ([APCA in a Nutshell](https://git.apcacontrast.com/documentation/APCA_in_a_Nutshell.html)). WCAG also warns that thin strokes "may be rendered … with a much fainter color" ([W3C 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)). The rule follows: **weight 300 only at 36px and up, 400 for anything people need to read, never 200**. Inter's own tracking settles at about -0.022em above 32px ([Inter dynamic metrics](https://d.rsms.me/inter-website/v3/dynmetrics/)). The scale below tightens from there, but only at large sizes.

```css
:root{
  --font:"Inter",system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;
  --step-countdown:clamp(4.5rem,3rem + 10vw,7rem);   /* 72→112px, 300, -0.04em, lh 1 */
  --step-display:  clamp(2.5rem,1.8rem + 4vw,4rem);  /* 40→64px, 300, -0.035em, lh 1.05 */
  --step-h2:       clamp(1.75rem,1.5rem + 1vw,2rem); /* 28→32px, 400, -0.02em, lh 1.15 */
  --step-tile:     clamp(2.25rem,2rem + 1.5vw,3rem); /* 36→48px, 300, -0.03em */
  --step-body:     1.125rem;   /* 18px, 400, 0, lh 1.5 */
  --step-small:    1rem;       /* 16px floor for meaningful text */
  --step-eyebrow:  0.8125rem;  /* 13px, 600, +0.08em, uppercase */
}
html{font-size:100%} /* rem everywhere; respect user zoom */
body{font:400 var(--step-body)/1.5 var(--font);font-optical-sizing:auto;color:var(--text);background:var(--bg)}
h1,.display{font-size:var(--step-display);font-weight:300;line-height:1.05;letter-spacing:-0.035em;color:var(--ink);text-wrap:balance}
.eyebrow{font-size:var(--step-eyebrow);font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--eyebrow)}
.eyebrow::before{content:"";display:inline-block;inline-size:.5em;block-size:.5em;border-radius:50%;
  background:var(--accent-bright);margin-inline-end:.5em;vertical-align:.1em} /* decorative; label carries meaning */
p,li{max-inline-size:38ch}
```

### Radius, surfaces, shadows and glow

The radius set is `--r-sm:12px` (inputs, small cards), `--r-md:16px`, `--r-lg:24px` (tiles and cards, the Oura and tado° value), `--r-xl:32px` (countdown hero card, Base Power's largest) and `--r-pill:999px`. Elevation follows Oura and Linear: **white cards on the stone page, a 1px `--hairline`, no shadow by default**. The one exception is Eight Sleep's single soft shadow, `--shadow-float:0 8px 32px rgba(0,0,0,.08)`, which is reserved for the sticky mobile action bar and popovers. The peach glow is a single fixed `radial-gradient()` layer with its center offset off-canvas, and it is never applied with `filter:blur()`. Chrome's engineers note that blur cost grows with radius and area and that animated blur is "very slow" ([Chrome for Developers](https://developer.chrome.com/blog/animated-blur)). That matters on a low-battery phone during an outage. Where text overlaps the glow, keep the glow at or below `#FDD5BC`. At a stronger `#F6B58C`, `--text-2` drops to 4.33:1 and fails.

```css
.glow{position:fixed;inset:0;z-index:-1;pointer-events:none;
  background:radial-gradient(60vmax 45vmax at 85% -10%,#FDD5BCcc,transparent 70%),
             radial-gradient(40vmax 30vmax at -10% 30%,#FDE7D6aa,transparent 70%)}
.card{background:var(--surface);border:1px solid var(--hairline);border-radius:var(--r-lg);padding:clamp(20px,4vw,32px)}
```

### Buttons and focus

WCAG 2.5.8 sets a 24×24px minimum target, and **a 24px-diameter circle fails it**, because a 24px square does not fit inside the circle ([W3C 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)). Stress also degrades fine motor control ([Smashing](https://smashingmagazine.com/2025/11/designing-for-stress-emergency/)). So pills are 48px tall and circle buttons are 52px across. A two-color focus ring (technique C40) shows on both ink and orange fills ([W3C 2.4.13](https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance.html)).

```css
.btn{min-height:48px;padding:0 24px;border-radius:var(--r-pill);font:500 1.0625rem/1 var(--font);
  display:inline-flex;align-items:center;gap:.5rem;touch-action:manipulation}
.btn--primary{background:var(--ink);color:#fff}                       /* 17.49:1 */
.btn--accent{background:var(--accent);color:#fff}                     /* 5.18:1, landing hero only */
.btn--secondary{background:var(--surface);color:var(--ink);border:1.5px solid var(--border-strong)} /* 3.29 border */
.btn--circle{inline-size:52px;block-size:52px;padding:0;justify-content:center;border-radius:50%;
  border:1.5px solid var(--border-strong);background:transparent}      /* aria-label + visible caption */
.btn:focus-visible{outline:3px solid var(--ink);outline-offset:3px;box-shadow:0 0 0 3px #fff}
@media (forced-colors:active){.btn{border:2px solid ButtonText}.btn:focus-visible{outline-color:Highlight}}
```

Keep one ink primary per screen. On mobile, put it in a sticky bottom bar, and space adjacent pills at least 8px apart.

### Countdown and tiles

The countdown combines Eight Sleep's numeral treatment with Base Power's honesty about estimates. The numeral is **ink, weight 300, tabular**. Units ("h", "min") are set at 0.42em, weight 400, in `--text-2`. A small "About" eyebrow sits above, and below it a sentence-size qualifier: "until your home drops below 64°F". A superscript footnote, following the Oura and tado° pattern, links to the assumptions. CDC risk-communication guidance says to state what is known and what is not ([CDC CERC](https://stacks.cdc.gov/view/cdc/22159/cdc_22159_DS1.pdf)), so the footnote should give the inputs and the error range: "Based on 28°F outside and your insulation; ±40 min." Urgency is carried by the chip, the icon and the copy. **Never make the digits orange.** `#C2410C` numerals reach only 4.55:1 on stone and drop below 4.5:1 over the glow.

```css
.countdown{font-size:var(--step-countdown);font-weight:300;line-height:1;letter-spacing:-0.04em;color:var(--ink);
  font-variant-numeric:tabular-nums lining-nums}
.countdown .unit{font-size:.42em;font-weight:400;letter-spacing:-0.01em;color:var(--text-2);margin-inline:.08em .3em}
.countdown sup a{font-size:.18em;vertical-align:2.2em;color:var(--accent-text)}
.tile{background:var(--surface);border:1px solid var(--hairline);border-radius:var(--r-lg);padding:20px;min-height:140px;
  display:grid;align-content:space-between}
.tile-value{font-size:var(--step-tile);font-weight:300;letter-spacing:-0.03em;font-variant-numeric:tabular-nums;color:var(--ink)}
.tile-value .sup{font-size:.45em;font-weight:400;vertical-align:.85em;color:var(--text-2)} /* 61<span class=sup>°F</span> */
```

Tiles use the Eight Sleep value-plus-word pattern: an eyebrow such as "INDOOR NOW", a big light value "61°F", and a small status word ("falling 0.6° / hr"). Mark the countdown up as `aria-hidden` visual text plus a visually hidden sentence ("About 5 hours 17 minutes until your home drops below 64 degrees Fahrenheit"). Put that sentence in an `aria-live="polite"` region that updates **at most every 15 minutes**. Repaint the visible numeral once a minute, and never show ticking seconds. The chart draws indoor temperature in ink, outdoor in `--muted`, and the 64°F threshold as a **labeled dashed line in `--border-strong` or darker**. Following Weather Strip, the crossing point is labeled on the chart itself ("below 64°F at ~11:40 pm"), so the chart and the countdown say the same thing. Gridlines use `--hairline`, and the chart has a text summary for screen readers.

### Status escalation

Under stress, "peripheral vision narrows, reading comprehension drops, fine motor skills deteriorate" ([Smashing](https://smashingmagazine.com/2025/11/designing-for-stress-emergency/)). Escalation therefore adds weight, fill and position, never motion. USWDS asks alerts to lead with the type word and not to rely on color or icon alone, and it reserves `role="alert"` for messages that need immediate attention ([USWDS Alert](https://designsystem.digital.gov/components/alert/)).

| Level | Chip | Screen change | Copy | ARIA |
|---|---|---|---|---|
| Calm | Outline chip, `--calm-text` word, `--calm` dot, check icon | None. The airy page carries reassurance | "Your home stays warm until about 11 pm." | Static |
| Watch | `--watch-tint` fill, `--watch-text` word, 2px `--watch` left bar, clock icon | None | "Start the plan in the next hour." | `role="status"` on change |
| Warning | Solid `--warn` chip, white text, triangle icon | Status card moves above the chart | "Do these 3 things now." | `role="status"` |
| Act now | Solid `--act` chip, white text, octagon icon | Full-width band pinned to top. Countdown weight 500. Checklist collapses to the single next step with one big button | "Go to a warm place. Call 211." | `role="alert"` once, on transition |

The checklist follows GOV.UK's task-list idea as Smashing describes it: one item expanded, each step taking 10–30 seconds, with status words ("Done", "Next", "Later") instead of color alone. For Warning text, use GOV.UK's pattern of an `aria-hidden` icon, a visually hidden prefix and a `<strong>` message ([GOV.UK Warning text](https://design-system.service.gov.uk/components/warning-text/)). An act-now card can switch to ink `#1C1917` with white text (17.49:1) and `#FCA5A5` highlights (9.21:1). That shift into a high-contrast mode tells the user "this is different" without any flashing.

### Night hero, glass, motion and print

The optional night hero uses `--night` plus Base Power's top-and-bottom scrim over any photo. Glass goes on **only the nav pill**, and it is a dark tint, never white. **White at 12% over an orange glow gives white text just 2.62:1**, while dark `#0B1020` at 50–70% gives 7.94–12.09:1. NN/g likewise says glass is "best when utilized sparingly" over simple backgrounds ([NN/g](https://www.nngroup.com/articles/glassmorphism/)). `prefers-reduced-transparency` is not Baseline ([MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-transparency)), so the solid fallback has to pass on its own.

```css
.glass-nav{background:rgba(11,16,32,.72);border-radius:var(--r-pill)}
@supports ((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))){
  .glass-nav{background:rgba(11,16,32,.55);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px)}}
@media (prefers-reduced-transparency:reduce){.glass-nav{background:#11162A;backdrop-filter:none}}
@media (prefers-contrast:more){:root{--muted:#44403C;--text-2:#44403C}.glass-nav{background:#000}}
html.lite .glow{display:none} html.lite .glass-nav{backdrop-filter:none;background:#11162A} /* battery saver */
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition-duration:.01ms!important}}
@media print{
  body{background:#fff;color:#000;font-size:12pt} .glow,.glass-nav,nav,.btn--circle{display:none!important}
  .card{border:1pt solid #000;border-radius:0;break-inside:avoid;box-shadow:none}
  .countdown{font-size:36pt;font-weight:400} .checklist li::before{content:"☐ "}
  .status-chip{border:1.5pt solid #000;color:#000;background:none}
  a[href^="tel:"]::after{content:" (" attr(href) ")"}}
```

### Pitfalls this aesthetic invites

The research shows that most of the premium references fail their own secondary text: Oura's ink-quiet (2.19:1), Eight Sleep's Ash (2.47:1) and Linear's tertiary (3.62:1) are the clearest cases. The ColdClock rule is that **no text is lighter than `--muted #6B645B`**, and `#716A62` is the absolute floor on page and cards (4.69:1), never on `--sunken`. The other traps are all things the reference sites do. Do not use 9–11px labels (Electricity Maps), weight-200 or weight-100 type (Oura's pull-quotes, Teenage Engineering's body), or tracking tighter than -0.04em (Electricity Maps), and loosen tracking to 0 at body sizes. White text must never sit on bright orange or on light glass. Status must never be shown by color alone, since green, amber, orange and red differ mostly in lightness for people with red-green color blindness (no color-blindness simulation was run, so check in Chrome DevTools). App screenshots and charts need real alt text, which SPAN and Watch Duty ship without. Finally, avoid the "vibecoded" tells: a gradient on every card, purple-blue gradients, heavy shadows, bold 700 headlines, emoji icons and centered everything. Use one glow, on the landing hero and behind the countdown, and keep dashboard cards flat.

## Conclusion

The user's taste and the use case conflict in one specific place: the faint, light, low-contrast details that make Oura and Eight Sleep feel expensive are exactly what fail older adults on a dim phone during an outage. Lightness does not have to go. It has to move to the parts that can carry it: weight 300 only at 36px and up, airy space, warm surfaces and one glow. Every word a user has to read stays at least 5:1. Base Power and Tesla suggest that ColdClock's credibility will come less from visual polish than from treating the countdown as an honest estimate, with "About", a stated basis, a range, and the "how to extend it" checklist placed directly beneath.

Two things remain unverified and should be checked before the build is locked: how these sites actually render (no screenshots were reviewed) and how the status ramp looks to color-blind users. The most valuable next step is a 10-minute test with the countdown and act-now screens at real size on a cheap Android phone at low brightness. That is where weight 300, the greige text and the glow are most likely to fail.
