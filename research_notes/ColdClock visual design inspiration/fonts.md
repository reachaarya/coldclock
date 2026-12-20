# Free, self-hostable neo-grotesk fonts for ColdClock (offline HTML/CSS, public GitHub repo, Spanish)

Method note: much of the data below is primary measurement, not blog claims. On 2026-12-13 I queried the Fontsource API for each family (`https://api.fontsource.org/v1/fonts/<id>` and `/v1/variable/<id>`), downloaded the Latin-subset woff2 files from the Fontsource CDN (`https://cdn.jsdelivr.net/fontsource/fonts/<id>@latest/latin-<weight>-normal.woff2` and `<id>:vf@latest/latin-wght-normal.woff2`), downloaded the full upstream variable TTFs from the google/fonts GitHub repo (`https://raw.githubusercontent.com/google/fonts/main/ofl/<family>/...`) and the Fontshare zips (`https://api.fontshare.com/v2/fonts/download/<id>`). I then inspected them with fontTools for: the `tnum` OpenType feature, whether digits are fixed-width by default, variable axes, glyphs for á é í ó ú ñ Ñ ü Ü ¿ ¡, and file size. "Measured" in the citations below refers to this process.

## Comparison table (master)

Legend: **OFL** = SIL Open Font License 1.1 (self-hosting and redistribution in a public repo both allowed; keep the OFL.txt next to the files). **FFL** = ITF Free Font License 2.0 (Fontshare). Sizes are the Fontsource **Latin subset** woff2 (U+0000-00FF etc., which already contains every Spanish character: á é í ó ú ñ ü ¿ ¡). "VF" = the Fontsource variable `wght`-axis Latin file (covers all weights in one file).

