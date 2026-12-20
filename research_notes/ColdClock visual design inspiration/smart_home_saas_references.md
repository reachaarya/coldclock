# Smart-home, health-tracking and premium SaaS references for ColdClock

Scope: live sites and apps showing big numbers, status tiles and dashboards in a refined, warm, minimal style, as inspiration for ColdClock (landing page plus dashboard with "5 h 17 min until your home drops below 64°F", calm/watch/warning/act-now status, temperature chart, checklist, setup form).

Method note: WebFetch returns page text, not rendered visuals. Visual specs below therefore come from (a) live page copy and image alt text fetched in December 2026, and (b) third-party DESIGN.md / style-reference extractions of the live sites (shadcn.io design pages, Refero Styles). Those extractions are not official brand documentation, and some contain internal inconsistencies, which are flagged where they occur. All contrast ratios were computed by me with the WCAG 2.x relative-luminance formula from the hex values cited.

## Q1. Which live sites and apps have this look? (shortlist of 8 with URLs)

### Takeaway
The closest live matches to the user's taste are **Oura** (warm cream canvas, light-weight huge headlines, italic serif accent, pill buttons, 24px cards), **Eight Sleep** (weight-300 display type, warm cream cards, black/white pills, temperature tiles like "68°"), and **Base Power** (the only one found whose app actually shows an outage "backup time remaining" estimate, "~4.2 hours"). Linear is the best reference for a disciplined dark mode. SPAN, tado°, Lunar Energy and Teenage Engineering are useful for specific parts: SPAN for outage copy and features, tado° for heating copy, Lunar for the backup-duration feature, Teenage Engineering for how few type weights you need. Of the candidate list, I verified 8. The rest I did not check (see Gaps).

### Cited Findings

