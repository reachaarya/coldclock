# ColdClock: Accessible Spec for a "Light, Warm, Airy" Premium-Minimal Style (Emergency-Safety App)

Method note: every contrast number below was computed in this session with a Python script implementing (a) the WCAG 2.x relative-luminance and contrast-ratio formula (sRGB linearization `c<=0.04045 ? c/12.92 : ((c+0.055)/1.055)^2.4`, `L = 0.2126R + 0.7152G + 0.0722B`, ratio `(L1+0.05)/(L2+0.05)`) and (b) the APCA-W3 0.0.98G-4g formula (exponents 0.56/0.57 normal polarity, 0.65/0.62 reverse polarity, scale 1.14, offset 0.027, black soft-clamp 0.022^1.414). APCA Lc is shown as an absolute value; negative values in the raw output mean light text on dark. Values are not rounded. WCAG says "4.499:1 would not meet the 4.5:1 threshold" ([W3C Understanding 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)). Script: `contrast.py` in the session scratchpad. Re-check any final hex values with WebAIM or apcacontrast.com before shipping.

Worked example of the math (ink `#1C1917` on stone `#F2F0ED`): L(#F2F0ED) = 0.8731 and L(#1C1917) = 0.0100, so ratio = (0.8731+0.05)/(0.0100+0.05) = 0.9231/0.0600 = **15.38:1**.

---

## 1. Contrast rules for thin/light weights and how light the countdown numeral can be

### Takeaway
WCAG 2.2 only sets ratios (4.5:1 normal, 3:1 large text, large = 18pt/24px regular or 14pt/~18.5-18.66px bold). It warns that thin fonts render fainter but sets no weight rule. APCA (the WCAG 3 candidate method) and Apple's HIG are stricter about light weights. Spec: weight 300 only at 36px and up, weight 400 or heavier for everything that has to be read, and the countdown numeral in near-black ink (Lc 95, 15:1) at weight 300-400. Never use weight 200 or lighter.

### Cited Findings
- WCAG large text: "18 point text or 14 point bold text is judged to be large enough to require a lower contrast ratio"; "14pt and 18pt are equivalent to approximately 18.5px and 24px." (18.66px is the exact 14pt×1.333 conversion; the Understanding doc says "approximately 18.5px".) — [W3C Understanding SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)
- Thin fonts: "particularly thin or unusual fonts may be rendered by user agents with a much fainter color", and "Fonts with extraordinarily thin strokes ... are harder to read, especially at lower contrast levels". Authors are encouraged but not required to pick fonts with thicker strokes. — [W3C Understanding SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)
- Anti-aliasing: text can have "a contrast ratio that nominally passes the success criterion, but has a much lower contrast in practice." — [W3C Understanding SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)
- Ageing: the 4.5:1 ratio accounts for "the loss of contrast sensitivity that typically accompanies aging"; "visual acuity of 20/40 is associated with a contrast sensitivity loss of roughly 1.5". — [W3C Understanding SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)
- Thresholds are not rounded: "4.499:1 would not meet the 4.5:1 threshold". — [W3C Understanding SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)
- APCA levels by size and weight ([APCA in a Nutshell](https://git.apcacontrast.com/documentation/APCA_in_a_Nutshell.html)):
  - **Lc 90**: preferred for body text. Minimums are 18px/300 or 14px/400. It is "a recommended minimum for extremely thin fonts with a minimum of 24px at weight 200", and it is "a suggested maximum for very large and bold fonts (greater than 36px bold)".
  - **Lc 75**: body-text minimum at 24px/300, 18px/400, 16px/500 or 14px/700. "Lc 75 should be considered a minimum for ... any larger text where readability is important."
  - **Lc 60**: minimum for content text that is not body text. Sizes must be "no smaller than 48px/200, 36px/300, 24px normal weight (400), 21px/500, 18px/600, 16px/700".
  - **Lc 45**: minimum "for larger, heavier text (36px normal weight or 24px bold) such as headlines".
  - **Lc 30**: absolute minimum for "spot readable" text such as placeholders and disabled labels.
  - **Lc 15**: absolute minimum for non-text elements. Treat anything below it as invisible.
  - The sizes assume a 0.52 x-height and Helvetica/Arial-like reference fonts.
- Apple HIG: "In general, avoid light font weights. For example, if you're using system-provided fonts, prefer Regular, Medium, Semibold, or Bold font weights" (i.e. avoid Ultralight/Thin/Light); with custom fonts, follow the HIG minimum sizes per weight. — [Apple HIG Typography (md)](https://developer.apple.com/design/human-interface-guidelines/typography.md) (quote from search snippet; the full page did not render in fetch)

### Inferences
- **Weight-by-size rules for ColdClock**, built from the APCA table above plus a safety margin for older and stressed users:

  | Use | Size (CSS px) | Min weight | Color / target |
  |---|---|---|---|
  | Countdown numeral ("5 h 17 min") | 72-112px (`clamp(4.5rem, 18vw, 7rem)`) | 300 (400 at act-now) | Ink #1C1917 → 15.38:1 / Lc 95.5 on #F2F0ED |
  | Display headline | 40-64px | 300 | Ink, ≥ Lc 75 |
  | Section heading (h2) | 28-32px | 400 | Ink |
  | Tile values ("61°F") | 36-48px | 300 permitted (APCA: 36px/300 needs ≥ Lc 60, so use ink) | Ink |
  | Body / checklist items | 18px (min 17px) | 400 | Ink or stone-700 #44403C (9.03:1) |
  | Secondary / meta text | ≥16px | 400-500 | Greige #6B645B (5.13:1) or darker |
  | Eyebrow labels (uppercase) | 13-14px, +0.08em tracking | 500-600 | Greige #5E5850 (6.18:1); never orange text below #C2410C |
  | Units ("h", "min", "°F") next to numerals | ~40-50% of numeral size | 400 | Greige #57534E (6.71:1) |

- **How light can the countdown be?** At 80-100px, weight 300 clears every published minimum by a wide margin (APCA's Lc 60 floor is 36px/300, and Lc 90 allows 24px/200), so long as it uses near-black ink on stone (Lc 95.5). Light tracking does not rescue a light-grey or orange numeral. Orange #C2410C as numeral text is only Lc 65.7 (4.55:1) on stone, and on the peach glow it falls below 4.5:1. So: **numeral in ink, urgency carried by the status chip, the label and the icon, not by turning the digits light orange.** For act-now, switch the numeral to weight 400-500. That increases salience and survives "Bold Text"-style low-vision needs better. Thin strokes also break down faster on low-DPI, dimmed low-battery screens (WCAG's anti-aliasing note). This is an inference; I found no study measuring it.
- Do not set the numeral at weight 200 or lighter. WCAG's "much fainter color" warning and Apple's "avoid light font weights" both point the same way, and the countdown is safety-critical content.
- Variable fonts (e.g. Inter, Geist, "Inter Tight", system-ui) let you pick 350 as a middle step between the "airy" look and legibility.

### Gaps
- No published study gives a minimum weight for ~90px numerals specifically for low-vision older adults. The guidance above extrapolates from APCA's table, which stops at 96px in its full lookup table (not fetched here).
- Apple's per-weight minimum-size specification table was not retrieved.
- Material 3 type-scale tokens (Display Large etc.) could not be fetched (the page rendered empty). Commonly cited values (Display Large 57/64px, tracking -0.25px, weight 400) are unverified here.

---

## 2. Accessible warm-neutral palette (computed)

### Takeaway
On #F2F0ED, any muted greige darker than about #716A62 passes 4.5:1. Tailwind stone-500 #78716C fails on stone at 4.22:1 but passes on white cards at 4.80:1. Orange #C2410C (Tailwind orange-700) carries white text at 5.18:1. Brighter oranges (#EA580C, #F97316) fail with white text but pass with ink text. Each status color needs a "solid" value for fills and icons and a darker "text" value, because green #15803D and amber #B45309 as text on stone are 4.41:1 and fail.

### Cited Findings (all ratios computed this session; method per WCAG formula in [W3C Understanding 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html); APCA per [APCA in a Nutshell](https://git.apcacontrast.com/documentation/APCA_in_a_Nutshell.html) / APCA-W3 0.0.98G-4g constants)

**Backgrounds (relative luminance):** page stone #F2F0ED = 0.8731, card #FFFFFF = 1.000, alt surface #FAF8F5 = 0.9405, sunken/pressed #E7E3DE = 0.7720, night sky #0B1020 = 0.0055.

**Neutral text:**

| Text | on #F2F0ED (page) | on #FFFFFF (card) | on #E7E3DE (sunken) | Verdict |
|---|---|---|---|---|
| #1C1917 ink (stone-900) | 15.38:1, Lc 95.5 | 17.49:1, Lc 104.3 | 13.69:1, Lc 88.1 | Primary text, numerals |
| #292524 (stone-800) | 13.34:1, Lc 93.3 | 15.17:1 | 11.88:1 | Alt ink |
| #44403C (stone-700) | 9.03:1, Lc 85.1 | 10.27:1 | 8.04:1 | Body text |
| #57534E (stone-600) | 6.71:1, Lc 77.7 | 7.63:1 | 5.97:1 | Secondary text, units |
| #5E5850 (custom greige) | 6.18:1, Lc 75.6 | 7.03:1 | 5.50:1 | Eyebrows (meets APCA body Lc 75) |
| #6B645B (custom greige) | 5.13:1, Lc 70.4 | 5.83:1 | 4.57:1 | Muted text (safest "light" grey) |
| #716A62 (custom greige) | 4.69:1, Lc 67.8 | 5.33:1 | **4.17:1 FAIL** | Muted text, page and cards only |
| #78716C (stone-500) | **4.22:1 FAIL** | 4.80:1 | 3.76:1 FAIL | Only on white cards, or as ≥24px text / borders |
| #8A837B | 3.29:1 (large text / UI only) | 3.74:1 | 2.93:1 | Borders of outlined buttons (≥3:1) |
| #A8A29E (stone-400) | 2.22:1 FAIL | 2.52:1 | 1.97:1 | Decorative only, never text or meaningful borders |

**Orange accent:**

| Orange | White text on it | Ink #1C1917 on it | As text on #F2F0ED |
|---|---|---|---|
| #FB923C (orange-400) | 2.26:1 FAIL | 7.73:1 pass | 1.99:1 FAIL |
| #F97316 (orange-500) | 2.80:1 FAIL | 6.24:1 pass | 2.46:1 FAIL |
| #EA580C (orange-600) | 3.56:1 (large text only) | 4.91:1 pass | 3.13:1 (UI/large only) |
| #DC4A0A | 4.18:1 FAIL normal text | 4.19:1 FAIL normal text | 3.67:1 |
| **#C2410C (orange-700)** | **5.18:1 pass**, Lc 79.9 | 3.38:1 FAIL | **4.55:1 pass (barely)**, Lc 65.7 |
| #B23A0B | 5.99:1 pass | 2.92:1 FAIL | 5.27:1 pass |
| #9A3412 (orange-800) | 7.31:1 pass | 2.39:1 | 6.42:1 pass |

Mid-oranges around #DC4A0A are a dead zone where neither white nor black text reaches 4.5:1. Pick one side.

**Status palette (solid fill / text-safe dark / tint):**

| Level | Solid fill (white text) | Solid as icon or text on stone | Text-safe dark on stone | Dark text on its tint |
|---|---|---|---|---|
| Calm (green) | #15803D: 5.02:1 | 4.41:1 (FAIL for text, OK for icons ≥3:1) | #166534: 6.27:1 | #166534 on #DCFCE7: 6.49:1 |
| Watch (amber) | #B45309: 5.02:1 | 4.41:1 (FAIL for text) | #92400E: 6.23:1 | #92400E on #FEF3C7: 6.37:1 |
| Warning (orange) | #C2410C: 5.18:1 | 4.55:1 | #9A3412: 6.42:1 | #9A3412 on #FFEDD5: 6.38:1 |
| Act now (red) | #B91C1C: 6.47:1 | 5.69:1 | #991B1B: 7.31:1 | #991B1B on #FEE2E2: 6.80:1 |

- Tints vs page: #DCFCE7, #FEF3C7, #FFEDD5 and #FEE2E2 against #F2F0ED are 1.01-1.07:1. A tinted card is **invisible as a boundary**, so status cards need a ≥3:1 border, a side bar, or a solid chip. White card vs stone page is 1.14:1, which is fine for decoration but carries no meaning.
- Ink on light amber also works if a yellow chip is wanted: #1C1917 on #FBBF24 = 10.48:1; on #FDBA74 = 10.37:1.
- WCAG 1.4.1 Use of Color: color must not be "the only visual means of conveying information". USWDS likewise says alerts must be understandable without relying only on color or icon shape, and should lead with the alert type word. — [W3C SC 1.4.1](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html) (standard text, not re-fetched); [USWDS Alert](https://designsystem.digital.gov/components/alert/)

### Inferences
- **Token proposal:**
  ```css
  :root{
    --bg:#F2F0ED; --surface:#FFFFFF; --surface-2:#FAF8F5; --sunken:#E7E3DE;
    --ink:#1C1917; --text:#44403C; --text-2:#57534E; --muted:#6B645B; /* never lighter than #716A62 for text */
    --border-strong:#8A837B; /* 3.29:1, meets 1.4.11 for outlined buttons */ --hairline:#D6D3D1; /* 1.31:1, decorative only */
    --accent:#C2410C; --accent-ink:#FFFFFF; --accent-hover:#9A3412; --accent-text:#9A3412; /* orange as text: use 800 */
    --accent-bright:#F97316; /* glow / dot / ink-text buttons only */
    --calm:#15803D; --calm-text:#166534; --calm-tint:#DCFCE7;
    --watch:#B45309; --watch-text:#92400E; --watch-tint:#FEF3C7;
    --warn:#C2410C; --warn-text:#9A3412; --warn-tint:#FFEDD5;
    --act:#B91C1C;  --act-text:#991B1B;  --act-tint:#FEE2E2;
  }
  ```
- Two acceptable orange button recipes: (a) #C2410C fill with white text (5.18:1, the premium-looking option), or (b) a bright #F97316 fill with ink text (6.24:1, which reads as "safety orange"). Never use white text on #EA580C or anything brighter.
- The orange eyebrow dot is a non-text graphic. #F97316 on stone is 2.46:1, below 3:1, which is acceptable only because the dot is decorative (the label text carries the meaning). For a meaningful dot use #C2410C (4.55:1).
- Orange vs red: orange-700 (#C2410C) and red-700 (#B91C1C) are close in hue. Brand accent orange and "warning" orange are the same value in this palette, so (1) keep the brand CTA black, not orange, on warning/act-now screens, or (2) reserve orange for the Warning status only and make the brand accent black + a small orange dot. This avoids "is this button an alarm?" confusion. (Inference.)
- For deuteranopia/protanopia, green-amber-orange-red differ mostly in lightness. This is another reason for the mandatory text label + icon + position/fill escalation in section 4.

### Gaps
- No colorblind simulation (CVD) was run on the status set. Recommend checking with a simulator (e.g. Chrome DevTools "Emulate vision deficiencies").

---

## 3. Glassmorphism and glow legibility; performance on low-end phones and battery

### Takeaway
Use glass only on the optional dark night-sky hero nav, over a plain or very-low-detail background, with solid fallbacks. Put text only on surfaces whose worst-case blended color passes 4.5:1, and cap or mask peach glows under text. Blur is GPU-expensive in proportion to radius and area, so on a low-battery emergency app use static, pre-rendered gradients and no animated blur. Remove backdrop-filter under `prefers-reduced-transparency`, `@supports not`, and a low-battery / "lite" mode.

### Cited Findings
- NN/g: test contrast against the actual sampled backgrounds, because text over translucent components "can fall over multiple colors"; "More background blur is better, especially with intricate backgrounds"; "Glassmorphism is best when utilized sparingly"; where you control the background, "opt for simple or single-color backgrounds"; "give users the option to control contrast or transparency settings"; avoid busy backgrounds (video, photography, animation). NN/g gives no numeric opacity threshold (its 30% opacity examples are illustrations). — [NN/g, Glassmorphism](https://www.nngroup.com/articles/glassmorphism/)
- Chrome team: "the blur is applied by the GPU using a shader"; "The bigger the image or the bigger the blur radius, the more costly the effect is"; animating blur is "very slow"; "Always test your web apps on mobile devices. Desktop machines tend to have deceptively powerful GPUs." Mitigations: pre-compute blurred versions and cross-fade instead of animating blur, and use the effect sparingly. — [Chrome for Developers, Animated blur](https://developer.chrome.com/blog/animated-blur)
- Field reports: on Android Firefox, disabling backdrop-filter on m.youtube.com "immediately relieves the lag"; a scrolling-jank bug was tied to backdrop-filter. These are bug reports, not benchmarks, and some are old. — [Mozilla bug 1732817](https://bugzilla.mozilla.org/show_bug.cgi?id=1732817), [Mozilla bug 1779085](https://bugzilla.mozilla.org/show_bug.cgi?id=1779085)
- `prefers-reduced-transparency: reduce` detects OS "Reduce transparency" settings (Windows Transparency effects, macOS/iOS Reduce Transparency). It has **limited availability / experimental, not Baseline**, so it cannot be the only fallback. — [MDN prefers-reduced-transparency](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-transparency)
- Computed (this session), glass nav on the night hero:
  - White @ 8% over #0B1020 → #1F2332: white text 15.62:1. White @ 20% over a lighter sky #2A3350 → #555C73: white text 6.64:1.
  - **White @ 12% glass over an orange glow #E8743B → #EB8553: white text only 2.62:1 (FAIL).** White @ 20% is worse at 2.40:1. A translucent white glass makes text over warm glows *less* legible.
  - Dark scrim glass (#0B1020 at 50/60/70%) over the same orange glow gives white text 7.94 / 9.85 / 12.09:1.
- Computed, light page with peach glow:
  - Ink on glow stays ≥ 9.92:1 even at a strong #F6B58C.
  - stone-600 #57534E drops to 4.33:1 (FAIL) on #F6B58C, but passes 4.99:1 on #F9C7A6 and 5.60:1 on #FDD5BC.
  - stone-500 #78716C fails on all glows tested (3.92 → 2.72:1).
  - Light glass (white @ 55% over #F6B58C → #FBDECB) restores stone-600 to 5.96:1.

### Inferences
- **Rules:**
  1. On the light theme, glows sit *behind* layout and must not exceed about #FDD5BC (L ≈ 0.72) wherever secondary text sits. Peak saturation goes in empty margins and corners, using a radial-gradient with its center offset off-canvas.
  2. Only ink (#1C1917) and stone-700 text may overlap glow areas. Muted greige text goes on solid white cards.
  3. Glass on the dark hero: a **dark** tint, `rgba(11,16,32,.55)` or more, with white text. Do not use light-white glass if glows can sit behind it.
  4. Always pair glass with a solid fallback color that passes alone.
- **Battery and performance spec:** draw glows with CSS `radial-gradient()` on a single fixed/background layer, not `filter: blur()` on large elements and not animated. Gradients rasterize once, while filter blur runs a GPU convolution whose cost grows with radius and area (Chrome). Limit backdrop-filter to one small element (the nav pill), ≤ 12-16px blur, never animated, never nested.
  ```css
  .glass-nav{background:rgba(11,16,32,.72);}            /* solid-enough fallback */
  @supports ((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))){
    .glass-nav{background:rgba(11,16,32,.55);-webkit-backdrop-filter:blur(14px) saturate(140%);backdrop-filter:blur(14px) saturate(140%);}
  }
  @media (prefers-reduced-transparency: reduce){ .glass-nav{background:#11162A;backdrop-filter:none;-webkit-backdrop-filter:none;} }
  @media (prefers-contrast: more){ .glass-nav{background:#000;} :root{--muted:#44403C;} }
  html.lite .glass-nav{backdrop-filter:none;background:#11162A;}  /* toggled when Battery API level<0.2 or user picks "Battery saver" */
  html.lite .glow{display:none;}
  ```
- A dark night hero also suits OLED phones at low battery. A user-selectable "Night / battery saver" theme that drops glows and glass fits both the aesthetic and the use case. (Inference; no energy measurement found.)

### Gaps
- No authoritative numeric minimum overlay opacity for glass exists in NN/g or WCAG. The opacity values above come from computed worst-case contrast, not a published standard.
- No quantitative battery-drain data for backdrop-filter or large gradients on low-end Android was found. web.dev's backdrop-filter article was listed in search but not fetched.
- The Battery Status API (`navigator.getBattery`) is Chromium-only. Its availability was not verified this session.

---

## 4. Communicating urgency calmly: emergency/crisis UX and status escalation

### Takeaway
Stress narrows attention ("cognitive tunneling") and lowers reading comprehension. The design should present one primary action at a time, use plain and specific language, put the most important thing first, and escalate status through several redundant channels (word + icon + fill weight + position + copy), not by flashing red or turning the whole UI alarming. Reserve the most intrusive treatment (`role="alert"`, solid red fill) for act-now only.

### Cited Findings
- Under stress, "peripheral vision narrows, reading comprehension drops, fine motor skills deteriorate, and patience drops sharply". Recommendations:
  - ask for one thing at a time
  - break tasks into sub-tasks with actionable labels, statuses and progress (citing the GOV.UK Task List pattern)
  - keep steps to about 10-30 seconds of effort
  - put high-priority actions first
  - use better defaults
  - add Undo-style safeguards
  - prepare an "emergency mode"
  - treat stress cases as core cases and test in noisy, real conditions
  
  — [Smashing Magazine, Designing for Stress and Emergency (Nov 2025)](https://smashingmagazine.com/2025/11/designing-for-stress-emergency/)
- USWDS alert taxonomy:
  - informational: "Non-critical information"
  - warning: "Potentially critical information that might impact the experience or require action"
  - emergency: "Critical, high-priority information that will impact the experience and might require immediate action" (`.usa-alert--emergency`)
  
  Use `role="alert"` for important messages needing immediate attention, `role="status"` for advisory ones, and `role="region"` with a label for findable, non-interrupting info. "Too many notifications will either overwhelm or annoy the user and are likely to be ignored." Keep headings to one line, lead with the type word, and don't rely on color or icon shape alone. — [USWDS Alert](https://designsystem.digital.gov/components/alert/)
- GOV.UK Warning text: use it "when you need to warn users about something important". The pattern is a "!" icon with `aria-hidden="true"`, a visually hidden "Warning" prefix (rewrite it to fit the context), and the message in `<strong>`. Since 2024 the icon inherits text/background colors so it adapts to user color customization. — [GOV.UK Design System, Warning text](https://design-system.service.gov.uk/components/warning-text/)
- CDC CERC: "Be first, be right, be credible", plus express empathy, promote action, show respect. State what is known and what is not known, since acknowledging gaps prevents rumor. Messages under stress should be simple, credible and consistent. — [CDC CERC (search summary of CERC manuals)](https://emergency.cdc.gov/cerc/ppt/CERC_Crisis_Communication_Plans.pdf); [CDC CERC 2014 manual](https://stacks.cdc.gov/view/cdc/22159/cdc_22159_DS1.pdf) (not opened this session; principles quoted from search results)

### Inferences
- **Escalation ladder.** Color is only one of five or more channels:

  | Level | Word (always visible) | Icon | Chip treatment | Card / screen | Copy pattern | ARIA |
  |---|---|---|---|---|---|---|
  | Calm | "Calm" | check-circle | outline chip, #166534 text, #15803D dot | normal stone page | "Your home stays warm until about 11 pm." | none (static) |
  | Watch | "Watch" | eye / clock | #FEF3C7 tint + #92400E text + 2px #B45309 left bar | normal | "Start the plan in the next hour." | `role="status"` on change |
  | Warning | "Warning" | triangle-! | solid #C2410C chip, white text | status card moves above chart | "Do these 3 things now." | `role="status"` |
  | Act now | "Act now" | octagon-! | solid #B91C1C chip, white text, numeral weight → 500 | full-width banner pinned to top, checklist collapsed to the **single next step**; secondary content de-emphasized | "Go to a warm place. Call 211 / your shelter." + one big button | `role="alert"` once, on transition only |

- Stay calm at the lower levels. Use neutral stone and ink for calm and watch, and let the airy premium aesthetic carry reassurance. Escalate by adding weight and fill, not motion: no pulsing, no flashing. Flashing also brings in WCAG 2.3.1 seizure risk. The act-now screen can switch to a high-contrast mode (solid ink or red header band, weight 500 numerals), which itself signals "this is different".
- The countdown copy should state what is known and what is not ("Estimate based on 28°F outside and your home's insulation; could be ±40 min"), following CERC's "be right" principle. A time range is more honest than a falsely precise "5 h 17 min". Show the precise number but add an "about" label.
- Order the action plan with the GOV.UK Task List pattern: one checklist item expanded, each 10-30s, with status tags ("Done", "Next", "Later") written in words.
- Don't fire `role="alert"` on every countdown tick. Announce only level transitions, and use a separate polite live region updated at most every few minutes (e.g. on each 15-minute boundary).

### Gaps
- I did not find a Nielsen Norman Group article specifically on "designing for stressful situations". The Smashing article is the closest substantive source.
- I did not fetch Ready.gov/FEMA directly. CDC CERC stands in for official risk-communication guidance.

---

## 5. Pill buttons, circular buttons, touch targets and focus-visible

### Takeaway
WCAG 2.5.8 (AA) needs a 24×24px target or 24px spacing circles. A **24px-diameter circle fails the size test**, because a 24×24 square doesn't fit inside it. For an emergency app used by older adults, target 48px height for pills and 48-56px diameter for circular secondary buttons, which exceeds 2.5.5's 44×44 AAA. Use a 2-3px outline with an offset, following the pill radius, in two colors so it shows on both black and orange pills.

### Cited Findings
- 2.5.8: "The size of the target for pointer inputs is at least 24 by 24 CSS pixels" unless undersized targets have non-intersecting 24px-diameter circles centered on their bounding boxes. "The rounded corners do not leave sufficient space to draw a 24 by 24px square inside the target", so a 24px circle is undersized. For important controls, aim for 2.5.5 Target Size (Enhanced), which uses 44×44. — [W3C Understanding SC 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)
- 2.4.13 Focus Appearance (AAA): the focus indicator area must be "at least as large as the area of a 2 CSS pixel thick perimeter of the unfocused component" and have "a contrast ratio of at least 3:1 between the same pixels in the focused and unfocused states". Rounded-rectangle perimeter area formula: 4h + 4w − (16 − 4π)r. "The easiest and most common way to meet this requirement is to use a solid outline around the component" using `outline` and `outline-offset`. Inset indicators "need to be thicker than 2 CSS pixels". Sufficient technique C40 is a two-color focus indicator. — [W3C Understanding SC 2.4.13](https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance.html)
- Under stress "fine motor skills deteriorate", and important buttons should be large and easy to reach. — [Smashing Magazine](https://smashingmagazine.com/2025/11/designing-for-stress-emergency/)
- Computed:
  - Ink ring #1C1917 vs page #F2F0ED: 15.38:1.
  - Ink ring next to an orange #C2410C button: 3.38:1 (passes 3:1).
  - White inner ring on a black pill: 17.49:1.
  - Outlined-button border #8A837B on stone: 3.29:1, which passes WCAG 1.4.11's 3:1 non-text contrast. #A8A29E at 2.22:1 and #D6D3D1 at 1.31:1 fail, so hairline borders can't be the only thing that shows a control is a button. — 1.4.11 threshold per [W3C SC 1.4.11](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) (standard text, not re-fetched)

### Inferences
```css
.btn{min-height:48px;padding:0 24px;border-radius:999px;font:500 1.0625rem/1 var(--font);letter-spacing:-0.005em;
     display:inline-flex;align-items:center;gap:.5rem;touch-action:manipulation;}
.btn--primary{background:var(--ink);color:#fff;}            /* 17.49:1 */
.btn--accent{background:var(--accent);color:#fff;}          /* 5.18:1 */
.btn--circle{inline-size:52px;block-size:52px;border-radius:50%;border:1.5px solid var(--border-strong);background:transparent;} /* border 3.29:1 */
.btn:focus-visible{outline:3px solid var(--ink);outline-offset:3px;box-shadow:0 0 0 3px #fff;} /* two-colour (C40): white halo + ink ring; outline follows border-radius in current browsers */
.btn--primary:focus-visible{outline-color:var(--accent);}   /* or keep ink: offset ring sits on stone, 15.38:1 */
.btn:focus:not(:focus-visible){outline:none;}
@media (forced-colors: active){.btn{border:2px solid ButtonText}.btn:focus-visible{outline:3px solid Highlight}}
```
- Space adjacent pills ≥ 8px apart. Put the primary action in the thumb zone (bottom sticky bar on mobile), with the black pill as the single primary action per screen.
- Circular icon-only buttons need an `aria-label` and a visible text label underneath where possible, because older users don't reliably decode icon-only controls. (Inference.)
- Outline following `border-radius` is supported in current evergreen browsers. Older Safari (<16.4) drew square outlines; the `box-shadow` halo is the fallback. Not verified this session; treat as an implementation check.

### Gaps
- Apple's 44×44pt and Material's 48×48dp minimums were not re-fetched this session (both widely documented). The WCAG 2.5.5 44px figure is confirmed above.

---

## 6. Typographic scale, tabular figures, motion, print

### Takeaway
Use fluid `clamp()` sizes. Display type gets line-height 1.0-1.1 and letter-spacing −0.02 to −0.04em, body type stays at 0 tracking and 1.5 line-height. The countdown uses `font-variant-numeric: tabular-nums` so digits don't jitter. Only crossfade, never slide, under `prefers-reduced-motion`. Provide a print stylesheet that turns the action plan into a high-contrast paper checklist, useful when the phone dies.

### Cited Findings
- APCA size and weight minimums (36px/300 for Lc 60 content text; 24px/300 or 18px/400 for Lc 75 body) set the floors for the scale. — [APCA in a Nutshell](https://git.apcacontrast.com/documentation/APCA_in_a_Nutshell.html)
- Apple applies size-dependent tracking: tighter at large sizes, looser at small sizes. — [Apple HIG Typography (md)](https://developer.apple.com/design/human-interface-guidelines/typography.md) (from search snippet / summary; exact tracking table not retrieved)
- `font-variant-numeric: tabular-nums` (CSS Fonts) makes all digits the same advance width. — [MDN font-variant-numeric](https://developer.mozilla.org/en-US/docs/Web/CSS/font-variant-numeric) (standard CSS; not re-fetched this session)
- `prefers-reduced-motion` media query. — [MDN prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion) (standard; not re-fetched)
- Stress lowers reading comprehension, so keep copy short and large. — [Smashing Magazine](https://smashingmagazine.com/2025/11/designing-for-stress-emergency/)

### Inferences
```css
:root{
  --font: "Inter Tight","Inter",system-ui,-apple-system,"Segoe UI",Roboto,sans-serif; /* neo-grotesk, variable */
  --step-countdown: clamp(4.5rem, 3rem + 10vw, 7rem);   /* 72→112px */
  --step-display:   clamp(2.5rem, 1.8rem + 4vw, 4rem);  /* 40→64px */
  --step-h2:        clamp(1.75rem, 1.5rem + 1vw, 2rem); /* 28→32px */
  --step-tile:      clamp(2.25rem, 2rem + 1.5vw, 3rem); /* 36→48px */
  --step-body:      1.125rem;  /* 18px */
  --step-small:     1rem;      /* 16px floor for any meaningful text */
  --step-eyebrow:   0.8125rem; /* 13px, uppercase, weight 600, +0.08em */
}
html{font-size:100%;}                  /* respect user zoom/default size; use rem everywhere */
body{background:var(--bg);color:var(--text);font:400 var(--step-body)/1.5 var(--font);
     font-feature-settings:"ss01" 0;}
.countdown{font-size:var(--step-countdown);font-weight:300;line-height:1;letter-spacing:-0.04em;color:var(--ink);
           font-variant-numeric:tabular-nums lining-nums;font-feature-settings:"tnum" 1,"lnum" 1;}
.countdown .unit{font-size:.42em;font-weight:400;letter-spacing:-0.01em;color:var(--text-2);margin-inline:.08em .3em;}
[data-level="act-now"] .countdown{font-weight:500;letter-spacing:-0.03em;}
h1,.display{font-size:var(--step-display);font-weight:300;line-height:1.05;letter-spacing:-0.035em;color:var(--ink);text-wrap:balance;}
h2{font-size:var(--step-h2);font-weight:400;line-height:1.15;letter-spacing:-0.02em;}
.tile-value{font-size:var(--step-tile);font-weight:300;line-height:1.05;letter-spacing:-0.03em;font-variant-numeric:tabular-nums;color:var(--ink);}
.eyebrow{font-size:var(--step-eyebrow);font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:#5E5850;}
.eyebrow::before{content:"";display:inline-block;inline-size:.5em;block-size:.5em;border-radius:50%;background:var(--accent);margin-inline-end:.5em;vertical-align:.1em;}
.card{background:var(--surface);border-radius:24px;padding:clamp(20px,4vw,32px);}
p,li{max-inline-size:38ch;}  /* short measures for stressed readers */
```
- Tracking: −0.04em only at ≥72px. Ease off to −0.02em at 28-40px and 0 at body sizes. Tight negative tracking at small sizes merges letterforms, which compounds the thin-weight risk. (Inference consistent with Apple's size-specific tracking.)
- Tabular figures keep "5 h 17 min" from shifting width each minute. Confirm the chosen font actually has `tnum` (Inter does). Fixed-width digits plus `min-width` in `ch` on the number span stop the layout jumping.
- Accessible countdown markup: `<p class="countdown" aria-hidden="true">…</p>` + a visually hidden sentence ("About 5 hours 17 minutes until your home drops below 64 degrees Fahrenheit") updated in a `aria-live="polite"` region at most every 15 min. Screen readers otherwise hear "5 h 17 min" as letters.
- Motion:
  ```css
  @media (prefers-reduced-motion: no-preference){ .level-change{transition:background-color .3s ease, color .3s ease;} }
  @media (prefers-reduced-motion: reduce){ *,*::before,*::after{animation:none!important;transition-duration:.01ms!important;scroll-behavior:auto!important;} }
  ```
  No ticking-seconds animation. Update the numeral once per minute (also saves battery).
- Print (for the "phone is dying" scenario: print or save the plan as PDF ahead of time):
  ```css
  @media print{
    :root{--bg:#fff;} body{background:#fff;color:#000;font-size:12pt;}
    .glow,.glass-nav,nav,.btn--circle,.chart-interactive{display:none!important;}
    .card{border:1pt solid #000;border-radius:0;break-inside:avoid;box-shadow:none;}
    .checklist li::before{content:"☐ ";} .status-chip{border:1.5pt solid #000;color:#000;background:none;}
    a[href^="tel:"]::after{content:" (" attr(href) ")";}
    .countdown{font-size:36pt;font-weight:400;}
    .print-stamp::after{content:"Printed estimate; conditions may have changed.";}
  }
  ```
- Chart: use ink and one accent line; the 64°F threshold as a labeled dashed line (not color only). Direct-label the "drops below 64°F at ~11:40 pm" point. Gridlines in #D6D3D1 are decorative. The threshold line must be ≥3:1 (#8A837B or darker).

### Gaps
- Material 3 and Apple numeric type-scale tables could not be retrieved this session (pages rendered empty). Line-height and tracking values above are design judgments informed by APCA minimums and Apple's size-dependent tracking principle, not copied from a spec.
- No source found that tested negative letter-spacing on readability for older adults specifically.
