# Pair night navy with ember, then animate calmly

Use the "Winter Night" palette: a warm sandstone page, a night-navy hero with one amber window glow, an ink-navy button on light pages, and a four-step status ladder that stays separate from the brand colors. It was the best fit of the seven palettes checked (four warm-neutral, three winter-night). It matches the user's night-sky and peach-glow references. It uses warm for home and heat and cold for outside air and danger. Its navy accent never collides with a status color. For the landing page, use a floating dark-glass pill header at 72% opacity or higher, which turns solid after the hero. For the app, use a compact opaque 56px bar with a 44px status strip stuck beneath it. Motion is "productive" in the app and lightly "expressive" on the landing page. Every animation uses only `transform`, `opacity` or color. Everything non-trivial sits inside `prefers-reduced-motion: no-preference`. The countdown never shows seconds, and nothing loops without an end. Gradients and glows are now allowed, which overrides the old "no gradients" rule. **PLAN.md section 6 and CLAUDE.md must be updated** (rule text at the end). Several contrast values below were computed by the researchers from sites' own CSS. No screenshots were taken, so check real rendering before locking the build.

## Seven palettes compared, and why Winter Night wins

The researchers pulled hexes from the live CSS of about 60 sites and computed WCAG 2.x contrast without rounding up. The warm-neutral pattern repeats across Mercury, Anthropic, Superhuman, Ramp, Family, Notion and Granola: one warm neutral ramp plus separate semantic ramps ([Mercury](https://mercury.com/); [Anthropic](https://www.anthropic.com/); [Superhuman](https://superhuman.com/); [Ramp](https://ramp.com/); [Family](https://family.co/)). The "warm light in a cold night" look comes from sleep and light products, not weather brands: Hatch, Calm, Headspace sleep, Loftie and Hello Weather ([Hatch](https://www.hatch.co/); [Calm](https://www.calm.com/); [Headspace Sleep](https://www.headspace.com/sleep); [Hello Weather](https://helloweather.com/)). Most outdoor and weather brands are monochrome plus red and are poor sources. One live weather site, Mercury Weather, uses the generic purple gradient to avoid ([Mercury Weather](https://mercuryweather.app/)).

| Candidate | Page / surface | Ink (on page) | Secondary / muted | Accent on light | Night or dark base | Status of the pick |
|---|---|---|---|---|---|---|
| **A1 Ember** (warm stone + burnt orange; Base, Mercury, Family) | `#F2F0ED` / `#FFFFFF` | `#1C1917` 15.38 | `#54524F` 6.85 / `#6B645B` 5.13 | `#C45000` (white on it 4.67) | `#1C1715` | Closest to the peach SaaS reference. Brand orange must be kept away from the status colors |
| **A2 Ink** (warm stone + black, orange only for urgency) | `#F4F2F0` / `#FFFFFF` | `#141413` 16.51 | `#5E5D59` 5.90 / `#66625F` 5.41 | `#141413` ink pill | `#141413` | Safest for status separation. Least atmospheric |
| **A3 Winter Night** (sandstone + night navy; Oura, Calm, Base) | `#F7F1E8` / `#FFFDF8` | `#1E2427` 13.99 | `#4F5F68` 5.90 / `#576067` 5.71 | `#1B3449` navy pill (white on it 12.85) | `#0B1A2C` | **Recommended** |
| **A4 Hearth & Frost** (dark-first warm charcoal + ice-blue accent) | `#141413` / `#1F1E1D` | `#FAF9F5` 17.50 | `#C2C0B6` 10.10 / `#9C9A92` 6.54 | `#9DBCE0` (dark text on it 9.40) | `#0F0F0E` | Best as a dark mode |
| **B1 Lamplit Night** (Hatch, Calm, Loftie) | `#F8F5EF` / `#FFFFFF` | `#0E1A2E` 16.00 | `#4A5366` 7.09 / `#5E6577` 5.36 | `#8A5300` as text, `#F2A541` pill on night only | `#040F1F` to `#0A1A34` to `#13294B` | Source of the night gradient stops |
| **B2 Blue Hour** (Calm, Headspace sleep) | `#F9F4F2` / `#FFFFFF` | `#1A1838` 15.63 | `#4D4A68` 7.72 / `#625E7A` 5.66 | `#F39871` peach pill on night only | `#0B0A24` to `#14123A` to `#201F52` | Most "meditation app". Violet reads as generic tech |
| **B3 Frost & Ember** (Hello Weather, Mysa) | `#F2F0EC` / `#FFFFFF` | `#11151D` 16.06 | `#464B57` 7.67 / `#5C616C` 5.46 | `#FFC864` gold on night only | `#0B0E14` to `#11151D` to `#1E243C` | Lowest-risk switch from the earlier greige spec |

Winter Night wins for four reasons. First, it follows the user's night-sky and peach-glow references. Second, it keeps warm and cold in clear roles: warm means home, heat and brand, and cold means outside air and the threat. Oura's cream-plus-slate, Base Power's greige-orange-blue and Anthropic's oat-plus-sky show the same split in live CSS ([Oura](https://ouraring.com/); [Base Power](https://www.basepowercompany.com/)). Third, its navy pill never collides with a status color, because every pair is at least 18 apart in colour-blind simulation (CIEDE2000). Fourth, it keeps the status ladder separate from the brand, as Watch Duty and Family do ([Watch Duty](https://www.watchduty.org/)). The cost is that on the light dashboard the brand is quiet navy and ink, and warm color appears only in the chart's indoor line and the glows. A1 Ember is the runner-up if the user wants more orange. Its brand orange would then need strict policing away from the Warning level. A4 is a good dark mode, since outages happen at night (a reasoned inference, not measured).

The researchers' computed findings drive three rules. Any greige text lighter than `#716A62` fails 4.5:1 on the page, so the muted floor is `#576067`. White text on a mid-orange such as `#ED6C30` or `#FF5310` fails, so white-on-orange uses `#C2410C` or darker. A warm accent pill on a light page fails 3:1 as a boundary, at 1.35 to 2.02:1. So use **ink or navy pills on light pages and warm amber pills only on the night hero**, where they reach 8.1 to 11.9:1.

### Final CSS tokens (Winter Night, with the gradient rule lifted)

Values are from the palette notes and were computed there. Ratios are shown beside each token. Treat the two chart colors and the glow mixes as the only items not yet checked on a real photo.

```css
:root{
  /* light surfaces */
  --bg:#F7F1E8; --surface:#FFFDF8; --sunken:#EFE6DB;
  --hairline:#E2DBD3;            /* decorative only, about 1.3:1 */
  --border-strong:#8C857C;       /* 3.25 on bg, 3.59 on surface: meets 3:1 */
  /* text on light */
  --ink:#1E2427;                 /* 13.99 bg / 15.45 surface / 12.73 sunken */
  --text-2:#4F5F68;              /* 5.90 / 6.52 / 5.37 */
  --muted:#576067;               /* 5.71 / 6.31 / 5.20: lightest allowed text */
  /* brand */
  --brand:#1B3449; --brand-hover:#10243A;   /* white text 12.85 / 15.72 */
  --amber:#F6C27A;               /* night hero accent; night text on it 10.78 */
  --amber-text-light:#B4540A;    /* indoor chart line, 4.90 */
  /* night */
  --night:#0B1A2C; --night-text:#F7F1E8; --night-text-2:#B9C6D2; /* 15.61 / 10.07 */
  --night-grad:linear-gradient(180deg,#040F1F 0%,#0A1A34 55%,#13294B 100%);
  --night-glass:rgba(11,26,44,.72);   /* never below .72 (at .55 it is 3.51 over white) */
  --night-glass-solid:#11162A;
  /* glows (peak colors that keep text legible) */
  --glow-warm:#F6DCC4; --glow-ice:#D7E2E8;       /* light pages: text-2 5.03, muted 4.87 */
  --glow-window:rgba(255,179,92,.25);            /* on night: at 25% text-2 stays at 5.59 or above */
  /* status: fill / text-safe / tint */
  --calm:#2E7D5B;  --calm-text:#1F5E48;  --calm-tint:#E0F0EA;   /* white on fill 5.00 */
  --watch:#F0B23E; --watch-text:#7E4700; --watch-tint:#FBEEDB;  /* INK on fill 9.78, never white */
  --warn:#C2410C;  --warn-text:#9A3412;  --warn-tint:#FDE9DD;   /* white 5.18 */
  --act:#8C1C1C;   --act-text:#8C1C1C;   --act-tint:#FDE5E2;    /* white 9.14 */
  /* chart */
  --chart-indoor:#B4540A; --chart-outdoor:#3E6A8A;  /* 4.90 / 5.69 */
  --chart-band:#D7E2E8;   --chart-threshold:#1E2427;
  /* chart temperature bands (cold gets deeper and more violet; weather.gov does the same) */
  --band-warm:#FBF3E4; --band-frost:#EBF2FA; --band-cold:#CCDAF0; --band-danger:#BDBCE8;
  --band-label-warm:#8A5300; --band-label-frost:#2F5F8F; --band-label-cold:#2B4C86; --band-label-danger:#463A8C;
  /* shape */
  --r-sm:12px; --r-md:16px; --r-lg:24px; --r-xl:32px; --r-pill:999px;
}
.glow-night{background:
  radial-gradient(50vmax 35vmax at 70% 110%, var(--glow-window), transparent 70%),
  var(--night-grad);}
.glow-light{background:
  radial-gradient(60vmax 45vmax at 85% -10%, var(--glow-warm), transparent 70%),
  radial-gradient(40vmax 30vmax at -10% 30%, var(--glow-ice), transparent 70%), var(--bg);}
```

**Status rules.** The levels follow a lightness ladder: calm L* about 46, watch about 72 to 80 (light amber with ink text), warning about 36 to 46, act-now about 13 to 31. That keeps them distinct under colour blindness. The weakest pair is warning against act-now at 17 / 16 / 16 / 13 across normal, protan, deutan and tritan simulations (Machado 2009 model, severity 1.0). The amber watch fill is only 1.68 to 1.91:1 against light pages, so every watch chip needs a 1.5px border in `--watch-text`. Every level always carries an icon and a word. Act-now should also change layout (a full-width band), because warning and act-now are the closest pair for tritanopes. Keep the amber accent off the dashboard, since it is indistinguishable from the Watch gold by color alone. Check the final result in Chrome DevTools' vision-deficiency emulation, since the simulation is only a model.

**Chart band edge labels.** The four temperature bands need text labels on their edges ("64°F · cool", "40°F · danger"), using the label colors above (at least 5.0:1 on their own band). The tints differ by only about 6.8 to 8.6 ΔE under deutan or protan. Draw the 64°F threshold as a labeled dashed line, as Weather Strip does with warnings on its timeline ([Weather Strip](https://www.weatherstrip.app/)). The weather.gov cold-hazard table goes from pale turquoise `#AFEEEE` to dark slate blue `#483D8B` ([weather.gov](https://www.weather.gov/help-map)), and the band ladder follows that logic.

## Floating night pill on the landing page, solid bar in the app

Six live patterns cover what the user likes. Craft is a floating glass pill: fixed, 52px row, radius 26px, `calc(100% - 48px)` wide on mobile, capped at 850 to 920px, with a **wider variant (950 to 1020px) for long-word languages** ([Craft](https://www.craft.do/)). Eight Sleep floats as glass and snaps to a solid full-width bar on scroll, with a `.3s ease-in-out` transition on radius, margin, width and background ([Eight Sleep](https://www.eightsleep.com/)). Granola's pill turns opaque white on scroll with no blur at all ([Granola](https://www.granola.ai/)). Linear gains a 20px-blur tinted background and a hairline when `html[data-scrolled]` is set ([Linear](https://linear.app/)). Base Power is transparent over a photo hero at 53/69px, with a scrim carrying the legibility ([Base Power](https://www.basepowercompany.com/)). Apple runs a 44px bar at 92% opacity ([Apple](https://www.apple.com/)). Nielsen Norman Group recommends an opaque sticky header, little animation, and glass only "sparingly" ([NN/g sticky headers](https://www.nngroup.com/articles/sticky-headers/); [NN/g glassmorphism](https://www.nngroup.com/articles/glassmorphism/)). So glass lives only over the hero, one element, one blur.

**Landing header spec**

```css
.site-header{position:fixed;z-index:50;inset-inline:0;top:16px;margin-inline:auto;
  width:calc(100% - 32px);max-width:920px;height:56px;padding:0 8px 0 16px;
  display:flex;align-items:center;gap:12px;border-radius:var(--r-pill);
  background:var(--night-glass);color:var(--night-text);
  border:1px solid rgba(255,255,255,.14);
  transition:background-color 160ms var(--ease-calm),border-color 160ms var(--ease-calm)}
@media(min-width:768px){.site-header{top:24px}}
@supports ((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))){
  .site-header{-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px)}}
@media (prefers-reduced-transparency:reduce){.site-header{backdrop-filter:none;background:var(--night-glass-solid)}}
html[data-scrolled] .site-header{background:var(--night-glass-solid);
  -webkit-backdrop-filter:none;backdrop-filter:none}        /* solid after the hero: no glass over text */
html.lite .site-header{backdrop-filter:none;background:var(--night-glass-solid)}
html{scroll-padding-top:calc(56px + 24px + 8px)}             /* WCAG 2.4.11 */
```

The pill is 56px tall with radius 999px. It sits 16px from the top on mobile and 24px at 768px and up. It is capped at **920px** wide (Craft's width), which leaves room for Spanish labels about 20 to 30% longer. The left side holds a 24px clock icon and a 17px weight-500 "ColdClock" wordmark. Center links ("How it works", "Safety card") appear only at 900px and up, at 15 to 16px, weight 400, color `#B9C6D2`, with a `rgba(255,255,255,.08)` chip on hover (Linear's pattern). The right side holds a language pill and a CTA. The CTA is a 40px amber pill, `--amber` fill with `--night` label (10.78:1), reading "Open the app". The scroll trigger is an IntersectionObserver on a sentinel at the top of the hero that sets `data-scrolled` on `<html>` (the Linear and Granola attribute pattern), so no scroll listener runs. After the hero it becomes the solid `#11162A` pill (white text 17.92:1) or an Eight Sleep-style full-width bar. Nothing hides on scroll.

**Language toggle.** For exactly two languages, USWDS's two-language variant is the model: one control showing the other language's name in that language, with `lang` set on it ([USWDS Language selector](https://designsystem.digital.gov/components/language-selector/)). Use "Español" on English pages and "English" on Spanish pages. Do not use flags or bare "EN/ES" codes, since browsers' auto-translate can mangle codes ([Smashing](https://www.smashingmagazine.com/2022/05/designing-better-language-selector/)). Make it a 36px ghost pill with a globe icon, a 44px or larger hit area, and a `1px solid rgba(255,255,255,.24)` border. Put it top-right and keep it in the bar on mobile, never inside the menu. It matters most in an emergency.

**Mobile at 390px.** The pill holds the logo, the language pill and the CTA. If it does not fit, the language pill shows a globe and "ES" visibly with the accessible name "Español". The center links move into a 44×44 menu button with `aria-expanded` and `aria-controls`, opening a full-screen sheet.

**App header spec.** This is a sticky full-width bar, 56px, opaque `--bg` with a bottom hairline (`#E2DBD3`) and no glass. It stays opaque so status stays legible. The content width matches the dashboard column (about 960px) with 16px side padding. On the left are the icon and wordmark, linking to the landing page. On the right are an "Edit my info" 40px secondary pill (`1.5px solid var(--border-strong)`, ink text, pencil icon, collapsing to a 44×44 circle icon with `aria-label` at 390px) and the language pill in its ink-outline version. The **status strip** sits directly beneath in the same sticky container, full width, 40 to 44px. It shows a 4px left bar, an icon, the level word first ("Calm", "Watch", "Warning", "Act now" and in Spanish "Calma", "Vigilancia", "Advertencia", "Actúe ya") and one line of message. Calm and Watch use the tint background with the text-safe color. Warning and Act now use the solid fill with white text. It uses `role="status"` on level change and `role="alert"` once, on the transition to Act now (USWDS reserves alert for messages needing immediate attention, per [USWDS Alert](https://designsystem.digital.gov/components/alert/)). Set `html{scroll-padding-top:calc(56px + 44px + 8px)}` so the keyboard focus never lands under the bars ([WCAG 2.4.11](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html)). The first focusable element is a skip link, hidden off-screen until focused, as on Eight Sleep. In print, hide the header and keep the status as plain bordered text. No inspected live web app was found that combines a compact header with a severity strip, so this pairing is a synthesis from Eight Sleep, Nothing and Craft.

## Motion: calm tokens, one landing entrance, no loops

The respected systems agree on the envelope. Carbon uses 70 to 240ms for micro and 400 to 700ms for large moves, and separates "productive" from "expressive" motion ([Carbon](https://carbondesignsystem.com/elements/motion/overview/)). Material 3 runs 50 to 200ms short and 250 to 400ms medium, with a standard curve of `cubic-bezier(0.2,0,0,1)` ([Material Android](https://github.com/material-components/material-components-android/blob/master/docs/theming/Motion.md)). Live sites sit in the same range: Stripe's main ease is `cubic-bezier(0.25,1,0.5,1)`, Linear's hover transitions run 150 to 160ms, and Vercel's popovers run 200ms and overlays 300ms with a 0.96 start scale ([Stripe](https://stripe.com/); [Linear](https://linear.app/); [Vercel](https://vercel.com/)). Apple says to avoid motion on frequent interactions and to make motion optional ([Apple HIG](https://developer.apple.com/tutorials/data/design/human-interface-guidelines/motion.json)). Emil Kowalski says to keep animations under 300ms, to prefer `ease-out`, and never to animate keyboard-initiated actions ([Kowalski](https://emilkowal.ski/ui/great-animations)). All three live sites gate decorative motion in `prefers-reduced-motion: no-preference`. So ColdClock copies the opt-in pattern, keeps Stripe's enter curve, and drops Vercel's overshoot curve and Linear's 1.3 to 1.6s hero choreography as wrong for an emergency tool. The landing page is lightly expressive, with one hero entrance and one diagram draw. The app is strictly productive.

```css
:root{
  --ease-out:cubic-bezier(0.25,1,0.5,1);      /* enter / reveal */
  --ease-standard:cubic-bezier(0.2,0,0,1);    /* on-screen state change */
  --ease-in:cubic-bezier(0.3,0,1,1);          /* exit */
  --ease-calm:cubic-bezier(0.2,0,0.38,0.9);   /* app micro-UI */
  --dur-instant:100ms; --dur-quick:160ms; --dur-base:240ms; --dur-slow:400ms; --dur-draw:900ms;
  --stagger:60ms;                              /* cap at 4 siblings */
}
@media (prefers-reduced-motion:reduce){:root{--dur-slow:160ms;--dur-draw:0ms;--stagger:0ms}}
```

**Landing page.** The hero eyebrow, headline, subtext, CTA row and mini widget fade up (`opacity 0→1`, `translateY(12px→0)`) over 500ms with `--ease-out`, staggered 0 / 60 / 120 / 180 / 240ms, so everything is readable by about 750ms. The night glow fades in (`opacity`, 1200ms) and then drifts once by 3vmax or less over 4.5s, then stops. A looping drift would breach WCAG 2.2.2, which requires a pause control for auto-starting motion lasting over five seconds ([W3C 2.2.2](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html)). Section blocks reveal once through IntersectionObserver at 15% visible, 400ms, 16px rise, 60ms stagger. Stat numbers count up once over 900ms (easeOutCubic), using only numbers from PLAN.md section 1, with the final value in the DOM for screen readers. The cooling-curve diagram draws its indoor line via `stroke-dashoffset` over 900ms, then fades in the 64°F line (240ms, +100ms), then the crossing dot and label. The mini countdown widget updates at each minute rollover with a 240ms crossfade of the changed group only. It shows no seconds and no pulsing "live" dot. The nav pill changes background color over 160ms (a solid layer, never an animated blur).

**App.** Hover color is 160ms in and 240ms out, wrapped in `@media (hover:hover)` so phones do not stick. Press is `scale(.97)` over 100ms down and 160ms release (a common convention, not sourced). Chips change color, border and icon over 160ms. The segmented control thumb slides with `translateX` over 240ms, but arrow keys move it instantly. The stepper value does not animate. The checkbox draws its tick over 200ms after a 100ms fill, and unchecking is instant. Input focus changes border color in 100ms, while the **focus ring appears instantly**. The setup-to-dashboard switch uses a View Transition: old view out in 150ms, new view in over 300ms rising 8px. The countdown number crossfades 240ms, only on the group that changed, at most once a minute. A status chip level change animates `background-color`, `color`, `border-color` and an icon swap over 400ms, once. The act-now band enters with `opacity 0→1` over 240ms and no slide. The chart's indoor line draws once on first render over 900ms, skipped if status is Warning or worse, and refreshes never redraw. Plan item completion draws the tick, scales a strike line `scaleX(0→1)` over 240ms, and expands the next item with `grid-template-rows:0fr→1fr`, which avoids `height:auto` (`interpolate-size` is Chromium-only, at 74.26% usage per [caniuse](https://caniuse.com/mdn-css_properties_interpolate-size)). Toasts fade and rise 8px over 240ms and leave in 150ms.

**Never animate.** Do not animate seconds, a ticking clock or the dashboard countdown as a count-up or spin. Do not run anything endless without a pause control: pulsing dots, breathing glows, marquees or shimmer skeletons. Do not use parallax, scroll-jacking or zoom heroes (vestibular triggers under [WCAG 2.3.3](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html)). Do not animate `filter: blur()`, `backdrop-filter`, `box-shadow`, `height`, `top/left` or `width`, and never write `transition: all`. Web.dev's test dropped 50% of frames animating `top/left` against 1% for `transform` ([web.dev](https://web.dev/articles/animations-guide)). Do not shake errors or add confetti, bounce or overshoot on completion, and do not flash anything (WCAG 2.3.1). Do not animate the aria-live text, the act-now band position, or any reflow of content being read. Do not re-run entrances on every dashboard visit: animate the first visit per session only, using `sessionStorage` inside try/catch.

**Cheap glows.** A glow is one static `radial-gradient` layer, soft by construction, with no `filter`. Fade it in with `opacity`, drift it once with `transform`, and never animate gradient stops or `background-position`. Chrome engineers note that blur cost grows with radius and area ([Chrome](https://developer.chrome.com/blog/animated-blur)). Stop all auto-running animation when `document.visibilityState === 'hidden'`. Add an in-app "Reduce motion / battery saver" toggle that sets `html.lite`, which hides the glow and the glass, for people who never set the OS preference.

**Reduced-motion strategy.** Write all non-trivial motion inside `@media (prefers-reduced-motion: no-preference)`. Add a safety-net `reduce` block at 1ms, not `none`, so `animationend` listeners still fire. Read the same query in JS for count-up, WAAPI and View Transitions. Under reduce, keep opacity and color crossfades of 160ms or less, since WCAG does not count those as motion animation, and remove all travel, scale, draw, count-up and drift.

```css
@media (prefers-reduced-motion:no-preference){
  .hero > *{animation:rise 500ms var(--ease-out) both}
  .hero > :nth-child(2){animation-delay:60ms} .hero > :nth-child(3){animation-delay:120ms}
  .hero > :nth-child(4){animation-delay:180ms} .hero > :nth-child(5){animation-delay:240ms}
  .glow{animation:glow-in 1200ms ease-out both, glow-drift 4500ms ease-in-out 200ms 1 both}
}
@keyframes rise{from{opacity:0;transform:translateY(12px)}}
@keyframes glow-in{from{opacity:0}}
@keyframes glow-drift{to{transform:translate(-2vmax,1.5vmax) scale(1.04)}}
html.lite .glow{animation:none}
@media (prefers-reduced-motion:reduce){
  *,*::before,*::after{animation-duration:1ms!important;animation-iteration-count:1!important;
    transition-duration:1ms!important;scroll-behavior:auto!important}
  ::view-transition-group(*),::view-transition-old(*),::view-transition-new(*){animation:none!important}
}
```

```js
// Scroll reveal: content stays visible if JS fails or reduced motion is set
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduce && 'IntersectionObserver' in window) {
  document.documentElement.classList.add('js-reveal');
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.querySelectorAll('[data-reveal-item]').forEach((k, i) => k.style.transitionDelay = Math.min(i, 3) * 60 + 'ms');
      e.target.classList.add('is-in'); io.unobserve(e.target);
    }
  }, { threshold: 0.15, rootMargin: '0px 0px -10% 0px' });
  document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el));
}
// Countdown: animate only the changed group, 240ms
function setPart(el, value) {
  if (el.textContent === String(value)) return;
  el.textContent = value;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  el.animate([{opacity:0,transform:'translateY(4px)'},{opacity:1,transform:'none'}],
             {duration:240,easing:'cubic-bezier(0.25,1,0.5,1)'});
}
// Setup to dashboard: View Transition with instant fallback
function go(renderNext){
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!document.startViewTransition || reduce){ renderNext(); focusHeading(); return; }
  document.startViewTransition(renderNext).finished.finally(focusHeading);
}
```

The count-up should expose only its final value to assistive tech. The notes warn that `aria-label` on a plain span is not reliably announced, so use a visually hidden span with the final value and `aria-hidden="true"` on the animated one. The SVG line draw sets `stroke-dasharray` and `stroke-dashoffset` from `getTotalLength()`, transitions to 0 over 900ms with `cubic-bezier(0.2,0,0,1)`, and clears the inline styles on `transitionend`. The grid-rows expand, segmented thumb, checkbox tick and button press snippets are in the motion notes under `research_notes/ColdClock palette header and motion/motion.md`.

**Browser support (late 2026).** Same-document View Transitions are Baseline since 16 Oct 2025 ([web.dev](https://web.dev/blog/same-document-view-transitions-are-now-baseline-newly-available)), so use `startViewTransition` with the instant fallback. `@starting-style` and `allow-discrete` are Baseline since August 2024 ([web.dev](https://web.dev/blog/baseline-entry-animations)). Scroll-driven animations reached Baseline only on 27 Oct 2026 with Firefox 159 ([InfoQ](https://infoq.com/news/2026/12/firefox-159-scroll-animations)), so use IntersectionObserver instead. Cross-document transitions do not work on Samsung Internet ([caniuse](https://caniuse.com/cross-document-view-transitions)).

## Fonts, references and accessibility carried forward

**Font.** The earlier research chose **Inter v4 variable with the optical-size axis**. It is OFL 1.1, safe to commit publicly with `OFL.txt` alongside, about **72.9 KB** for the Latin opsz subset, and has a real 300 weight, `tnum`, and Spanish coverage ([rsms.me/inter](https://rsms.me/inter/); [Fontsource](https://api.fontsource.org/v1/fonts/inter)). The runner-up is Geist (OFL, 29.4 KB, no optical sizes) ([vercel/geist-font](https://github.com/vercel/geist-font)). The user's brief says Inter, but the working tree shows the font files were just replaced by `geist-*.woff2` and `OFL.txt` modified, so confirm which family is intended before writing `@font-face`. Fontshare fonts (Satoshi, General Sans, Switzer) are ruled out by a license that forbids public repository distribution ([Fontshare](https://api.fontshare.com/v2/fonts/download/satoshi)). The weight rule is **300 only at 36px and up, 400 for anything people need to read, never 200**, with a 16px floor for meaningful text.

**References.** Oura and Eight Sleep set the tone (cream surfaces, weight-300 display, pills, hairlines). Base Power is the closest domain match, and its "~4.2 hours" backup estimate is the nearest precedent for an honest countdown ([Base Power help](https://help.basepowercompany.com/en/articles/10196033)). Watch Duty shows an emergency product keeping alert colors apart from its brand. Weather Strip supplies the crossing-on-the-timeline idea. Hatch, Calm and Hello Weather supply the night-and-lamplight look. Tesla's app keeps local data visible under a "Limited Connectivity" banner ([Tesla](https://tesla.com/support/energy/powerwall/own/connecting-network)), which carries over to offline use. The earlier researchers found no live example of a well-designed countdown-to-threshold display, so that treatment is a synthesis.

**Accessibility.** Text is at least 4.5:1 and meaningful non-text boundaries at least 3:1 ([W3C 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html); [1.4.11](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)). Pills are 48px tall and circle buttons 52px, because a 24px circle fails the 24px target-size minimum ([W3C 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)). Use a two-color focus ring. The countdown's visible digits are `aria-hidden`, with a visually hidden sentence in a polite live region updated at most every 15 minutes. Never color the digits orange. Never show status by color alone. Add `prefers-contrast`, `forced-colors` and `prefers-reduced-transparency` handling with solid fallbacks that pass on their own.

## Conclusion

The user's request (gradients, glows, transitions, a better header) is compatible with the safety goals, but only if each effect is cheap and finite. Use one glow layer, one gradient hero and one glass element, each animated only by opacity or transform, once. The place where this look is most likely to fail is not the animation but the glass: below 72% tint the nav text drops under 4.5:1 over a warm glow, which is why the solid fallback matters.

Two decisions remain open. The font family needs confirming (Inter per the brief, Geist per the current working tree). The glow, glass and the amber watch-versus-accent collision need testing on a real phone at low brightness, since no screenshots were reviewed.

**Required edits to project rules.** Replace the "No gradients, no emoji, no big shadows" line in PLAN.md section 6 and the matching line in CLAUDE.md with: "Gradients are allowed only as (a) the night hero gradient, (b) radial glows with opacity at or below the peaks in the token list, and (c) never behind small text, on cards, or on buttons. No emoji, no big shadows, no generic icon cards. All animation uses only transform, opacity or color, only inside `prefers-reduced-motion: no-preference`, and never loops without an end or pause control." Also add the motion tokens and the status ladder to section 6, and note that the old "ink pill on light, orange only on hero" rule becomes "navy pill on light, amber pill on the night hero only".