**1. Oura: https://ouraring.com/** (best overall match for the "warm, light-weight, premium" taste)
- The live homepage hero reads "Health is a gift". Its headline stat is a large "86%" in a heading ("86% of Oura Members see their health improve") with a superscript footnote (1) citing a 2026 survey of 3,501 members. Eyebrows include "New Features", "IN THE NEWS" and "FEATURED ARTICLE". The primary CTA is "Shop", with secondary "Why Oura" and "How It Works". — [Oura homepage](https://ouraring.com/)
- Extracted tokens: sans is AkkuratLL. Editorial New serif italic is used "only on italic emphasis spans inside headings". Display sizes are 96px (weight 500, -2.4px tracking) and 80px (weight 300, -2px), with display-md at 48px and weight 200. Pull-quote is 30px at weight 100. — [shadcn.io Oura design system](https://www.shadcn.io/design/oura) (the source itself is inconsistent: its highlights say weight 300 at 80–96px, but the token table lists 96px at weight 500)
- Palette: canvas-cream #fefaef, sandstone #f7f1e8, sandstone-deep #efe6db. Ink is #1c1b1a, ink-warm #4a4741, ink-soft #838280 and ink-quiet #a8a5a0. Accents are mustard #af751b, amber #ffb648 and amber-soft #ffefd8, with indigo #4a4af4 as a second accent. Hairline borders are #ececec and warm #eadccf. — [shadcn.io Oura](https://www.shadcn.io/design/oura)
- Cards use 24px radius (hero, membership, product) and 12px (press cards, inputs). Buttons and tags are pills. The primary button is #1e2427 fill with #f7f1e8 text, 16px/700, 48px tall. The secondary is #f7f1e8 fill with a 1px #ececec border. — [shadcn.io Oura](https://www.shadcn.io/design/oura)
- Elevation: there is a single shadow token (`0 4px 4px #00000026`) used only on one image overlay. "Elevation elsewhere uses 1px hairline borders and surface color steps … not shadows." — [shadcn.io Oura](https://www.shadcn.io/design/oura)
- The Oura app redesign (agency: Instrument) introduced "a unified semantic color system" with "dynamic color cues to show how habits and environments support or strain health". Data viz has three levels: at-a-glance indicators (rings, bars, color cues), focused metrics, and precise exploratory views (long-term trends). — [Instrument case study](https://instrument.com/work/oura-app); redesign coverage: [9to5Google](https://9to5google.com/2025/10/20/oura-app-redesign/)

**2. Eight Sleep: https://www.eightsleep.com/** (best match for "temperature as hero number" and refined type)
- Live page copy and alt text show temperature values set as bare numbers with a degree sign: "64°", "76°", "68°F" (labelled "Current"), "66°F" ("Updated"), "Sleep temperature 68°". The status sentence reads "Cooling to 68°F to keep you comfortable". The app screenshots include a sleep fitness score of "96" labelled "in range". Duration format is "1h 20m deep sleep". The page also uses side labels ("Left side / Right side") and a "Hot / Neutral / Cold" scale. — [Eight Sleep homepage](https://www.eightsleep.com/)
- Extracted tokens: the font is NeueMontreal (fallbacks Inter, Söhne, General Sans). Display is weight 300 at 115px with a 0.94 line-height and -0.020em tracking. Tracking loosens to -0.009em at 56px and to "0.125em+" for uppercase labels. OpenType `"tnum" on` (tabular numerals) is enabled. — [Refero Styles: Eight Sleep](https://styles.refero.design/style/e4e8fe86-47ed-4ddd-a6c6-2c28eae9aabe)
- Colors: Obsidian #000000, Warm Cream #f9f8f7 (default card surface) and Mist Gray #f1f2f4. Muted text is Ash #a0a0a0, Stone #8e8d92 and Graphite #696765. There is one accent, Pulse Blue #4158ee, used for "links, focus rings, selected states only". — [Refero Styles: Eight Sleep](https://styles.refero.design/style/e4e8fe86-47ed-4ddd-a6c6-2c28eae9aabe)
- Radii: buttons 9999px, containers 20px, cards 12px, inputs 8px. Buttons are a dark pill (#000, 14px 28px padding, hover #363636) and a light pill on dark. Feature cards are #f9f8f7 with a 1px #ececec border and no shadow by default. Inputs have a bottom-only 1px border, with a 2px #4158ee focus outline at 2px offset. — [Refero Styles: Eight Sleep](https://styles.refero.design/style/e4e8fe86-47ed-4ddd-a6c6-2c28eae9aabe)
- Refero's own "premium" analysis lists: weight-300 display headlines ("whispered authority") rather than bold tech type, tight tracking that loosens at small sizes, a near-monochrome palette whose single blue is "functional punctuation", warm cream instead of pure white, hairlines plus one soft shadow, and alternating full-bleed black and light sections. — [Refero Styles: Eight Sleep](https://styles.refero.design/style/e4e8fe86-47ed-4ddd-a6c6-2c28eae9aabe)

**3. Base Power: https://www.basepowercompany.com/** (closest functional analogue: outage backup countdown)
- Hero: "Save money. Stay powered." The offer is whole-home battery backup that "starts automatically". Prices are shown as "$695" one-time and "$19/mo", and the page claims "40,000+ homeowners" and "Days of backup". The only explicit CTA is "See pricing for your home". — [Base Power homepage](https://www.basepowercompany.com/)
- The app shows estimated backup duration as an hour estimate with a tilde, e.g. "~4.2 hours". The tilde marks the value as approximate, "not an error". The estimate is "based on your real-time energy usage", so it rises when usage drops. Solar is excluded because future production can't be predicted. To extend it, users switch off non-essential loads. — [Base help center: estimated backup duration](https://help.basepowercompany.com/en/articles/10196033)

**4. SPAN: https://www.span.io/panel** (outage-feature language and "status at a glance" copy)
- Hero: "The world's smartest electrical panel". Outage features include "SPAN extends your battery life by 40% during an outage", "instantly check how much battery life remains" and "Change what rooms and appliances receive power during outages". Eyebrows run in a mix of all-caps and lowercase ("adding a backup battery", "Owner's story"). Tabs are Savings / Adaptability / Control / Insights. — [SPAN Panel page](https://www.span.io/panel)
- The page text did not expose fonts or colors. — [SPAN Panel page](https://www.span.io/panel)

**5. tado°: https://www.tado.com/** (heating-domain copy tone)
- Hero: "Heating that gets it right". Conversational section heads include "Left home in a hurry?" and "Got cold during your autumn hike?". A savings stat card reads "Users save 22% in energy on average¹" next to a bar chart, with a footnote qualifier. The CTA is "Discover Smart Thermostats". — [tado° homepage](https://www.tado.com/)

**6. Lunar Energy app (iOS): https://apps.apple.com/us/app/-/id6615061613**
- The App Store app is a real-time monitor for production, consumption and storage, giving "backup duration estimates during outages" from current usage. I did not verify its screen layout. — [Lunar Energy on the App Store](https://apps.apple.com/us/app/-/id6615061613); context: [Canary Media](https://www.canarymedia.com/articles/electrification/lunar-energy-bets-on-a-seamless-ecosystem-for-home-electrification)

**7. Linear: https://linear.app/** (reference for a restrained dark mode, like the user's "night-sky" reference)
- Extracted tokens: canvas #010102 ("near-black with a blue tint, not #000000"), surface ladder #0f1011 → #191a1b, ink #f7f8f8, ink-subtle #8a8f98, hairlines #23252a / #34343a, one accent #5e6ad2. Display is 80px/600 at -3.0px tracking. The eyebrow is 13px/500 at +0.4px. Cards are 12px radius, and pills are 9999px. — [shadcn.io Linear design system](https://www.shadcn.io/design/linear)
- "No atmospheric gradient, no spotlight card." Hierarchy comes from "surface lift and hairline borders rather than drop shadows." — [shadcn.io Linear](https://www.shadcn.io/design/linear)

**8. Teenage Engineering: https://teenage.engineering/** (partial reference: type-weight restraint only)
- Extracted tokens: proprietary "te-40" / "te-20" faces. Weights "never exceed 300". Body is weight 100 at 19px. Radius is 0px everywhere, there are no shadows, and borders are hairlines. Accent colors (blue #0071bb, yellow #fab413, orange #f05a24) appear on products, not in the marketing chrome. — [shadcn.io Teenage Engineering raw](https://www.shadcn.io/design/teenage-engineering/raw)

**Also noted (not deeply verified):**
- Whoop: described by a third-party DESIGN.md as a jet-black canvas with a lime accent (#a0d10b). — [webdesignhot Whoop](https://www.webdesignhot.com/design.md/whoop/)
- Withings: a third-party article describes a predominantly white identity with a teal accent. — [madegooddesigns](https://madegooddesigns.com/withings-brand-guidelines/)
- Homey Dashboards (launched Dec 2024): a column-based widget layout with "over 25 built-in widgets". T3 calls it "extremely colourful", which is the opposite of the user's taste. — [Homey](https://homey.app/en-ca/news/introducing-homey-dashboards/); [T3](https://www.t3.com/home-living/smart-home/homey-debuts-new-dashboards-feature-but-not-all-homey-users-can-try-it)

### Inferences
- **Oura (light) plus Eight Sleep (dark hero, cream cards) together cover reference screenshots 1 and 3** (IDC/Planix-style warm off-white with orange; Domus-style greige tiles). Oura's mustard/amber accent family (#af751b, #ffb648, #ffefd8) is the nearest live analogue to the user's peach/orange glow palette. Oura itself does not appear to use large blurred gradient glows (I found no evidence of them in the token extraction), so ColdClock would be adding glows on top of an Oura-like base.
- **Base Power's "~4.2 hours" pattern is directly borrowable** for "5 h 17 min until your home drops below 64°F". It shows the countdown as an estimate, says what it's based on, and says how to extend it (close doors, consolidate into one room, etc.).
- For screenshot 2 (night-sky hero, glass), Linear's dark tokens give the disciplined base, but Linear explicitly avoids glow and glass. Use translucency only in the hero over a photo, not on dashboard data cards.
- Teenage Engineering's square corners don't fit the user's rounded-tile taste. Its lesson is the weight restraint (≤300 for display) and hairlines.

### Gaps
- Not verified this session (no fetch done): Whoop, Ultrahuman, Levels, Apple Home/Health marketing, Nothing, Arc, Raycast, Rabbit, Humane, Rivian, Polestar, Tesla app, Ecobee, Nest, Aqara, SmartThings, Brilliant, Rewiring America, Mill, and the Dribbble/Behance studio concepts (Halo Lab, Ronas IT, Clay, Ramotion, Fireart). I could not confirm whether those concepts link to shipped products.
- Rivian Mobile App 3.0 is a "full visual refresh" with quicker access to energy and climate sections ([Rivian stories](https://rivian.com/stories/app-software-3-0)), but I found no official material on its visual tokens or on any home-backup display.
- SPAN's and tado°'s visual tokens (fonts, hex, radii) were not exposed by the fetched page text, so I can't make visual claims about them.
- None of the sources describe the actual pixel layout of the Base Power or Lunar app screens. Only the text format "~4.2 hours" is confirmed.

## Q2. How do they show large numbers and status, tiles/cards, buttons and color?

### Takeaway
The consistent pattern is light-to-regular weight numerals at very large size with negative tracking and tabular figures. Units and degree signs are small and quiet, labels are tiny and either uppercase-tracked or sentence case. Cards are pale tonal steps (cream on sandstone) with 1px hairlines instead of shadows, at 12–24px radius. Buttons are black or ink pills with a light secondary pill. Color is near-monochrome warm neutrals plus one functional accent.

### Cited Findings
- **Big numbers:** Eight Sleep sets display type at weight 300 with -0.020em tracking at 115px and enables `tnum` so digits align. Its temperature values appear as "68°", with the "F" dropped in big displays ("64°", "76°") and kept in sentence copy ("Cooling to 68°F"). — [Refero Eight Sleep](https://styles.refero.design/style/e4e8fe86-47ed-4ddd-a6c6-2c28eae9aabe); [Eight Sleep](https://www.eightsleep.com/)
- **Durations:** Eight Sleep uses "1h 20m"/"1h 38m". Base Power uses decimal hours with a tilde, "~4.2 hours". — [Eight Sleep](https://www.eightsleep.com/); [Base help](https://help.basepowercompany.com/en/articles/10196033)
- **Superscripts:** Oura puts a superscript footnote on its big "86%" stat, and tado° does the same on "22%¹". Both point to a sourced qualifier. — [Oura](https://ouraring.com/); [tado°](https://www.tado.com/)
- **Status labels next to numbers:** Eight Sleep pairs a score with "in range" and temperature values with "Current" / "Updated". — [Eight Sleep](https://www.eightsleep.com/)
- **Status color:** Oura's app uses "dynamic color cues" from a "unified semantic color system" for supportive and straining states, plus a three-tier data-viz hierarchy (glance, focused, exploratory). — [Instrument](https://instrument.com/work/oura-app)
- **Cards:** Oura uses 24px radius for hero and product cards and 12px for small cards and inputs, with no shadows (hairline #ececec / #eadccf plus surface steps). Eight Sleep uses 20px for containers and 12px for cards, with a 1px #ececec border and no default shadow, and the single elevated shadow is `rgba(0,0,0,0.08) 0 8px 32px`. Linear uses 12px cards and a surface ladder. — [shadcn Oura](https://www.shadcn.io/design/oura); [Refero Eight Sleep](https://styles.refero.design/style/e4e8fe86-47ed-4ddd-a6c6-2c28eae9aabe); [shadcn Linear](https://www.shadcn.io/design/linear)
- **Buttons:** Oura's primary is an ink pill (#1e2427 / #f7f1e8 text, 48px tall) and its secondary a cream pill with a hairline border. Eight Sleep has black and white pills at 14px 28px padding. Teenage Engineering is the outlier, with square black buttons. — [shadcn Oura](https://www.shadcn.io/design/oura); [Refero Eight Sleep](https://styles.refero.design/style/e4e8fe86-47ed-4ddd-a6c6-2c28eae9aabe); [shadcn TE](https://www.shadcn.io/design/teenage-engineering/raw)
- **Eyebrows:** Oura's eyebrow token is 18px/700 and Linear's is 13px/500 at +0.4px. Eight Sleep's uppercase labels track at 0.125em or more. — [shadcn Oura](https://www.shadcn.io/design/oura); [shadcn Linear](https://www.shadcn.io/design/linear); [Refero Eight Sleep](https://styles.refero.design/style/e4e8fe86-47ed-4ddd-a6c6-2c28eae9aabe)
- **Single accent:** Eight Sleep's blue #4158ee is only for links, focus and selected states. Linear's #5e6ad2 is the only brand color. Oura has a mustard/amber family plus indigo. — sources as above

### Inferences
What ColdClock should borrow, concretely:
- **Countdown hero** ("5 h 17 min"): one neo-grotesk (e.g. Inter Display, General Sans or Neue Montreal-like) at weight 300, 96–120px, tracking about -0.02em, `font-variant-numeric: tabular-nums` so the digits don't jitter as they tick. Set the units "h" and "min" at roughly 35–45% of numeral size, weight 400, in a muted ink, baseline-aligned (Eight Sleep / Domus treatment). Put the qualifier sentence below in regular body size: "until your home drops below 64°F", using a sentence-copy "°F" like Eight Sleep's.
- **Estimate honesty:** borrow Base's tilde or an "about" prefix plus a one-line "based on…" explainer and "how to extend" tips. These map directly onto ColdClock's checklist.
- **Superscript footnote** on the countdown (Oura/tado° pattern) linking to the assumptions (insulation, outdoor temperature forecast). It reads as credible, not decorative.
- **Status tiles** (calm/watch/warning/act-now): use Eight Sleep's number + small status word pattern ("96 · in range"). Show the level as a word in a pill with a small colored dot (matching the user's orange-dot eyebrow), and vary color only within a warm scale: calm in neutral or sage, watch in amber, warning in deep orange, act-now in red-orange on dark. The word must always be present so status never relies on color alone.
- **Cards:** cream (#fefaef-like) on sandstone (#f7f1e8-like) with 1px warm hairlines (#eadccf-like), 24px radius for large tiles and 12px for small ones. No default drop shadows.
- **Buttons:** an ink pill primary (Oura) for the dashboard. The landing page can use the orange pill from reference 1 as its only orange-filled element. Add an outlined circle icon button for secondary actions (Domus).
- **Chart:** follow Oura's three tiers. The dashboard tile shows the glance (current indoor temperature + mini sparkline), and the full chart shows the indoor-temperature decay curve with a 64°F threshold line and the crossing point labelled with the countdown time.

### Gaps
- None of the sources give exact font sizes for in-app numbers (Oura and Eight Sleep apps). The figures above are marketing-site tokens.
- I found no evidence of how any of these products color-code multi-level alerts (4-level scales). The calm/watch/warning/act-now color mapping above is my recommendation, not a sourced pattern.

## Q3. What makes them feel premium rather than generic, and what are the accessibility pitfalls?

### Takeaway
Premium comes from restraint: few weights (light display, regular body), tight display tracking, tabular figures, warm off-white instead of #fff, hairlines instead of shadows, one accent used functionally, and calm specific copy with sourced footnotes. The same choices create the main accessibility risks: the muted greige "quiet" text tokens in these systems fail WCAG contrast, and thin weights at small sizes or over glass become illegible.

### Cited Findings
- Refero attributes Eight Sleep's premium feel to weight-300 display type over "the typical bold tech style", tracking that loosens as size drops, warm cream instead of pure white, hairlines plus one soft shadow, and a single accent used as "functional punctuation". — [Refero Eight Sleep](https://styles.refero.design/style/e4e8fe86-47ed-4ddd-a6c6-2c28eae9aabe)
- Linear: "no atmospheric gradient, no spotlight card", with hierarchy from surface lift and hairlines. — [shadcn Linear](https://www.shadcn.io/design/linear)
- Oura: elevation via "1px hairline borders and surface color steps … not shadows", and serif italic used only for emphasis inside headings. — [shadcn Oura](https://www.shadcn.io/design/oura)
- Teenage Engineering: weights "never exceed 300", no shadows, hairlines only. — [shadcn TE](https://www.shadcn.io/design/teenage-engineering/raw)
- Copy tone: specific, sourced numbers with footnotes (Oura "86%" with n=3,501; tado° "22%¹" with a dated data qualifier) and plain conversational heads ("Left home in a hurry?"). — [Oura](https://ouraring.com/); [tado°](https://www.tado.com/)

**Contrast checks (my calculations, WCAG 2.x formula, using hex values from the sources above):**
- Oura ink-quiet #a8a5a0 on sandstone #f7f1e8 = **2.19:1** (fails even the 3:1 large-text minimum). Ink-soft #838280 on #f7f1e8 = **3.42:1** (fails 4.5:1 body text, passes large text only). Ink-warm #4a4741 on #f7f1e8 = **8.24:1** (passes).
- Oura mustard #af751b on #f7f1e8 = **3.47:1**, and amber #ffb648 on #f7f1e8 = **1.55:1**. Amber or orange works as fill or decoration, never as text on cream.
- Eight Sleep Ash #a0a0a0 on Warm Cream #f9f8f7 = **2.47:1** (fail), Stone #8e8d92 = **3.11:1** (large only), Graphite #696765 = **5.31:1** (pass).
- Linear ink-tertiary #62666d on #010102 = **3.62:1** (fails body text). Ink-subtle #8a8f98 = **6.42:1** (pass).
- Orange #f05a24 on white = **3.39:1** (fails for white text on an orange pill at normal size). The same orange against near-black #1c1b1a = **5.07:1**.

### Inferences
- **Avoid the "vibecoded" tells** these sites avoid: multiple gradients on every card, purple-blue gradients, heavy drop shadows, bold 700 headlines everywhere, emoji icons, generic "Get started" CTAs, and centered everything. Use one glow (the landing-hero peach/orange) and keep dashboard cards flat.
- **Safety app caveat:** ColdClock is a safety tool used during an emergency, possibly on a dim phone with low battery, by older users. So:
  - Never use weight below 300 for the countdown. Body text should be 400 and at least 16px, and labels at least 12px at 500 weight or more if uppercase.
  - Secondary text should be at least 4.5:1 (e.g. an Oura-ink-warm-like #4a4741 on cream, not a #838280-class grey).
  - Orange CTA pills need dark text or a darker orange (about #c2410c-class, which I did not compute) for white text. The amber accent is for dots and glows, not text.
  - Glass panels in the dark hero need a solid fallback, plus at least about 60–70% opaque dark fill behind text. Respect `prefers-reduced-transparency` and `prefers-reduced-motion` (no ticking-second animation for reduced motion).
  - Status must be communicated by word + icon + color, never color alone. The "act now" state should increase contrast (e.g. dark card with light text), not just change hue.
  - Use `tabular-nums` and an `aria-live="polite"` region updated per minute, not per second, so screen readers aren't spammed.
- Base Power's tilde convention may be unclear to some users. "About 5 h 17 min" is the more accessible version of the same idea.

### Gaps
- No source here assessed these brands' actual WCAG conformance. The ratios above are computed from third-party token extractions, which may not match exactly what renders on the live site or in the apps.
- I found no first-party statement from Oura or Eight Sleep on their typeface choices. AkkuratLL, Editorial New and NeueMontreal come from third-party extractions only.
