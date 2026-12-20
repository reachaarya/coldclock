# ColdClock header / top navigation patterns

Method note: the homepage HTML of each site below was downloaded with curl on 2026-12-13 (all returned HTTP 200 except calm.com, which returned 403 to automated fetches and was not inspected). The header markup was extracted, and the linked and inline CSS was parsed for the header's class rules. Values are quoted from that CSS. No screenshots were taken, so rendered appearance (exact blur look, colors over real photos) is unverified. Tailwind class names in markup are read with Tailwind defaults (h-14 = 56px, max-w-7xl = 80rem/1280px, px-4 = 16px, rounded-full = 9999px), which is an inference from the class names.

## Which live sites have excellent headers in this style, and what are their exact specs?

### Takeaway
Six real patterns cover everything the user likes: (1) Craft's floating glass pill, (2) Eight Sleep's floating dark glass bar that snaps to a solid full-width bar on scroll, (3) Granola's transparent-then-white pill (no blur at all), (4) Linear's transparent header that gains a 20px-blur tinted background and hairline on scroll, (5) Base Power's transparent-over-photo bar at 53/69px, and (6) Apple's 44px compact global nav. Nothing.tech shows how to put an announcement strip inside a floating header. All of them keep the header at 52-72px, and none of the floating ones exceed ~920px wide on desktop.

### Cited Findings

