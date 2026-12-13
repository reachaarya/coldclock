# AI log

What AI wrote vs. what I wrote or decided. I use this to write the AI disclosure for Devpost in my own words.

## Checkpoint 0: Repo setup (Dec 13, 2026)
- Claude Code wrote: the folder skeleton, `package.json`, README stub, LICENSE, `.gitignore`. It also created the GitHub repo and pushed.
- I wrote / changed by hand: _(fill in)_
- Decisions I made: plain HTML/CSS/JS with no framework; GitHub Pages hosting; MIT license.
- What I learned: _(fill in)_

## Checkpoint 1: Design system + static mockups (Dec 13, 2026)
- Claude Code wrote:
  - `css/tokens.css`, `base.css`, `components.css` from PLAN.md section 6 (colors, type scale, spacing, buttons, inputs, chips, status strip, countdown block, plan items).
  - `css/landing.css`, `app.css`, `print.css` (page layouts, chart styles, print rules for the safety card).
  - Static mockups with fake data: `mockups/landing.html`, `setup.html`, `dashboard.html` (switch levels with `?level=calm|watch|warning|act`), `card.html`.
  - `assets/icon.svg` and the PNG exports (192, 512, maskable 512), plus `assets/og-image.png`, rendered with headless Chrome.
  - First it used Public Sans and IBM Plex Mono, then Geist. I rejected both looks, so it switched to **Inter** (one variable woff2, 73 KB, OFL license in `assets/fonts/OFL.txt`). One font for words and numbers, so temperatures and times no longer look like a different font from the text.
- Redesign ("Winter Night"), after I asked for more research:
  - Claude ran deep research (`reports/ColdClock visual design inspiration.md`, `reports/ColdClock palette header and motion.md`, notes in `research_notes/`) on real sites, color palettes, headers and motion. It checked every text color against WCAG AA with a script.
  - Idea: "a lit window on a cold night". Warm colors (cream, amber, the indoor chart line) mean home and heat. Cold colors (navy night, frost blues, the outdoor line) mean outside and danger. The landing page opens on a night-sky hero with the demo countdown glowing in it like a window. The rest of the site is calm and light.
  - Headers: the landing page has a floating dark-glass pill that turns solid when you scroll. The app has a plain sticky bar with the status strip (Calm / Watch / Warning / Act now) stuck under it, so the level is always visible.
  - Motion (`mockups/motion.js`, CSS in `landing.css` / `app.css`): the hero rises in once, sections fade up once when you scroll to them, the stats count up, and the chart lines "draw" themselves. Only transform, opacity and color animate. People who turn on "reduce motion" get no movement, and nothing loops forever.
  - Second pass (I said the app pages didn't match the landing page): every page now uses the same glass pill header and opens on the same night panel with the window glow and rooftops. The dashboard puts the countdown itself in the night and makes the "Leave by" card the lit window. Setup got a 7-step progress bar that fills amber as you answer, and a floating night "Start my countdown" dock. Moving between pages uses a View Transition so the header stays put and the night panel morphs instead of a hard cut. Shared pieces moved to `components.css`.
  - Third pass (my feedback): the plan became a timeline instead of a stack of pink/orange boxes, the "Leave by" button color now follows the level (navy, orange, then a solid red card with a cream button at Act now), and the setup button bar no longer floats over the questions.
  - Rules changed on purpose: PLAN.md section 6 and CLAUDE.md now allow gradients (only the night hero and soft glows) and this motion. Before, they said "no gradients" and "one motion only".
- How the mockup chart was made: the dashboard chart isn't hand-drawn. Claude wrote a small throwaway script that runs the real cooling formula from PLAN 8.5 (τ = 50 h, heat at 71°F, power out at 2:10 PM, demo freeze forecast) and writes out the SVG. So the curve, the shaded range and the "5 h 17 min / 9:25 PM" numbers in the mockup agree with each other.
- Layout choices worth knowing:
  - On a phone, the dashboard is one column in the wireframe order (countdown, leave-by, plan, then chart). On desktop (1024px and wider) it's two columns, with the countdown and chart on the wider left side. The same HTML does both, using CSS `display: contents` and `order`.
  - The chart's viewBox is 720 wide, so on a phone it shrinks to about half size. To keep labels readable there, the CSS makes chart text bigger and hides every other time label below 600px.
- I wrote / changed by hand: _(fill in)_
- Decisions I made: _(fill in: did you approve the look? anything you changed?)_
- What I learned: _(fill in)_
