# Motion design for ColdClock: tasteful, calm, accessible motion in plain CSS/vanilla JS

Scope note: these notes answer the five key questions. The ColdClock motion spec (every animation, its trigger, property, duration, easing and stagger) and the copy-paste snippets are in the **Inferences** of section 1 ("ColdClock motion spec"). Everything in the spec is a synthesis built from the cited findings, not a quote from any single source.

## 1. What durations and easings do respected systems use?

### Takeaway
The respected systems agree on three points. Micro-interactions take 70–200 ms. Larger moves and entrances take 240–500 ms. Things entering use a decelerating (ease-out) curve and things leaving use an accelerating one. Calm, task-focused UI ("productive" in Carbon's terms) runs faster and flatter than marketing motion. Live premium sites (Stripe, Linear, Vercel) mostly use 150–300 ms ease-out-quart/expo curves for UI, and they save 0.8–1.6 s for one-off hero choreography.

### Cited Findings
**IBM Carbon** ([Carbon motion](https://carbondesignsystem.com/elements/motion/overview/))
- Carbon has two modes. *Productive* motion is "efficient and responsive … subtle enough to stay out of the way" and is for task work. *Expressive* motion is "lively and highly visible": "Reserve expressive motion for occasional, important moments."
- Easing curves:

  | Curve | Productive | Expressive |
  |---|---|---|
  | Standard (element on screen throughout) | `cubic-bezier(0.2, 0, 0.38, 0.9)` | `cubic-bezier(0.4, 0.14, 0.3, 1)` |
  | Entrance | `cubic-bezier(0, 0, 0.38, 0.9)` | `cubic-bezier(0, 0, 0.3, 1)` |
  | Exit | `cubic-bezier(0.2, 0, 1, 0.9)` | `cubic-bezier(0.4, 0.14, 1, 1)` |
- Durations: fast-01 **70 ms** (buttons, toggles), fast-02 **110 ms** (fades), moderate-01 **150 ms** (small expansions, short moves), moderate-02 **240 ms** (expansion, system communication, toasts), slow-01 **400 ms** (large expansions, important notifications), slow-02 **700 ms** (background dimming).
- Duration should grow with distance travelled or amount scaled. Carbon also says to "make sure similar messages can also be communicated statically."

**Material 3** (tokens taken from the official Android implementation docs, because the m3.material.io page did not render for the fetcher) ([material-components-android Motion.md](https://github.com/material-components/material-components-android/blob/master/docs/theming/Motion.md))
- Standard `cubic-bezier(0.2, 0, 0, 1)`, standard decelerate `(0, 0, 0, 1)`, standard accelerate `(0.3, 0, 1, 1)`.
- Emphasized decelerate `(0.05, 0.7, 0.1, 1)`, emphasized accelerate `(0.3, 0, 0.8, 0.15)`. "Emphasized" itself is a two-segment path and cannot be written as one cubic-bezier.
- Durations: short1–4 = **50/100/150/200 ms**, medium1–4 = **250/300/350/400 ms**, long1–4 = **450/500/550/600 ms**, extra-long1–4 = **700/800/900/1000 ms**.
- Spring tokens (damping/stiffness): fastSpatial 0.9/1400, defaultSpatial 0.9/700, slowSpatial 0.9/300, plus "effects" springs with damping 1 (no bounce) at 3800/1600/800.

**Apple HIG** ([Apple HIG Motion, JSON source](https://developer.apple.com/tutorials/data/design/human-interface-guidelines/motion.json))
- "Don't add motion for the sake of adding motion. Gratuitous or excessive animation can distract people and may make them feel disconnected or physically uncomfortable."
- "Make motion optional … avoid using it as the only way to communicate important information."
- "Aim for brevity and precision in feedback animations."
- "In apps, generally avoid adding motion to UI interactions that occur frequently."
- "Let people cancel motion … don't make people wait for an animation to complete before they can do anything."
- Apple gives no numeric durations on this page.

**Emil Kowalski** ([Great animations](https://emilkowal.ski/ui/great-animations))
- "Your animations should also usually be shorter than 300ms."
- `ease-out` is "the best type of easing" for responsive UI.
- "Never animate keyboard initiated actions."
- Animations must be interruptible, and CSS transitions (unlike keyframes) can reverse mid-flight.
- Animate `transform` and `opacity`, and respect `prefers-reduced-motion`.
- The article does not mention a specific press-scale value such as 0.97.

**Josh Comeau** ([CSS transitions](https://www.joshwcomeau.com/animation/css-transitions/))
- Easing: ease-out for entering, ease-in for exiting, ease-in-out for loops.
- Asymmetric hover: fast in (**125 ms**), relaxed out (**450 ms**). Think in "actions, not states."
- Avoid `transition: all`.
- Use `will-change: transform` only on elements that actually move, because it costs video memory on low-end devices.
- "Doom flicker" fix: put `:hover` on the parent and transform a child, so the hit area never moves.
- "Animation is like salt: too much of it spoils the dish."

**Live premium sites** (CSS downloaded from the live homepages on 2026-12-13; see section 4)
- Stripe's main token is `--ease: cubic-bezier(0.25,1,0.5,1)`, used 44 times.
- Linear uses `--ease-out-quad` at 150–160 ms for hover colors.
- Vercel uses `--default-transition-duration: .15s`, `--ease-out: cubic-bezier(0, 0, .2, 1)`, popovers at 200 ms and overlays at 300 ms with a 0.96 start scale.

### Inferences
- The consensus "calm product" envelope is 100–250 ms for feedback, about 400 ms for view or large changes, and under 1 s for any one-off reveal. Use ease-out (strong deceleration) to enter, a gentle accelerate to exit, and no overshoot or bounce. Vercel's `swift` curve overshoots to 1.1, which suits marketing popovers but is wrong for an emergency tool.
- Carbon's productive/expressive split maps directly onto ColdClock. The **landing page may be lightly "expressive"**: one hero entrance and one diagram draw. **The app is strictly "productive"**, and once the status is Warning or Act now it uses opacity and color changes only.

#### ColdClock motion spec (synthesis)

**Tokens**
```css
:root{
  /* easing */
  --ease-out:      cubic-bezier(0.25, 1, 0.5, 1);   /* enter / reveal (Stripe's --ease, ~easeOutQuart) */
  --ease-standard: cubic-bezier(0.2, 0, 0, 1);      /* on-screen state change (M3 standard) */
  --ease-in:       cubic-bezier(0.3, 0, 1, 1);      /* exit (M3 standard accelerate) */
  --ease-calm:     cubic-bezier(0.2, 0, 0.38, 0.9); /* app micro-UI (Carbon productive standard) */
  /* durations */
  --dur-instant: 100ms;  /* press, colour feedback (Carbon fast-01/02, M3 short2) */
  --dur-quick:   160ms;  /* hover, chip select, focus border (Linear/Vercel 150-160) */
  --dur-base:    240ms;  /* checkbox, segmented slide, status chip, expand (Carbon moderate-02) */
  --dur-slow:    400ms;  /* view change, scroll reveal (Carbon slow-01, M3 medium4) */
  --dur-draw:    900ms;  /* one-off chart/diagram stroke draw, count-up */
  --stagger:     60ms;   /* between siblings; cap at 4 items (max 240ms total offset) */
}
@media (prefers-reduced-motion: reduce){
  :root{ --dur-slow:160ms; --dur-draw:0ms; --stagger:0ms; } /* keep fades short; kill travel (see section 3) */
}
```

**(1) Landing page**

| Element | Trigger | Property | Duration | Easing | Delay / stagger |
|---|---|---|---|---|---|
| Hero eyebrow, H1, sub, CTA row, mini widget | Page load (CSS only, no JS gate) | `opacity 0→1`, `translateY(12px→0)` | 500 ms | `--ease-out` | 0 / 60 / 120 / 180 / 240 ms. Everything readable by about 750 ms |
| Peach glow layer | Page load | `opacity 0→1` | 1200 ms | `ease-out` | 0 |
| Glow drift | After fade-in | `transform: translate()` by ≤3vmax and `scale(1→1.04)` on the glow layer only | **One pass of 4.5 s, then stop** (keeps it under the 5 s limit in WCAG 2.2.2). If you want it endless, add a visible Pause control, slow it to a 40 s+ cycle, and stop it when `document.hidden` | `ease-in-out` | 200 ms |
| Section blocks ("How it works" steps, stat cards) | IntersectionObserver, 15% visible, once | `opacity`, `translateY(16px→0)` | 400 ms | `--ease-out` | 60 ms per sibling, max 4 |
| Statistic numbers | Enter viewport, once | Text count-up via rAF; `tabular-nums` avoids width jitter | 900 ms | easeOutCubic in JS | Starts with its card's reveal. Use only numbers from PLAN.md section 1; the final value is in the DOM for screen readers |
| Cooling-curve diagram | Enter viewport, once | SVG `stroke-dashoffset` draw of the indoor line | 900 ms | `--ease-standard` | Then the 64°F threshold line fades in (opacity, 240 ms, +100 ms), then the crossing dot and label (opacity + `scale(.6→1)`, 240 ms, `--ease-out`) |
| Mini countdown widget | Minute rollover (`setInterval` aligned to the minute) | Changed digit group only: `opacity` crossfade plus `translateY(4px→0)` | 240 ms | `--ease-out` | None. **No seconds, no pulsing "live" dot.** A static dot or a 3-iteration pulse that then stops |
| Nav pill | Scroll past hero | `background-color`/`opacity` of a solid layer (no backdrop-filter animation) | 160 ms | `--ease-calm` | None |

**(2) App interactions**

| Element | Trigger | Property | Duration | Easing | Notes |
|---|---|---|---|---|---|
| Button hover (pointer:fine only) | `:hover` | `background-color` | 160 ms in, 240 ms out | `--ease-calm` | Wrap in `@media (hover:hover)` so touch phones don't get stuck hover |
| Button press | `:active` | `transform: scale(0.97)` | 100 ms down, 160 ms release | `--ease-out` | Press scale is a common convention, not sourced. Keep it ≥0.96. No ripple |
| Chips | Select | `background-color`, `color`, `border-color`; check icon `opacity` | 160 ms | `--ease-calm` | Change the label and icon too, not just color |
| Segmented control | Select | Sliding thumb: `transform: translateX()` of one absolutely positioned indicator | 240 ms | `--ease-standard` | Keyboard arrows move it instantly (Emil: never animate keyboard actions). Set `transition:none` while a `.kbd` flag is set |
| Stepper (−/+) | Click | Value: no animation (instant) | 0 | – | Button gets the press scale. A frequent action, so per Apple HIG it gets no motion |
| Checkbox | Check | Box `background-color` 100 ms, then SVG check `stroke-dashoffset` draw | 100 + 200 ms | `--ease-out` | Uncheck is instant |
| Input focus | `:focus-visible` | `border-color` 100 ms. The **outline ring appears instantly** | 100 ms | `--ease-calm` | Focus must never lag |
| Setup → dashboard | Submit | View Transition: root crossfade, with the new view rising 8px | 300 ms (old out 150 ms `--ease-in`, new in 300 ms `--ease-out`) | see snippet | Fallback: instant swap plus `focus()` on the new H1 |
| Countdown "5 h 17 min" | Minute changes (≤1/min) | Only the changed number: `opacity` crossfade (+`translateY(-4px)` out / `4px→0` in) | 240 ms | `--ease-out` | Visible digits are `aria-hidden`. The SR sentence is in a separate polite live region updated ≤ every 15 min (earlier report) and is never animated |
| Status chip level change | Level changes | `background-color`, `color`, `border-color`, icon `opacity` swap | 400 ms | `--ease-standard` | One change, no flashing, no shake. On Warning/Act now, reorder cards via View Transition (300 ms) or instantly under reduced motion |
| Act-now band | Enters Act now | `opacity 0→1` only | 240 ms | `--ease-out` | No slide-down, no pulse. Focus or announce once (`role="alert"`) |
| Temperature chart | First render only | Indoor line `stroke-dashoffset` draw. Outdoor and threshold lines fade (opacity 240 ms) | 900 ms | `--ease-standard` | Later data refreshes: **no redraw**, swap the path instantly or crossfade 160 ms. Skip the draw if status ≥ Warning |
| Plan item complete | Check | Tick (as checkbox). Strike line: `::after` `transform: scaleX(0→1)`, `transform-origin:left`. Text `color` → `--muted` | 240 ms | `--ease-out` | Then the next item expands: `grid-template-rows: 0fr→1fr` | 
| Plan "next" item expand | After completion | `grid-template-rows 0fr→1fr` + `opacity` | 240 ms | `--ease-standard` | Avoids `height:auto`; `interpolate-size` is Chromium-only (section 5) |
| Toast/confirmation ("Saved") | Event | `opacity` + `translateY(8px→0)`, exit `opacity` | 240 ms in, 150 ms out | `--ease-out` / `--ease-in` | Auto-hide ≥ 6 s, or keep it until dismissed |

**(3) Do NOT animate**
- Seconds on any countdown, a ticking clock, or a count-up/spin of the dashboard countdown. It is an honest estimate, not a slot machine.
- Anything that loops forever without a pause control: pulsing dots, breathing glows, marquees, shimmer skeletons (WCAG 2.2.2).
- Parallax, scroll-jacking, horizontal decorative movement tied to vertical scroll, zoom-in heroes (WCAG 2.3.3 vestibular triggers).
- `filter: blur()`, `backdrop-filter`, `box-shadow`, `height`, `top/left`, `width`. Never use `transition: all`.
- Error states. Use no shake or wobble; show the red text and icon instantly.
- Celebrations (confetti, bounce, overshoot) on plan completion or setup finish. Act-now must never feel playful.
- Keyboard-driven or high-frequency actions (stepper value, arrow keys in the segmented control, tab focus).
- The aria-live text, the act-now band position, and any reflow of content the user is reading.
- Flashing anywhere (WCAG 2.3.1, three flashes).
- Re-running entrance animations on every dashboard visit. Animate the first visit per session only (`sessionStorage`, wrapped in try/catch).

**Snippets**

Hero entrance plus global reduced-motion strategy (opt-in: motion only applies under `no-preference`, the same pattern Linear and Stripe use live):
```css
@media (prefers-reduced-motion: no-preference){
  .hero > *{animation:rise 500ms var(--ease-out) both;}
  .hero > :nth-child(2){animation-delay:60ms}
  .hero > :nth-child(3){animation-delay:120ms}
  .hero > :nth-child(4){animation-delay:180ms}
  .hero > :nth-child(5){animation-delay:240ms}
  .glow{animation:glow-in 1200ms ease-out both, glow-drift 4500ms ease-in-out 200ms 1 both;}
}
@keyframes rise{from{opacity:0;transform:translateY(12px)}}
@keyframes glow-in{from{opacity:0}}
@keyframes glow-drift{to{transform:translate(-2vmax,1.5vmax) scale(1.04)}}
html.lite .glow{animation:none}                 /* battery-saver from earlier report */
@media (prefers-reduced-motion: reduce){        /* safety net for anything missed */
  *,*::before,*::after{animation-duration:1ms!important;animation-iteration-count:1!important;
    transition-duration:1ms!important;scroll-behavior:auto!important}
}
```
Use 1 ms rather than `none` so `animationend`/`transitionend` listeners still fire.

Scroll reveal (IntersectionObserver; content stays visible if JS fails or reduced motion is set):
```js
// reveal.js — adds .is-in once; no-op under reduced motion or without IO support
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduce && 'IntersectionObserver' in window) {
  document.documentElement.classList.add('js-reveal');
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      const kids = e.target.querySelectorAll('[data-reveal-item]');
      kids.forEach((k, i) => k.style.transitionDelay = Math.min(i, 3) * 60 + 'ms');
      e.target.classList.add('is-in');
      io.unobserve(e.target);
    }
  }, { threshold: 0.15, rootMargin: '0px 0px -10% 0px' });
  document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el));
}
```
```css
.js-reveal [data-reveal-item], .js-reveal [data-reveal]:not(:has([data-reveal-item])){
  opacity:0; transform:translateY(16px);
  transition:opacity 400ms var(--ease-out), transform 400ms var(--ease-out);}
.js-reveal .is-in [data-reveal-item], .js-reveal [data-reveal].is-in{opacity:1; transform:none;}
```

Number count-up (rAF, accessible, reduced-motion aware):
```js
function countUp(el, to, { dur = 900, decimals = 0 } = {}) {
  const fmt = (n) => n.toLocaleString(document.documentElement.lang, {
    minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  el.setAttribute('aria-label', fmt(to));          // SR reads final value once
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { el.textContent = fmt(to); return; }
  const t0 = performance.now(), ease = (t) => 1 - Math.pow(1 - t, 3); // easeOutCubic
  const step = (now) => {
    const t = Math.min((now - t0) / dur, 1);
    el.textContent = fmt(to * ease(t));
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
// CSS: .stat-value{font-variant-numeric:tabular-nums}
```
Note: `aria-label` on a plain span is not reliably announced. A sturdier pattern is a visually hidden span holding the final value, with the animated span set to `aria-hidden="true"`.

SVG line draw (chart or cooling curve; plays on the first render only):
```js
function drawLine(path, dur = 900) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const len = path.getTotalLength();
  path.style.strokeDasharray = len;
  path.style.strokeDashoffset = len;
  path.getBoundingClientRect();                     // commit start state
  path.style.transition = `stroke-dashoffset ${dur}ms cubic-bezier(0.2,0,0,1)`;
  path.style.strokeDashoffset = 0;
  path.addEventListener('transitionend', () => {   // clean up so the dashed threshold line etc. are unaffected
    path.style.strokeDasharray = path.style.strokeDashoffset = path.style.transition = '';
  }, { once: true });
}
```
Use `vector-effect: non-scaling-stroke` with care. If the SVG scales, `getTotalLength()` is in user units, which is still correct for `stroke-dashoffset`.

Checkbox tick:
```css
.check svg path{stroke-dasharray:24;stroke-dashoffset:24;transition:stroke-dashoffset 200ms var(--ease-out) 100ms}
.check input:checked + svg path{stroke-dashoffset:0}
.check input:not(:checked) + svg path{transition:none}   /* uncheck is instant */
```

Countdown digit change (only the group that changed animates):
```js
function setPart(el, value) {               // el = <span class="cd-num" aria-hidden="true">
  if (el.textContent === String(value)) return;
  el.textContent = value;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  el.animate([{ opacity: 0, transform: 'translateY(4px)' }, { opacity: 1, transform: 'none' }],
             { duration: 240, easing: 'cubic-bezier(0.25,1,0.5,1)' });
}
```

View change setup → dashboard (View Transitions with fallback):
```js
function go(renderNext) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!document.startViewTransition || reduce) { renderNext(); focusHeading(); return; }
  const vt = document.startViewTransition(renderNext);
  vt.finished.finally(focusHeading);
}
function focusHeading(){ const h = document.querySelector('main h1'); h?.setAttribute('tabindex','-1'); h?.focus(); }
```
```css
::view-transition-old(root){animation:150ms cubic-bezier(0.3,0,1,1) both vt-out}
::view-transition-new(root){animation:300ms cubic-bezier(0.25,1,0.5,1) both vt-in}
@keyframes vt-out{to{opacity:0}}
@keyframes vt-in{from{opacity:0;transform:translateY(8px)}}
.status-card{view-transition-name:status-card}   /* lets it glide when reordered on escalation */
@media (prefers-reduced-motion: reduce){::view-transition-group(*),::view-transition-old(*),::view-transition-new(*){animation:none!important}}
```

Plan item expand without `height:auto`:
```css
.plan-body{display:grid;grid-template-rows:0fr;transition:grid-template-rows 240ms var(--ease-standard)}
.plan-item[aria-expanded="true"] .plan-body{grid-template-rows:1fr}
.plan-body > *{overflow:hidden;min-height:0}
```

Segmented control thumb:
```css
.seg{position:relative}
.seg-thumb{position:absolute;inset-block:4px;inline-size:calc((100% - 8px)/var(--n));
  transform:translateX(calc(var(--i) * 100%));transition:transform 240ms var(--ease-standard)}
.seg.kbd .seg-thumb{transition:none}
```

Button press:
```css
.btn{transition:background-color 240ms var(--ease-calm), transform 160ms var(--ease-out)}
@media (hover:hover){.btn:hover{transition-duration:160ms,160ms}}
.btn:active{transform:scale(.97);transition-duration:100ms}
```

### Gaps
- m3.material.io and Apple's HIG HTML pages did not render for the fetcher. M3 values come from Google's Android implementation docs. Apple quotes come from Apple's JSON doc source, which was verified.
- Fluent 2, Rauno Freiberg's interfaces essays and animations.dev were not fetched (tool budget), so no Fluent token values are given.
- Emil Kowalski's article gives no specific cubic-bezier or press-scale numbers. The 0.97 press scale is a convention, not a sourced value.

## 2. Which properties are cheap vs expensive on low-end phones and battery; how to animate glows cheaply?

### Takeaway
Animate only `transform` and `opacity`, which run on the compositor. Blurs, shadows, `filter` and layout properties cost repaint and layout on every frame. Build a glow as a pre-blurred radial-gradient layer that never changes, and animate only its `opacity` and `transform`.

### Cited Findings
- "Restrict animations to `opacity` and `transform` to keep animations on the compositing stage." In web.dev's test, animating `top`/`left` dropped 50% of frames versus 1% with `transform`. "Anything that involves a blur (like a shadow, for example) takes longer to paint than drawing a red box." — [web.dev animations guide](https://web.dev/articles/animations-guide)
- On `will-change`: "Use the `will-change` property sparingly, and only if you encounter a performance issue". Add it from JS just before a change and remove it after. — [web.dev](https://web.dev/articles/animations-guide)
- `will-change` "consumes video memory," which matters on low-end devices, so don't apply it broadly. Avoid animating `height` and `transition: all`. — [Josh Comeau](https://www.joshwcomeau.com/animation/css-transitions/)
- Blur cost grows with radius and area, and animated blur is "very slow" (cited in the earlier ColdClock report) — [Chrome for Developers](https://developer.chrome.com/blog/animated-blur)
- Emil Kowalski: CSS/WAAPI animations of transform and opacity stay smooth even when the main thread is busy — [emilkowal.ski](https://emilkowal.ski/ui/great-animations)

### Inferences
- **Glow recipe:** one `position:fixed` layer with a static `radial-gradient` (soft by construction, no `filter`). Fade it in once with `opacity` and drift it once with `transform`. Never animate gradient stops, `background-position` (repaints), `filter: blur` or `box-shadow`.
- **Shadow hover:** if a card ever needs a hover lift, put the shadow on a `::after` and animate that pseudo-element's `opacity`, not `box-shadow`. ColdClock cards are flat by design, so mostly skip this.
- **Battery:** stop all auto-running animation when `document.visibilityState === 'hidden'` and under `html.lite`. Run JS counters once per minute, not per frame. `setInterval` aligned to the minute boundary beats a rAF loop for the countdown. Color transitions (`background-color`) repaint, but they are tiny one-shot changes and acceptable.
- The SVG `stroke-dashoffset` draw repaints the path each frame. It is fine for one 900 ms run on a small chart, but should not loop.

### Gaps
- No measured battery-cost figures (mAh per animation) were found for web animations on low-end Android.
- The Battery Status API was not researched. It is Chromium-only from memory and unverified, so a manual "lite" toggle is the reliable route.

## 3. Accessibility: WCAG 2.3.3, 2.2.2, vestibular triggers, prefers-reduced-motion, aria-live

### Takeaway
Under WCAG, opacity and color changes are not "motion animation," but movement, scaling and parallax are. So the safe reduced-motion strategy is to remove travel and scale and keep short crossfades. Anything that moves on its own for more than 5 seconds next to other content needs a pause/stop/hide control (Level A), so ColdClock's glow drift should be a one-shot of under 5 s.

### Cited Findings
- **2.3.3 Animation from Interactions (AAA):** "Motion animation triggered by interaction can be disabled, unless the animation is essential." Motion animation is "addition of steps between conditions to create the illusion of movement." The glossary says color, opacity and blur changes are not motion animation, but an erratum removes the blur exclusion. Named triggers: parallax, and decorative elements moving horizontally during vertical scroll. Sufficient techniques: C39 (CSS `prefers-reduced-motion`) and SCR40 (JS). — [W3C Understanding 2.3.3](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html)
- Scrolling that brings new content into view is user-controlled and allowed. Added non-essential animation during scrolling must be possible to turn off. — [W3C 2.3.3](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html)
- **2.2.2 Pause, Stop, Hide (Level A):** moving, blinking or scrolling content that "(1) starts automatically, (2) lasts more than five seconds, and (3) is presented in parallel with other content" needs a pause, stop or hide mechanism. "Five seconds was chosen because it is long enough to get a user's attention." Auto-updating content has no 5-second exception. — [W3C Understanding 2.2.2](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html)
- Apple: "Avoid showing objects that oscillate in a sustained way … around 0.2 Hz" (people are very sensitive to it). Avoid motion in peripheral vision. This is visionOS guidance, but the principle transfers. — [Apple HIG Motion](https://developer.apple.com/tutorials/data/design/human-interface-guidelines/motion.json)
- Apple: "Make motion optional … avoid using it as the only way to communicate important information." — [Apple HIG](https://developer.apple.com/tutorials/data/design/human-interface-guidelines/motion.json)
- Carbon: "Make sure similar messages can also be communicated statically." — [Carbon](https://carbondesignsystem.com/elements/motion/overview/)
- Josh Comeau's pattern is a `reduce` override (`transition:none`). Linear, Stripe and Vercel use the opposite opt-in pattern, `@media (prefers-reduced-motion: no-preference){…}`, as seen in their live CSS (section 4). — [Josh Comeau](https://www.joshwcomeau.com/animation/css-transitions/)

### Inferences
- **ColdClock strategy:**
  1. Write all non-trivial motion inside `@media (prefers-reduced-motion: no-preference)`.
  2. Keep a `reduce` catch-all at 1 ms.
  3. Read the same query in JS (`matchMedia`) for the rAF count-up, WAAPI and View Transitions, and listen for `change` events.
  4. Under reduce, keep ≤160 ms opacity and color crossfades, which WCAG does not count as motion and Apple recommends as the replacement. Remove all translate, scale, draw, count-up and drift.
  5. Add an in-app "Reduce motion / battery saver" toggle (`html.lite`) for users who never set the OS preference. That is technique "Gx", a user preference.
- **Glow drift:** an infinite drift would trigger 2.2.2. Run it once for 4.5 s, or provide a Pause control. If it ever loops, make it far slower than 0.2 Hz (a 40 s+ cycle is 0.025 Hz) and pause it when the tab is hidden.
- **aria-live:** keep the visual countdown `aria-hidden` and animate only that. The polite live sentence is plain text, updated at most every 15 minutes, and never animated or rewritten per frame. Count-up numbers must expose only their final value to assistive tech. Status escalation uses `role="alert"` once. The visual change is a color/opacity swap, never a flash (WCAG 2.3.1).
- **Never animate keyboard focus.** Show the focus ring instantly.

### Gaps
- The WAI page does not list scaling or zoom by name as vestibular triggers. Treating them as triggers is the common practitioner reading (and Apple's Reduce Motion guidance), not text in 2.3.3.
- No research specific to stressed older adults and animation was found within budget.

## 4. Which real live sites have exemplary subtle motion?

### Takeaway
Stripe, Linear and Vercel were verified live on 2026-12-13 by downloading their homepage CSS and extracting motion values. All three use short ease-out UI transitions (150–300 ms), save longer choreography for one-off hero moments, and wrap decorative motion in `prefers-reduced-motion: no-preference`. These are static CSS readings. Nobody watched the animations play.

### Cited Findings
- **Stripe** ([stripe.com](https://stripe.com/), live CSS):
  - Global `--ease: cubic-bezier(0.25,1,0.5,1)` (44 uses). Other curves: `(.33,1,.68,1)`, `(.16,1,.3,1)`, `(.4,0,.2,1)`.
  - Card hover `--card-duration:800ms` with `--card-ease: cubic-bezier(0.165,0.84,0.44,1)`.
  - `--hds-toggle-tabs-duration:220ms`, `--hds-accordion-duration:0.36s` with `cubic-bezier(0.65,0.05,0.36,1)`, `--graphic-reveal-duration:300ms`, outline/fill transitions `.3s cubic-bezier(.25,1,.5,1)`.
  - Hover lifts are gated by `@media (prefers-reduced-motion:no-preference) and (pointer:fine) and (hover:hover)` (e.g., `transform:translateY(8px)`).
  - Fade-ins at `.5s cubic-bezier(.33,1,.68,1)`.
  - Some duration tokens are set to `0s` in alternate rules (`--navigation-duration-slow:0s`, `--case-study-carousel-hover-duration:0s`), likely the reduced-motion or no-hover variants (inferred, context not inspected).
- **Linear** ([linear.app](https://linear.app/), live CSS):
  - UI hover transitions `background-color .15s var(--ease-out-quad)` and `160ms var(--ease-out-quad)`. Panel transform `.4s cubic-bezier(.165,.84,.44,1)`.
  - Hero choreography is longer and runs once: `--ui-duration:0.8s`, `--rise-duration:1.6s`, `--frame-duration:0.6s`, `--ui-ease: cubic-bezier(0.455,0.03,0.515,0.955)`.
  - The intro background animates 1.5 s with a 1.3 s delay. A "shine" reveal uses `cubic-bezier(.42,0,.58,1)`.
  - All of these sit inside `@media (prefers-reduced-motion:no-preference)`, as does `scroll-behavior:smooth`.
  - Looping decorative animations (a 200 s linear "trip" loop, a 12 s infinite lens) are also gated by `no-preference`.
- **Vercel** ([vercel.com](https://vercel.com/), live CSS):
  - `--default-transition-duration:.15s`, `--ease-out: cubic-bezier(0,0,.2,1)`, `--ease-in: cubic-bezier(.4,0,1,1)`, `--ease-in-out: cubic-bezier(.4,0,.2,1)`.
  - Design-system tokens `--ds-motion-popover-duration:.2s`, `--ds-motion-overlay-duration:.3s`, `--ds-motion-overlay-scale:.96`, and `--ds-motion-timing-swift: cubic-bezier(.175,.885,.32,1.1)` (overshoot).
  - Sheet-like transforms `.5s cubic-bezier(.32,.72,0,1)`.
  - 30 `prefers-reduced-motion` rules. These include `interpolate-size:allow-keywords` only under `no-preference`, and `stroke-dashoffset` transitions on focus-visible icons.
  - Has marquees at 26 s and 50 s.

### Inferences
- What ColdClock can borrow:
  - Stripe's `cubic-bezier(0.25,1,0.5,1)` as the single enter curve.
  - Linear's 150–160 ms hover color changes.
  - Vercel's 200/300 ms popover/overlay pair and 0.96 start scale, for any ColdClock sheet or dialog.
  - The habit all three share of opting decorative motion in with `no-preference` and gating hover motion on `(hover:hover) and (pointer:fine)`.
- What to leave: Linear's 1.3–1.6 s hero choreography (too slow for an emergency landing page; cap at about 750 ms total), Vercel's overshoot "swift" curve, and both sites' infinite marquees and loops (2.2.2 risk, battery).

### Gaps
- Behavior was inferred from CSS. No screen recordings or visual inspection were done.
- The meditation-app (night sky) and smart-home references from the user were not identified or inspected.
- Framer's site and Rauno Freiberg's site were not inspected (budget).

## 5. Browser support (late 2026) for View Transitions, scroll-driven animations, @starting-style, interpolate-size / allow-discrete

### Takeaway
Same-document View Transitions, `@starting-style` and `transition-behavior: allow-discrete` are Baseline and safe with progressive enhancement. Cross-document View Transitions reach about 90% of users but not Samsung Internet. Scroll-driven animations became Baseline only on 27 Oct 2026 (Firefox 159), so they are still too new to rely on. `interpolate-size` is Chromium-only. ColdClock should use `startViewTransition` with an instant fallback, IntersectionObserver instead of `animation-timeline`, and the `grid-template-rows` trick instead of `interpolate-size`.

### Cited Findings
- **Same-document View Transitions:** Baseline Newly available on 16 Oct 2025 with Firefox 144. Firefox's first implementation lacked view-transition *types*. — [web.dev](https://web.dev/blog/same-document-view-transitions-are-now-baseline-newly-available); [Chrome: View transitions in 2025](https://developer.chrome.com/blog/view-transitions-in-2025)
- **Cross-document View Transitions** (`@view-transition{navigation:auto}`): Chrome/Edge 126+, Safari and iOS Safari 18.2+, Firefox 162+ (partial in 144–161), **Samsung Internet not supported**. Global usage 89.89%. — [caniuse](https://caniuse.com/cross-document-view-transitions)
- **Scroll-driven animations:**
  - Chrome/Edge 115+ (July 2023), Safari 26 (Sept 2025).
  - Firefox 159 enabled `animation-timeline`, `scroll()` and `view()` by default on 27 Oct 2026, and MDN moved them to Baseline newly available that day.
  - Caveats: declare `animation-timeline` after the `animation` shorthand, and Firefox needs a non-zero `animation-duration`. Gate with `@supports (animation-timeline: scroll())`.
  - `animation-range` support in Firefox 159 was not confirmed by the article.
  - Source: [InfoQ](https://infoq.com/news/2026/12/firefox-159-scroll-animations). An older caniuse snapshot listing Firefox ≤155 as unsupported is consistent with this timeline ([caniuse](https://caniuse.com/wf-scroll-driven-animations)).
- **@starting-style and transition-behavior: allow-discrete:** Baseline Newly available in August 2024 with Firefox 129 (Chrome/Edge 117, Safari 17.4 per web.dev; one localized page lists different versions). MDN marks `transition-behavior` Baseline 2024. — [web.dev Baseline entry animations](https://web.dev/blog/baseline-entry-animations); [MDN transition-behavior](https://developer.mozilla.org/docs/Web/CSS/transition-behavior)
- **interpolate-size:** Chrome/Edge 129+, Samsung 28+. Safari stable not supported (Technology Preview only). Firefox not supported. Global usage 74.26%. — [caniuse](https://caniuse.com/mdn-css_properties_interpolate-size)

### Inferences
- **View Transitions:** if ColdClock's setup → dashboard switch happens inside one page, use the `document.startViewTransition` snippet with an `if (!document.startViewTransition)` instant fallback. If it is separate HTML pages, `@view-transition{navigation:auto}` is a harmless enhancement: Samsung users get a normal navigation.
- **Scroll-driven animations:** they became Baseline only six weeks before today, and older Firefox/Samsung versions in the wild lack them. Use IntersectionObserver reveals, which are universally supported. Optionally layer `animation-timeline: view()` behind `@supports` later.
- **@starting-style:** safe for toasts, the act-now band fade and `<dialog>` entry (`opacity` from 0). Browsers without it just show the element instantly, which is an acceptable fallback.
- **interpolate-size:** use `grid-template-rows: 0fr → 1fr` for expanding plan items. It works everywhere and needs no `height:auto` interpolation. `interpolate-size: allow-keywords` can be added as a Chromium nicety (Vercel does this under `no-preference`).

### Gaps
- No primary Mozilla release-notes page was fetched for Firefox 159. The scroll-driven claim relies on InfoQ plus the MDN status it reports.
- Exact Safari/Firefox support for view-transition *types* (`:active-view-transition-type`) in late 2026 was not verified. Avoid relying on types.