**Pattern A: floating glass pill (Craft, craft.do)**
- Header is `position:fixed`, `top:24px` (mobile) / `32px` (md+), height 52px inner row (`h-[52px]`, `py-2 pr-2 pl-4`), inline `border-radius:26px` (= half its height, i.e. a true pill), classes `glass-background glass-button-shadow glass-border-3xl backdrop-blur-xs` — [craft.do](https://www.craft.do/)
- Width rule `.navigation-width{width:calc(100% - 48px)}` on mobile, then `width:calc(100% - 96px);max-width:850px`, then `max-width:920px` on large screens — [craft.do CSS](https://www.craft.do/)
- **Craft has a wider variant for long-word languages**: `.navigation-width-wide-language{max-width:950px}` then `1020px` — directly relevant to Spanish labels, which run longer than English — [craft.do CSS](https://www.craft.do/)
- Shadow: `0 12px 12px 2px #0000001a, 0 2px 4px -1px #0000000f` (`.glass-button-shadow`) — [craft.do CSS](https://www.craft.do/)
- Glass edge: a `::before` 1px masked gradient border `linear-gradient(#ffffffa3 40%, #fff0 75% 95%, #ffffffa3 100%)` (a specular rim highlight, not a flat border) — [craft.do CSS](https://www.craft.do/)
- Blur is `backdrop-blur-xs` (Tailwind's smallest blur token; exact px value not resolved from the CSS) and the fill is `var(--navbar-gradient)` (value not resolved) — [craft.do CSS](https://www.craft.do/)
- Banner handling: the header's `top` moves down when a promo banner exists, using a pure-CSS `:has()` rule: `[:root:has([data-promo-banner])_&]:top-[64px]` (mobile) / `top-[72px]` (md+) — [craft.do](https://www.craft.do/)
- Links: 16px (`text-[16px]`), gap 16-20px, focus ring `ring-[2px] ring-white rounded-full`; links hidden below md (mobile collapses to logo + menu button) — [craft.do](https://www.craft.do/)

**Pattern B: floating dark glass that snaps to a solid bar on scroll (Eight Sleep, eightsleep.com)**
- Floating state: `margin-top:2rem; width:calc(100% - 4rem); max-width:calc(1440px + 4rem); border-radius:10px; background-color:rgba(255,255,255,.3); backdrop-filter:blur(10px)` — [eightsleep.com CSS](https://www.eightsleep.com/)
- Dark variant over dark hero: `background-color:rgba(0,0,0,.5); backdrop-filter:blur(20px)` — [eightsleep.com CSS](https://www.eightsleep.com/)
- Scrolled state: `border-radius:0; width:100%; max-width:100%; background-color:#fff; margin-top:0` — glass disappears and becomes an opaque full-width bar — [eightsleep.com CSS](https://www.eightsleep.com/)
- Transition: `border-radius .3s, margin .3s, background-color .3s, width .3s, max-width .3s ease-in-out` — [eightsleep.com CSS](https://www.eightsleep.com/)
- Inline height `70px`; links are white text over the hero (`DesktopHeaderNav_white_text`) — [eightsleep.com](https://www.eightsleep.com/)
- A promo bar (`#6F0F21` background, `#E6BE8C` ink) sits **inside** the same sliding header container, above the nav row — [eightsleep.com](https://www.eightsleep.com/)
- Skip links are the first children of the header ("Main Content", "Footer", "Accessibility Statement"); hidden off-screen at `left:-999px` and shown on focus as a white 15px-radius pill, 16-18px text — [eightsleep.com CSS](https://www.eightsleep.com/)

**Pattern C: transparent row that becomes a white pill on scroll, no blur (Granola, granola.ai)**
- `.navbar-header{position:fixed; inset-inline:0; top:0}` then `top:.5rem` (8px) at larger breakpoint; inner container `max-w-7xl px-4 md:px-10` — [granola.ai](https://www.granola.ai/)
- Pill row: `h-14` (56px); `border:.5px solid #0000; border-radius:9999px; --pill-overhang:.5rem` (the pill extends 8px beyond the content column so text aligns with the page grid) — [granola.ai CSS](https://www.granola.ai/)
- On scroll (`[data-scrolled=true]`): `background-color:#fff; border-color:var(--color-stroke); box-shadow:0 1px 2px #0000000a, 0 6px 20px #0000000f`, transition `background-color .3s ease-out, border-color .3s ease-out, box-shadow .3s ease-out` — [granola.ai CSS](https://www.granola.ai/)
- **No backdrop-filter at all**: the scrolled pill is opaque white. Mobile (<md) uses a full-width bar (radius 0, bottom hairline) instead of the pill — [granola.ai CSS](https://www.granola.ai/)
- Links: 16px (`text-base`), weight 400, `tracking-[0.01em]`, `px-3 py-1.5 rounded-full`, hover fill `oats-neutral-100` — [granola.ai](https://www.granola.ai/)

**Pattern D: transparent header that gains a tinted blur + hairline on scroll (Linear, linear.app)**
- `--header-height:64px` / `72px` (breakpoint dependent); `--header-blur:20px`; `backdrop-filter:blur(var(--header-blur))` — [linear.app CSS](https://linear.app/)
- Background: `linear-gradient(180deg, var(--header-bg) 0%, color-mix(in oklab, var(--header-bg) 100%, transparent 5%) 100%)` with a 1px bottom border — [linear.app CSS](https://linear.app/)
- Transparent until scroll: `[data-transparent-header] .header{--header-border:transparent;--header-bg:transparent}`; when `html[data-scrolled]`: dark `--header-border:#ffffff14; --header-bg:var(--color-bg-primary)`, light `--header-border:#00000014; --header-bg:#fffc` (white at 80%) — [linear.app CSS](https://linear.app/)
- Max width `calc(1344px + outer-padding*2)`, outer padding 10/16/28/46px by breakpoint — [linear.app CSS](https://linear.app/)
- Links: `height:32px; padding:0 12px; font-size:var(--text-mini-size); color:var(--color-text-tertiary)`; hover/active becomes primary text with a "glass" chip background `#ffffff14` (dark) / `#00000014` (light) — [linear.app CSS](https://linear.app/)
- Mobile: nav items carry `hide-tablet`; a separate mobile menu trigger item shows instead; the header border shows when the mobile menu is open — [linear.app](https://linear.app/)

**Pattern E: transparent over a dark photo hero (Base Power, basepowercompany.com)**
- `<nav class="fixed top-0 left-0 right-0 z-50 bg-transparent transition-[background-color] duration-300">`; inner `max-w-page mx-auto px-4 md:px-8 h-[53px] md:h-[69px]` — [basepowercompany.com](https://www.basepowercompany.com/)
- Logo is 54px wide (`w-[54px]`) inside a `min-h-11` (44px) tap area — [basepowercompany.com](https://www.basepowercompany.com/)
- Links: `text-body-lg font-medium px-3.5 py-2 rounded`, white text (`text-text-inverse`), hover `bg-white/10`, focus `outline-2 outline-offset-2`; links hidden below `lg` — [basepowercompany.com](https://www.basepowercompany.com/)
- The hero photo carries its own scrim (from earlier report: `linear-gradient(to bottom, rgba(0,0,0,.64) 0%, transparent 40%, ...)`), which is what makes white header text legible without glass — [basepowercompany.com](https://www.basepowercompany.com/)

**Pattern F: compact opaque-ish global bar (Apple, apple.com)**
- `#globalnav{--r-globalnav-height:44px; --r-globalnav-font-size:17px; --r-globalnav-color:rgba(0,0,0,.8); height:48px; max-height:44px; backdrop-filter:var(--globalnav-backdrop-filter)}`; on the small-screen breakpoint `--r-globalnav-height:48px; max-height:none` — [apple.com CSS](https://www.apple.com/)
- Background `rgba(250,250,252,.92)` (92% opaque, so the blur barely shows and contrast is near-solid) — [apple.com CSS](https://www.apple.com/)
- `lang="en-US"` is set on the nav element itself — [apple.com](https://www.apple.com/)

**Other verified headers (supporting)**
- Oura: `sticky top-0 min-h-[90px]`; the glass layer `rounded-lg bg-sandstone-500/10 backdrop-blur-[2rem]` starts at `opacity:0` (appears only on scroll); logo `w-16 lg:w-20` (64/80px); links 16px weight 400 in pills `px-6 py-3` — [ouraring.com](https://ouraring.com/)
- Nothing: floating header `fixed top-0 pt-2 px-2`, centered column `max-w-[45rem]` (720px), `gap-1/2` between an **announcement bar (`rounded bg-accent-yellow`, mono uppercase text)** and the nav row; nav row `frost-white-80` = `background: white / .8; backdrop-filter: blur(45px)` — [nothing.tech](https://nothing.tech/)
- Vercel: `sticky top-0 h-(--header-height)` with `--header-height:64px`; `bg-transparent`, and on `[data-scrolled]` `bg-background-200` plus `shadow-[0_1px_0_0_var(--ds-gray-alpha-400)]` (a hairline drawn with a shadow) — [vercel.com](https://vercel.com/)
- Rivian: header is a rounded floating card: `max-w-[var(--consumer-ui-navbar-max-width)] rounded-micro border-[0.1px] border-border/50 bg-background shadow-nav`, 3-column grid `grid-cols-[1fr_auto_1fr]` (logo left, centered link list, actions right), links in `rounded-full` chips (token values not resolved) — [rivian.com](https://rivian.com/)
- Headspace: 32×32 logo image left — [headspace.com](https://www.headspace.com/)
- Teenage Engineering: separate desktop and mobile headers; mobile header is just a checkout icon and a menu toggle, both with `sr-only` text labels — [teenage.engineering](https://teenage.engineering/)
- Watch Duty (emergency domain): a standard Webflow navbar (`navbar_component w-nav`, `data-collapse="medium"`, `role="banner"`), logo left, dropdowns — functional, not distinctive — [watchduty.org](https://www.watchduty.org/)
- Calm: homepage returned 403 to automated fetch; not inspected — [calm.com](https://www.calm.com/)

### Inferences
- Floating pills are consistently 52-56px tall with radius = height/2, inset 8-32px from the top, and capped at ~720-920px wide (Nothing 720, Craft 850-920). Full-width bars are 44-72px.
- Three of the premium sites avoid glass when it matters for legibility: Granola uses no blur at all, Eight Sleep drops the glass to solid white once scrolled, Apple runs 92% opacity. Glass is used only over the hero. This matches ColdClock's battery constraint: one `backdrop-filter` on one small element, only while over the hero.
- Craft's "wide-language" width class is direct precedent for sizing the pill for Spanish (labels about 20-30% longer).
- The common "gain background on scroll" trigger can be done with an IntersectionObserver on a sentinel at the top of the hero, setting `data-scrolled` on `<html>` (Linear's and Granola's attribute pattern), so no scroll listener runs.

### Gaps
- Exact values for Craft's `--navbar-gradient` and `--blur-xs`, Rivian's navbar tokens, and Apple's `--globalnav-backdrop-filter` were not resolved from the CSS.
- Raycast, Framer, Stripe, Mercury, Notion, Superhuman, Pitch and Family were downloaded but their header CSS was not extracted (time budget). Their markup shows conventional logo-left / links / CTA-right layouts; Pitch's nav starts `background-color:rgba(39,15,97,0)` (transparent) over its hero.
- No screenshots, so how each glass actually looks over its photo is unverified.

## Best language-switcher design for EN/ES

### Takeaway
For exactly two fully translated languages, USWDS's "two languages" variant is the right model: one button/link showing the *other* language's name in that language ("Español" on English pages, "English" on Spanish pages), marked with `lang`. Avoid "EN/ES" codes alone and avoid flags.

### Cited Findings
- USWDS has three variants: **two languages** (use when "Two languages are available" with equivalent content), **three or more** (dropdown), and **unstyled** link-style (for "Limited space" or secondary navigation, "as long as the navigation remains visible on desktop and mobile") — [USWDS Language selector](https://designsystem.digital.gov/components/language-selector/)
- Pages must set `<html lang="en">` (WCAG H57) and "Language links should contain a span element with the lang attribute" (H58), e.g. `<span lang="es">` — [USWDS Language selector](https://designsystem.digital.gov/components/language-selector/)
- USWDS's in-header example uses a small button (`usa-button--small`); its tests passed WCAG 2.1 AA (10 pass, 2 pass with exceptions) — [USWDS Language selector](https://designsystem.digital.gov/components/language-selector/)
- Use language names in their own language ("Deutsch", not "German"); flags represent countries, not languages, so don't use them; a globe/translate icon can help but should be paired with text; avoid shorthand codes like "EN"/"DE" because browsers' auto-translate can mangle them — [Smashing Magazine](https://www.smashingmagazine.com/2022/05/designing-better-language-selector/)
- Users expect the selector top-right in the header and repeated in the footer; never auto-redirect by IP/browser language without a manual override — [Smashing Magazine](https://www.smashingmagazine.com/2022/05/designing-better-language-selector/)
- Apple sets `lang="en-US"` on its global nav element — [apple.com](https://www.apple.com/)

### Inferences
- The user's reference shows an "EN ⌄" dropdown; for two languages that adds a click and uses a code. A better fit: a small pill (36px visible, 44px+ hit area) reading "Español" with a globe icon, `lang="es"`, `hreflang`/`aria` not needed for a same-page toggle beyond a clear name. If a segmented "EN | ES" look is wanted for aesthetics, render it as two buttons with `aria-pressed`, with visible full names on wider screens and `lang` on each label; keep "English"/"Español" as accessible names.
- Because the toggle must stay usable during an emergency, it should not be hidden in the mobile menu; keep it visible in the bar (USWDS's "remains visible on desktop and mobile").

### Gaps
- No usability study found comparing a two-option segmented toggle vs a single "other language" link specifically for Spanish-speaking users.

## Accessibility for floating/glass/sticky headers

### Takeaway
Sticky headers must not fully hide focused elements (WCAG 2.4.11, AA); fix with `scroll-padding-top` equal to header height. NN/g recommends an opaque, small header and minimal animation, which argues for glass only over the hero.

### Cited Findings
- SC 2.4.11 Focus Not Obscured (Minimum, AA): a focused component must not be entirely hidden by author content; "Typical types of content that can overlap focused items are sticky footers, sticky headers, and non-modal dialogs." Sufficient technique C43: CSS `scroll-padding`; failure F110: a sticky header/footer completely hiding focused elements — [W3C Understanding 2.4.11](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html)
- NN/g: sticky header should be the smallest size that still gives readable text (~16pt) and tappable targets (min 1cm×1cm); 13:1 content-to-chrome is "a reasonable space tradeoff", 2:1 is excessive — [NN/g Sticky Headers](https://www.nngroup.com/articles/sticky-headers/)
- NN/g: the header "must be an opaque color, different from the background of main content areas"; translucent headers reduce contrast — [NN/g Sticky Headers](https://www.nngroup.com/articles/sticky-headers/)
- NN/g: "In general, it's best to not use animation at all"; partially persistent (hide-on-scroll-down) headers should reappear after a few px of upward scroll with a ~300-400ms slide — [NN/g Sticky Headers](https://www.nngroup.com/articles/sticky-headers/)
- NN/g: glass is "best when utilized sparingly" over simple backgrounds — [NN/g Glassmorphism](https://www.nngroup.com/articles/glassmorphism/) (from earlier ColdClock report)
- Earlier ColdClock report computed: white text on dark glass `#0B1020` at 50-70% gives 7.94-12.09:1, but white at 12% over an orange glow gives only 2.62:1, so glass must be a dark tint with a solid fallback; `prefers-reduced-transparency` is not Baseline — [ColdClock visual design inspiration report](file:///C:/Hackathon/Winterfest/reports/ColdClock%20visual%20design%20inspiration.md); [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-transparency)
- Skip links as the first focusable header children, revealed on focus (Eight Sleep) — [eightsleep.com](https://www.eightsleep.com/)
- Live examples of accessible mobile menu triggers: Notion `<button aria-controls aria-expanded="false" aria-label="Open navigation">`; Teenage Engineering icon buttons with `sr-only` text; GOV.UK menu toggle with `aria-controls`, `aria-expanded`, and swapping `data-text-for-show/hide` labels — [notion.com](https://www.notion.com/); [teenage.engineering](https://teenage.engineering/); [gov.uk](https://www.gov.uk/)

### Inferences
- Add `html{scroll-padding-top: calc(var(--header-h) + var(--strip-h) + 8px)}` so tabbing through the setup form never lands under the header or status strip.
- A floating pill over a stone/greige page with text behind it is the risky case; use glass only on the landing hero (dark photo), and go opaque (like Eight Sleep/Granola) once scrolled or on the app page.

### Gaps
- No primary source found measuring battery cost of a single small `backdrop-filter`; Chrome engineers note blur cost scales with radius and area (earlier report), so keep it to one element and ≤14px.

## How apps do compact mobile headers with a status/alert bar

### Takeaway
Live sites put the banner either inside the floating header container above the nav row (Eight Sleep, Nothing) or offset the header below it with CSS (Craft's `:has()` rule). For an app dashboard, a full-width status strip directly under a compact 56px opaque bar, both sticky together, is the safest pattern; GOV.UK/USWDS rules govern the strip's semantics.

### Cited Findings
- Eight Sleep: promo bar is the first child of the same sliding header block, so header + bar move as one unit — [eightsleep.com](https://www.eightsleep.com/)
- Nothing: announcement bar and nav are siblings in one fixed column with 4-8px gap; the bar has a visible `:focus-visible` outline and `motion-reduce:whitespace-normal` (no marquee when reduced motion) — [nothing.tech](https://nothing.tech/)
- Craft: when `[data-promo-banner]` exists anywhere, the floating header's `top` changes from 24/32px to 64/72px — [craft.do](https://www.craft.do/)
- USWDS: alerts lead with the type word, don't rely on color/icon alone; `role="alert"` only for messages needing immediate attention (from earlier report) — [USWDS Alert](https://designsystem.digital.gov/components/alert/)
- Tesla energy app keeps a "Limited Connectivity" banner while showing local data (from earlier report) — [Tesla](https://tesla.com/support/energy/powerwall/own/connecting-network)
- Material 3 top app bar spec page could not be read (fetch returned only the title) — [m3.material.io](https://m3.material.io/components/app-bars/specs)

### Inferences (recommendation for ColdClock)

**Landing header (index.html): floating dark pill over the night hero**
- Fixed, `top:16px` (mobile) / `24px` (≥768px); width `calc(100% - 32px)`, `max-width:880px` (Craft-style; leave room for Spanish), height 56px, `border-radius:999px`, padding `0 8px 0 16px`.
- Background `rgba(11,16,32,.55)` + `backdrop-filter:blur(14px)` only inside `@supports`; fallback `rgba(11,16,32,.72)`; `prefers-reduced-transparency` / battery-saver -> `#11162A`. 1px rim `rgba(255,255,255,.14)`. Shadow `0 8px 32px rgba(0,0,0,.18)` or none.
- Left: 24px clock icon + "ColdClock" wordmark at 17px weight 500, white. Center (≥900px only): 2-3 anchor links ("How it works", "Safety card") 15-16px weight 400, `#B8BCC8`, hover white with `rgba(255,255,255,.08)` chip (Linear pattern). Right: language pill + CTA.
- Language pill: 36px tall ghost pill, globe icon + "Español" (`lang="es"`), `border:1px solid rgba(255,255,255,.24)`, 14-15px. CTA: 40px orange pill `#C2410C` with white text (5.18:1) "Open the app"/"Abrir la app".
- On scroll past hero (IntersectionObserver sentinel -> `html[data-scrolled]`): drop the blur, become an opaque `#11162A` pill (or Eight Sleep-style full-width solid bar). No hide-on-scroll.
- Mobile 390px: pill = logo + language pill ("ES" visually with accessible name "Español", or globe + "Español" if it fits) + CTA; center links move to a two-thin-line menu button (44×44, `aria-expanded`, `aria-controls`) opening a full-screen sheet. Keep the language toggle outside the menu.

**App header (app.html, dashboard): compact opaque bar + status strip**
- Sticky full-width bar, height 56px, `background:var(--bg)` `#F2F0ED` (opaque, per NN/g), bottom hairline `#D6D3D1`, content max-width matching the dashboard column (e.g. 960px) with 16px side padding. No glass.
- Left: icon + wordmark (20-24px icon, 16-17px wordmark, links to landing). Right: "Edit my info" as a 40px secondary pill (`border:1.5px solid #8A837B`, ink text) with a pencil icon; at 390px it can shrink to a 44×44 circle icon button with visible-on-desktop text and `aria-label`. Then the language pill (ink-outline version).
- Status strip directly beneath, part of the same sticky container: full width, 40-44px, left 4px colored bar + icon + level word first ("Calm", "Watch", "Warning", "Act now" / "Calma", "Vigilancia", "Advertencia", "Actúe ya") + one-line message. Calm/Watch: tint background with text-safe color; Warning/Act now: solid fill with white text (tokens from the palette report). `role="status"` on level change; `role="alert"` only on the transition to Act now. Never animate or flash.
- Set `html{scroll-padding-top:calc(56px + 44px + 8px)}` for WCAG 2.4.11. Include a skip link as the first focusable element.
- Print: hide header, keep status as plain bordered text (per earlier report print CSS).

### Gaps
- No inspected live web app (as opposed to marketing site) showing a compact header plus a severity status strip; Watch Duty's and Tesla's in-app headers are native-app only and could not be inspected. The app recommendation is a synthesis.