| Family | License | Public-repo OK? | Weights (has 300 / 200?) | Variable axes (upstream) | `tnum` feature | Digits by default | Spanish | Latin woff2: 300 / 400 / VF | Fontsource npm | Verdict |
|---|---|---|---|---|---|---|---|---|---|---|
| **Inter (4.x, incl. "Display" via opsz)** | OFL | Yes | 100-900 (yes/yes) | opsz 14-32, wght 100-900 | Yes | Proportional (turn on tabular-nums) | Yes | 23.9 KB / 23.7 KB / 48.4 KB (wght only); **72.9 KB opsz+wght** | `@fontsource/inter`, `@fontsource-variable/inter` | **Top pick** |
| Inter Tight | OFL | Yes | 100-900 | wght | Yes | Proportional | Yes | 22.5 / 22.0 / 44.9 KB | `@fontsource/inter-tight` | Good headline-only alternative |
| **Geist** (Vercel) | OFL | Yes | 100-900 (yes/yes) | wght 100-900 | Yes | Proportional | Yes | 13.2 / 13.0 / 29.4 KB | `@fontsource/geist`, also npm `geist` | **Runner-up** |
| Host Grotesk | OFL | Yes | 300-800 (300 yes, 200 no) | wght 300-800 | No feature | **Fixed-width by default** | Yes | 13.5 / 13.7 / 20.3 KB | `@fontsource/host-grotesk` | Strong #3 |
| Hanken Grotesk | OFL | Yes | 100-900 | wght | No feature | **Fixed-width by default** | Yes | 14.5 / 13.5 / 34.7 KB | `@fontsource/hanken-grotesk` | Viable |
| Public Sans | OFL | Yes | 100-900 | wght | Yes | — | Yes | 14.6 / 14.6 / 26.8 KB | `@fontsource/public-sans` | Viable (neutral, less "premium") |
| Onest | OFL | Yes | 100-900 | wght | Yes | — | Yes | 15.2 / 14.7 / 33.8 KB | `@fontsource/onest` | Viable |
| Albert Sans | OFL | Yes | 100-900 | wght | **No** | Proportional | Yes | 10.2 / 10.0 / 32.0 KB | `@fontsource/albert-sans` | Weak for a clock (no tabular digits) |
| DM Sans | OFL | Yes | 100-1000 | opsz 9-40, wght 100-1000 | **No** | Proportional | Yes | 13.7 / 14.2 / 36.9 KB | `@fontsource/dm-sans` | Weak for a clock (no tabular digits); geometric |
| Manrope | OFL | Yes | 200-800 | wght | Yes | — | Yes | 14.3 / 14.4 / 24.5 KB | `@fontsource/manrope` | Geometric-ish, less neo-grotesk |
| Figtree | OFL | Yes | 300-900 (no 200) | wght | Yes | — | Yes | 10.7 / 11.4 / 20.2 KB | `@fontsource/figtree` | Geometric/friendly |
| Plus Jakarta Sans | OFL | Yes | 200-800 | wght | Yes | — | Yes | 12.2 / 11.8 / 27.3 KB | `@fontsource/plus-jakarta-sans` | Geometric |
| Funnel Sans / Funnel Display | OFL | Yes | 300-800 | wght | Yes | — | Yes | ~10.4 / ~10.6 / ~17.5 KB | `@fontsource/funnel-sans`, `@fontsource/funnel-display` | Quirky; less neutral |
| Mona Sans | OFL | Yes | 200-900 | wdth 75-125, wght 200-900 | Yes | — | Yes | 20.9 / 20.9 / 39.8 KB | `@fontsource/mona-sans` | Viable (GitHub's grotesk) |
| Hubot Sans | OFL | Yes | 200-900 | wdth 75-125, wght 200-900 | Yes | — | Yes | 21.1 / 20.9 / 48.3 KB | `@fontsource/hubot-sans` | Too mechanical/technical |
| Radio Canada | OFL | Yes | 300-700 | wght | Yes | — | Yes | 11.4 / 11.5 / 25.3 KB | `@fontsource/radio-canada` | OK; Radio Canada **Big** is 400-700 only |
| Archivo | OFL | Yes | 100-900 | wght (+wdth upstream) | Yes | — | Yes | 14.4 / 14.7 / 34.9 KB | `@fontsource/archivo` | Grotesk with character; less Helvetica-like |
| Space Grotesk | OFL | Yes | 300-700 | wght | Yes | — | Yes | 12.9 / 13.4 / 22.3 KB | `@fontsource/space-grotesk` | Quirky; not neutral |
| Bricolage Grotesque | OFL | Yes | 200-800 | opsz 12-96, wdth 75-100, wght | Yes | — | Yes | 22.2 / 22.4 / 41.2 KB | `@fontsource/bricolage-grotesque` | Quirky/expressive; not neo-grotesk |
| Instrument Sans | OFL | Yes | **400-700 only** | wdth 75-100, wght 400-700 | Yes | — | Yes | — / 16.9 / 30.1 KB | `@fontsource/instrument-sans` | Disqualified (no Light) |
| Schibsted Grotesk | OFL | Yes | **400-900 only** | wght | Yes | — | Yes | — / 24.3 / 46.8 KB | `@fontsource/schibsted-grotesk` | Disqualified (no Light) |
| Familjen Grotesk | OFL | Yes | **400-700 only** | wght | Yes | — | Yes | — / 11.7 / 18.9 KB | `@fontsource/familjen-grotesk` | Disqualified (no Light) |
| Golos Text | OFL | Yes | **400-900 only** | wght | Yes | — | Yes | — / 12.0 / 37.9 KB | `@fontsource/golos-text` | Disqualified (no Light) |
| Satoshi (Fontshare) | FFL 2.0 | **No** | 300-900 | wght 300-900 | Yes | Proportional | Yes | Light 23.8 / Reg 27.2 / VF 42.6 KB (full, unsubsetted) | not on Fontsource | **Disqualified** (license) |
| General Sans (Fontshare) | FFL 2.0 | **No** | 200-700 | wght 200-700 | No | Proportional | Yes | 24.1 / 23.9 / 38.1 KB | not on Fontsource | **Disqualified** (license) |
| Switzer (Fontshare) | FFL 2.0 | **No** | 100-900 | wght 100-900 | No feature | Fixed-width by default | Yes | 18.4 / 16.7 / 43.2 KB | not on Fontsource | **Disqualified** (license) |
| Cabinet Grotesk (Fontshare) | FFL 2.0 | **No** | 100-900 | wght 100-900 | No | Proportional | Yes | 20.8 / 20.8 / 41.9 KB | not on Fontsource | **Disqualified** (license; also display-ish) |
| Neue Montreal free trial (Pangram Pangram) | Trial, personal use only | **No** | trial ships "selected key styles" | no variable | n/a | n/a | n/a | n/a | n/a | **Disqualified** (personal use only) |
| Unbounded | (display-only) | — | — | — | — | — | — | — | — | Excluded per brief (display-only), not checked |

"—" in the "Digits by default" column = not measured (fonts with a `tnum` feature can be made fixed-width with CSS either way).

## Q1: License for each, and can it be self-hosted and committed to a public GitHub repo?

### Takeaway
Every Google Fonts / Fontsource candidate on the list is SIL OFL 1.1, so they can all be self-hosted and committed to a public repo. All four Fontshare fonts (Satoshi, General Sans, Switzer, Cabinet Grotesk) and the Pangram Pangram Neue Montreal trial are disqualified. Fontshare's FFL 2.0 lets you self-host on your own site, but it forbids putting the files in a public repository and forbids subsetting or converting them. The Neue Montreal trial is for personal, non-commercial use only.

### Cited Findings
- The Fontsource API reports the license as `OFL-1.1` for Inter, Inter Tight, Geist, Instrument Sans, Host Grotesk, Manrope, Figtree, Onest, Hanken Grotesk, Schibsted Grotesk, Funnel Sans, Funnel Display, Bricolage Grotesque, Familjen Grotesk, Albert Sans, Plus Jakarta Sans, DM Sans, Mona Sans, Hubot Sans, Radio Canada, Radio Canada Big, Golos Text, Public Sans, Archivo, and Space Grotesk. — [Fontsource API, e.g. /v1/fonts/inter](https://api.fontsource.org/v1/fonts/inter) (each queried as `/v1/fonts/<id>`)
- Satoshi, General Sans and Switzer are **not** in Fontsource (the API returned no record). — [Fontsource API](https://api.fontsource.org/v1/fonts/satoshi)
- Geist: "This Font Software is licensed under the SIL Open Font License, Version 1.1." — [vercel/geist-font GitHub](https://github.com/vercel/geist-font)
- Inter is free and open source under the SIL Open Font License 1.1. — [rsms.me/inter](https://rsms.me/inter/)
- The Fontshare zips (Satoshi, General Sans, Switzer, Cabinet Grotesk) ship `License/FFL.txt` = "ITF Free Font License (FFL) Version 2.0 - 17 Aug 2026". Its key terms:
  - Allowed: use "for personal or commercial purposes, free of charge". Also: "You may self-host the Font Software on your own servers or infrastructure for use on your own websites and applications, including through standard webfont technologies such as CSS @font-face."
  - Not allowed: the font "may not ... be distributed ... or otherwise made available to any other person or entity ... This includes distributing the Font Software through another font website, font library, marketplace, **repository**, download service ... **publicly accessible servers**, file-sharing services".
  - Not allowed: modifying the files, explicitly including "**subsetting, format conversion**, or altering font names".
  - Not allowed: offering the font to third parties as a selectable font in a service.
  - Source: [Fontshare download, FFL.txt inside the zip](https://api.fontshare.com/v2/fonts/download/satoshi) (same FFL.txt in all four zips)
- Pangram Pangram FAQ: "All of our fonts are free to try for personal use as long as it is not used in a commercial project." It adds that you "can use them in your portfolio (PDF, print or web!) and school project for examples." The FAQ says nothing about redistributing the files. — [Pangram Pangram FAQ](https://pangrampangram.com/faq)
- Third-party summary: Pangram trial fonts are limited to personal, non-commercial projects, and web embedding needs a separate paid license. — [licenseorg.com guide](https://licenseorg.com/guide/fonts/pangram-pangram) (secondary source, not the EULA itself)
- The formal Pangram EULA is at [pangrampangram.com/pages/eula](https://pangrampangram.com/pages/eula). Its trial-specific wording was not retrieved (the /pages/licensing URL returned 404).

### Inferences
- **Fontshare fonts in a public GitHub repo:** committing the woff2 files to a public repo is "distributing ... through a repository / publicly accessible servers". It almost certainly breaches FFL 2.0. A self-hosted website alone would be fine. Also, FFL forbids subsetting, so you could not trim them to Latin either.
- **Neue Montreal trial:** it is personal-use only, gives no redistribution right, and ships only "selected key styles". That makes it unsuitable for a public repo.
- **OFL obligations:** put `OFL.txt` (and the copyright notice) in the fonts folder. Don't sell the fonts on their own. A modified or subsetted version must not use a Reserved Font Name, if the font declares one. Subsetting to Latin and converting to woff2 is normal practice; Fontsource and Google Fonts do it.

### Gaps
- I did not read the full Pangram EULA text for the trial terms; the FAQ is the authoritative public statement I found.
- I did not check each OFL font's Reserved Font Name declaration. It only matters if you subset or modify the files yourself rather than using Fontsource's pre-built subsets.

## Q2: Where to download woff2; weights; variable; tabular figures; Spanish; file size

### Takeaway
All OFL candidates can be installed via npm (`@fontsource/<id>` for static weights, `@fontsource-variable/<id>` for variable). You then copy the woff2 files into the repo, so nothing loads from a CDN at runtime. Every candidate covers Spanish in its basic Latin subset.

The Light (300) weight is the main filter:
- No 300: Instrument Sans, Schibsted Grotesk, Familjen Grotesk, Golos Text, Radio Canada Big.
- No tnum feature and proportional digits by default, which is bad for a clock: Albert Sans and DM Sans.

### Cited Findings
- Weight ranges (Fontsource API):
  - 100-900: Inter, Inter Tight, Geist, Onest, Hanken Grotesk, Albert Sans, Public Sans, Archivo
  - 100-900 (DM Sans goes to 1000 upstream): DM Sans
  - 200-800: Manrope, Bricolage Grotesque, Plus Jakarta Sans
  - 200-900: Mona Sans, Hubot Sans
  - 300-800: Host Grotesk, Funnel Sans, Funnel Display
  - 300-900: Figtree
  - 300-700: Radio Canada, Space Grotesk
  - 400-700: Instrument Sans, Familjen Grotesk, Radio Canada Big
  - 400-900: Schibsted Grotesk, Golos Text
  - Source: [Fontsource API](https://api.fontsource.org/v1/fonts/inter)
- Variable axes (Fontsource variable API):
  - Inter: `opsz` 14-32, `wght` 100-900, `ital`
  - DM Sans: `opsz` 9-40, `wght` 100-1000
  - Mona Sans and Hubot Sans: `wdth` 75-125, `wght` 200-900
  - Instrument Sans: `wdth` 75-100, `wght` 400-700
  - Bricolage Grotesque: `opsz` 12-96, `wdth` 75-100, `wght` 200-800
  - Source: [Fontsource variable API, e.g. /v1/variable/inter](https://api.fontsource.org/v1/variable/inter)
- All candidates are variable fonts according to Fontsource. — [Fontsource API](https://api.fontsource.org/v1/fonts/geist)
- Measured `tnum` feature (GSUB):
  - Present in: Inter, Inter Tight, Geist, Instrument Sans, Manrope, Figtree, Onest, Schibsted, Funnel Sans and Display, Bricolage, Familjen, Plus Jakarta, Mona, Hubot, Radio Canada, Golos, Public Sans, Archivo, Space Grotesk, Satoshi.
  - Absent in: Albert Sans, DM Sans, Hanken Grotesk, Host Grotesk, General Sans, Switzer, Cabinet Grotesk.
  - I confirmed the absences against the full upstream files from google/fonts, so the subsetting did not cause them. — measured from [google/fonts repo](https://github.com/google/fonts/tree/main/ofl) and Fontshare zips
- Measured default digit widths (hmtx advance of 0-9):
  - Fixed-width by default (fine for a clock even without `tnum`): Hanken Grotesk (all 560), Host Grotesk (all 650), Switzer (all 576).
  - Proportional with no `tnum` (digits will jitter in a ticking clock): Albert Sans (e.g. "1"=306 vs "0"=629), DM Sans, General Sans, Cabinet Grotesk.
  - Proportional by default but with `tnum` (use `font-variant-numeric: tabular-nums`): Inter, Geist, Satoshi.
  - Source: measured from [google/fonts repo](https://github.com/google/fonts/tree/main/ofl) files
- Spanish: every candidate's Fontsource **Latin** subset (and every Fontshare file) contains á é í ó ú ñ Ñ ü Ü ¿ ¡. All Fontsource families also offer a `latin-ext` subset. — measured; [Fontsource API subsets](https://api.fontsource.org/v1/fonts/inter)
- Latin-subset woff2 sizes are listed in the master table (measured from `cdn.jsdelivr.net/fontsource/fonts/...`). Highlights:
  - Inter 300: 23.9 KB; 400: 23.7 KB
  - Inter variable: 48.4 KB (wght axis only), 72.9 KB (opsz+wght). The latin-ext opsz file is 133 KB.
  - Geist 300: 13.2 KB; 400: 13.0 KB; VF: 29.4 KB
  - Host Grotesk VF: 20.3 KB
  - Source: [Fontsource CDN, e.g. Inter opsz file](https://cdn.jsdelivr.net/fontsource/fonts/inter:vf@latest/latin-opsz-normal.woff2)
- Caveat on Fontsource / Google-served Inter: the Fontsource Latin files keep `tnum` but have **no `ss`/`cv` features**. The full upstream Inter.ttf has cv01-cv14 and ss01-ss08, and Geist upstream has ss01-ss11. — measured from [Fontsource CDN](https://cdn.jsdelivr.net/fontsource/fonts/inter@latest/latin-400-normal.woff2) vs [google/fonts Inter](https://github.com/google/fonts/tree/main/ofl/inter)
- Inter features include `tnum` ("Fixed-width numbers are useful for tabular data"), ss02 (disambiguation), ss03 (round quotes), cv01-cv13 (alternate digits and letterforms), and slashed zero. Inter is downloadable from the site and GitHub. — [rsms.me/inter](https://rsms.me/inter/); latest release v4.1 at [github.com/rsms/inter/releases](https://github.com/rsms/inter/releases/tag/v4.1)
- Other download sources:
  - Geist: GitHub releases or npm `geist`. — [vercel/geist-font](https://github.com/vercel/geist-font)
  - Fontshare fonts: zips containing `Fonts/WEB/fonts/*.woff2`. — measured from [Fontshare download API](https://api.fontshare.com/v2/fonts/download/switzer)

### Inferences
- **For ColdClock:** Inter via `@fontsource-variable/inter` (opsz file, ~73 KB Latin) gives one file covering 100-900 and text-to-display optical sizes. You could instead ship two static files (300 + 400, about 48 KB total). Either way it stays small enough for an offline app.
- **To use Inter's character variants** (e.g. `cv` alternate digits or a single-storey `a`), take `InterVariable.woff2` from the rsms/inter GitHub release instead of Fontsource. It is larger because it is not Latin-subsetted.

### Gaps
- I did not measure the size of the full (non-subsetted) `InterVariable.woff2` from the GitHub release.
- I did not check whether `tnum` widths in each font equal the default widths of the lining figures.

## Q3: Which most closely resembles Helvetica Now / Neue Montreal at large light weights with tight tracking?

### Takeaway
Inter is the most-cited free match for both Neue Montreal and Helvetica Now. Its Display optical size (opsz 32) is built for large headlines. Geist is the next-closest: it explicitly draws on Swiss typography, Univers and Suisse Int'l, and is cleaner and more "premium-tech" in tone. Inter Tight is a pre-tightened Inter for headlines. Space Grotesk and Bricolage are too quirky. DM Sans, Manrope, Figtree and Plus Jakarta lean geometric.

### Cited Findings
- fontalternatives.com ranks Inter the best free Neue Montreal match ("88%"). It says Inter "mirrors Neue Montreal's tall x-height, moderate apertures, and disciplined neo-grotesque skeleton tuned for digital interfaces". Other matches it lists: Space Grotesk, Geist, DM Sans, Source Sans 3. — [fontalternatives.com: Neue Montreal, neo-grotesque](https://fontalternatives.com/alternatives/neue-montreal/with/neo-grotesque/) (aggregator with its own scoring; treat the percentages as opinion)
- For Helvetica Now, the same site lists Inter and Roboto as the top free matches. — [fontalternatives.com: Helvetica Now, neo-grotesque](https://fontalternatives.com/alternatives/helvetica-now/with/neo-grotesque/)
- Neue Montreal "was inspired by neo-grotesques such as Helvetica but features tighter spacing which makes it excel in display settings." — [Typewolf: Neue Montreal](https://www.typewolf.com/neue-montreal)
- Inter's optical size axis runs from "text" to "display". The display designs have "clean lines, smooth curves and delicate details for excellent rhythm of large text". The text designs have a taller x-height and ink traps. — [rsms.me/inter](https://rsms.me/inter/)
- Geist says it was "influenced and inspired by" Inter, Univers, SF Pro, **Suisse International**, ABC Diatype and others. Geist Sans is "based on the principles of classic Swiss typography." — [vercel/geist-font](https://github.com/vercel/geist-font)
- Inter's (v3) dynamic-metrics tracking formula is `tracking = a + b × e^(c × z)`, with a = -0.0223, b = 0.185, c = -0.1745 and z = font size in px. At 32px and above, tracking converges to about **-0.022em**. — [Inter v3 dynamic metrics (archived)](https://d.rsms.me/inter-website/v3/dynmetrics/) (the v4 site no longer hosts this page: [404](https://rsms.me/inter/dynmetrics/))

### Inferences
- **Inter at `font-weight: 300` with `font-optical-sizing: auto`** (the browser uses opsz 32 at ≥32px), plus `letter-spacing` of about -0.02em to -0.04em, is the closest free approximation of Helvetica Now Display Light or Neue Montreal Light. The display opsz already tightens spacing, so start near -0.02em and go tighter by eye.
- **Geist Light** gives a more Suisse-like, slightly more geometric "Vercel" feel at a smaller file size. Choose it if the Inter look feels too common.
- **Switzer** (Fontshare) is a neutral Helvetica-style grotesk, but it can't go in a public repo, so it is moot.
- **Host Grotesk and Hanken Grotesk** are neutral grotesks with built-in fixed-width digits. They are reasonable fallbacks, but I found no sources comparing them to Helvetica Now.

### Gaps
- No authoritative side-by-side visual comparison (e.g. by a type designer) of Inter Display vs Geist vs Host Grotesk at light weights was found. The "closest" ranking rests on the aggregator above plus the designers' own stated inspirations.

## Q4: Legibility of light weights at large sizes, and regular weight at 16-18px body

### Takeaway
I found no independent legibility testing. The design-intent evidence favors Inter: it has a dedicated text optical size (taller x-height, ink traps) for 16-18px body text and a dedicated display optical size for big light headlines. That opsz split is what the paid "Display" families (Helvetica Now Display) provide.

### Cited Findings
- Inter's text optical size uses a taller x-height and contrast-enhancing details like ink traps. The display optical size is designed for "excellent rhythm of large text". Each glyph has dedicated masters at 100, 400 and 900. — [rsms.me/inter](https://rsms.me/inter/)
- Inter's tight-tracking guidance: tracking is positive at small sizes and about -0.022em at large sizes. — [Inter v3 dynamic metrics](https://d.rsms.me/inter-website/v3/dynmetrics/)
- Typewolf notes Neue Montreal's tighter spacing makes it "excel in display settings". This implies a single tightly spaced face is weaker for body text, which is the case an opsz font handles. — [Typewolf](https://www.typewolf.com/neue-montreal)

### Inferences
- **Light (300) at large sizes** (clock digits, hero headlines ≥48px) is safe in Inter, Geist and Host Grotesk. 200 or thinner on a light-on-dark "cold" UI risks hairline shimmer on low-DPI screens. Prefer 300 for the big numerals and test at actual size on a 1x display.
- **Body text at 16-18px:** use 400 (not 300). Inter's text opsz is purpose-built for this. Geist 400 is also a UI-tuned face.
- **Clock digits:** always set `font-variant-numeric: tabular-nums` (Inter, Geist). Otherwise the "1" (much narrower than other digits in Inter and Geist; measured) makes the time jump width every second.

### Gaps
- No empirical legibility studies or reader tests for these specific families were found. The legibility statements above are design-intent claims plus my inference.

## Top recommendation (for the report writer)

**Inter (v4, variable, with the opsz axis), as one family for everything.**
- **License:** OFL 1.1, so it's safe in the public repo.
- **Weights:** 100-900, with a real Light 300.
- **Optical sizes:** a Display cut for huge light headlines, a Text cut for 16-18px body text.
- **Clock digits:** `tnum` for steady digits.
- **Spanish:** full coverage in the Latin subset.
- **Size:** about 73 KB for the single Latin opsz+wght variable woff2 (`npm i @fontsource-variable/inter`, then copy `files/inter-latin-opsz-normal.woff2` into the repo). If you want Inter's `cv`/`ss` alternates, use `InterVariable.woff2` from the rsms/inter v4.1 GitHub release instead.

Suggested CSS starting point (inference, not sourced):

```css
@font-face{font-family:"Inter";src:url(fonts/inter-latin-opsz-normal.woff2) format("woff2");font-weight:100 900;font-style:normal;font-display:swap;}
body{font-family:"Inter",system-ui,sans-serif;font-weight:400;font-optical-sizing:auto;}
.display{font-weight:300;letter-spacing:-0.03em;line-height:0.95;}
.clock{font-variant-numeric:tabular-nums;font-weight:300;letter-spacing:-0.02em;}
```

- **Runner-up:** Geist. It is OFL, 100-900, has `tnum`, and its Latin variable file is only 29 KB. Its inspirations are Swiss and Suisse, so it has a more distinctive "premium-tech" tone. It has no optical sizes.
- **Third:** Host Grotesk. It is OFL, 300-800, has fixed-width digits by default, and its variable file is 20 KB.
- **Disqualified:** Satoshi, General Sans, Switzer and Cabinet Grotesk (Fontshare FFL 2.0 forbids repository and public-server redistribution and subsetting) and the Neue Montreal trial (personal use only).
- **Dropped for having no Light weight:** Instrument Sans, Schibsted Grotesk, Familjen Grotesk, Golos Text and Radio Canada Big.
