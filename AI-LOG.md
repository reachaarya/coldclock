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
  - It downloaded Public Sans and IBM Plex Mono (woff2, Latin subset, about 75 KB total) into `assets/fonts/`, with their licenses in `OFL.txt`.
- How the mockup chart was made: the dashboard chart isn't hand-drawn. Claude wrote a small throwaway script that runs the real cooling formula from PLAN 8.5 (τ = 50 h, heat at 71°F, power out at 2:10 PM, demo freeze forecast) and writes out the SVG. So the curve, the shaded range and the "5 h 17 min / 9:25 PM" numbers in the mockup agree with each other.
- Layout choices worth knowing:
  - On a phone, the dashboard is one column in the wireframe order (countdown, leave-by, plan, then chart). On desktop (1024px and wider) it's two columns. The same HTML does both, using CSS `display: contents` and `order`.
  - The chart's viewBox is 720 wide, so on a phone it shrinks to about half size. To keep labels readable there, the CSS makes chart text bigger and hides every other time label below 600px.
- I wrote / changed by hand: _(fill in)_
- Decisions I made: _(fill in: did you approve the look? anything you changed?)_
- What I learned: _(fill in)_
