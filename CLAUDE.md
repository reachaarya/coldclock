# ColdClock: instructions for Claude Code

Read `PLAN.md` fully before doing anything. It is the source of truth.

## How to work
- Work on **one checkpoint at a time** (PLAN.md section 3). Before starting, say which checkpoint you're on and list the steps.
- When the checkpoint's "Done when" list is met: run `npm test`, summarize what changed, append an entry to `AI-LOG.md`, and **stop and wait** for approval. Don't start the next checkpoint on your own.
- Don't add features, pages, frameworks, build tools, or npm dependencies that PLAN.md doesn't list. If something seems missing, ask.
- Keep `js/model.js`, `js/estimate.js`, `js/plan.js`, `js/checkin.js` pure: no DOM, no fetch, no `Date.now()` inside (pass time in).
- Use relative paths only (`./css/...`), because the site is served from `/coldclock/` on GitHub Pages.
- Every user-visible word goes in `js/strings/en.js` and `js/strings/es.js`. No hard-coded text in HTML or JS.
- Follow the design rules in PLAN.md section 6 exactly. Gradients are allowed only as (a) the night hero gradient, (b) radial glows with opacity at or below the peaks in the token list, and (c) never behind small text, on cards, or on buttons. No emoji, no big shadows, no generic icon cards. All animation uses only transform, opacity or color, only inside `prefers-reduced-motion: no-preference`, and never loops without an end or pause control.
- Never invent statistics, testimonials, or sources. Only use numbers from PLAN.md section 1.
- Wrap all `localStorage` access in try/catch.
- After changing code, run `npm test`. Don't say something works unless you ran it.

## Explaining for the human
The human has to explain this project to judges. When you write something non-obvious (the math, the chart, the service worker), add a short plain-English comment at the top of the file explaining what it does and why, and mention it in `AI-LOG.md`.

## Commits
One commit per finished step, message like `cp4: forecast fetch + countdown`. Tag each approved checkpoint (`git tag cp4`).
