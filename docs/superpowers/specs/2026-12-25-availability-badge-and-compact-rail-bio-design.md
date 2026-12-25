# Availability Badge and Compact Rail Bio — Design

**Date:** 2026-12-25
**Branch:** `plan/compact-grouped-rail` (local only; never push without asking)

## Problem

"Available for new work" currently lives in `.rail-footer` inside the sidebar and is hidden on mobile. The request is to surface it at the top-right of the main content area, outside the sidebar, with a small animation. In addition, an uncommitted edit placed a `<small>` bio line inside the rail between the email link and the Sections toggle; it renders as an unstyled ~85px block and breaks the compact rail height budget.

## Approved decisions

- Placement: pinned at the top-right of the content column (fixed within the content area while scrolling), not the sidebar, not a full topbar.
- Animation: one-time fade/slide-in on load plus a slow expanding "radar" ring on the teal status dot; fully disabled under `prefers-reduced-motion`.
- Bio: keep the sentence in the rail, styled as a compact two-line clamped paragraph; hide it in short-height compaction so all 9 section links stay visible without rail scroll.

## Design

### 1. Availability badge

Markup:

- Remove `<p class="availability">…</p>` from `.rail-footer`; the footer keeps only `.rail-location` (desktop only, as today).
- As the first child of `<main class="reading-column">`, before `<section id="top">`:

```html
<div class="availability-dock">
    <p class="availability-badge"><span class="status-dot" aria-hidden="true"></span>Available for new work</p>
</div>
```

Approach: a zero-height sticky dock inside the reading column.

```css
.availability-dock {
    position: sticky;
    top: 1rem;
    z-index: 20;
    display: flex;
    justify-content: flex-end;
    align-items: flex-start;
    height: 0;
    pointer-events: none;
}

.availability-badge {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    margin: 0;
    padding: 0.44rem 0.85rem;
    background: var(--white);
    border: 1px solid var(--line-strong);
    border-radius: 999px;
    box-shadow: var(--shadow-strong);
    color: var(--ink);
    font-family: var(--sans);
    font-size: 0.76rem;
    font-weight: 700;
    line-height: 1.2;
    white-space: nowrap;
    pointer-events: auto;
    animation: availabilityIn 600ms var(--ease) 200ms both;
}
```

- The dock spans the reading-column content box, so the badge's right edge aligns with the content column's right edge at every viewport width.
- Because it sticks within the reading column (which spans the whole page), it stays pinned at `top: 1rem` while scrolling.
- On mobile (≤760px) it sits at the top-right of the content below the rail and pins to the viewport top only after the rail has scrolled away, so it never covers the rail's theme toggle.
- `.availability-dock` uses `align-items: flex-start` so the zero-height flex line never squashes the badge's padding.
- At narrow desktop widths (761–840px) the hero adds `padding-top: 2.6rem` so the hero kicker clears the pinned badge, mirroring the mobile clearance.
- Uses existing CSS variables; dark theme follows automatically.
- Static informational text, no live region; dot is `aria-hidden`.

Motion:

```css
.status-dot {
    position: relative;
    flex: 0 0 auto;
    /* existing size/color rules unchanged */
}

.status-dot::after {
    position: absolute;
    inset: -3px;
    border: 1px solid var(--teal);
    border-radius: 50%;
    content: "";
    animation: statusPing 2400ms var(--ease) infinite;
}

@keyframes statusPing {
    0% { transform: scale(0.9); opacity: 0.75; }
    70%, 100% { transform: scale(2.6); opacity: 0; }
}

@keyframes availabilityIn {
    from { opacity: 0; transform: translateY(-8px); }
    to { opacity: 1; transform: translateY(0); }
}
```

In `@media (prefers-reduced-motion: reduce)`:

```css
.availability-badge,
.status-dot::after {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
}
```

### 2. Compact rail bio

Replace the stray `<small>` with:

```html
<p class="rail-bio-compact">I architect scalable backend systems and secure RESTful APIs, with a strong focus on Laravel, database optimization, and building maintainable enterprise solutions.</p>
```

CSS (placed with the rail styles):

```css
.rail-bio-compact {
    display: -webkit-box;
    max-width: 36ch;
    margin: 0.55rem 0 0;
    overflow: hidden;
    color: var(--graphite);
    font-family: var(--sans);
    font-size: 0.72rem;
    line-height: 1.5;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    line-clamp: 2;
}
```

Height budget:

- Raise the short-height compaction media query from `(max-height: 650px)` to `(max-height: 700px)` (both `min-width: 761px`).
- Hide `.rail-bio-compact` in compaction at `(max-height: 650px) and (min-width: 761px)` so short windows keep all 9 links visible without scroll; 660–700px windows use compaction with the bio shown if measurements confirm fit.
- Exact thresholds may be tuned during browser verification as long as: all 9 links visible with zero rail overflow at 1440×900, 1366×768, 1280×720, 1280×700, 1280×660, 1280×650, 1280×630, 1280×560, 1024×768, 1024×600; bio visible at 1440×900, 1366×768, 1280×720 and mobile 390×844.
- Mobile shows the compact bio under the email link.

## Constraints

- No new dependencies, no build step, no topbar, no changes to the 9 section `href`/`data-section` values, scroll-spy or theme script.
- No push. Local commits only.
- The user's other uncommitted content edits in `index.html` (hero intro text, "Download Resume", "3+ years") and the pre-existing modified `assets/Hasanuzzaman_Priyam.pdf` are untouched; only feature hunks are staged/committed.

## Verification

Real browser (agent-browser against local http.server):

- Badge exists in `main`, absent from `.rail-footer`; `.rail-footer` shows location only on desktop.
- At 1440×900 and 1366×768: badge right edge aligns with the hero content right edge; after scrolling deep, badge top ≈ 1rem from viewport top and right edge unchanged; badge stays within the content column.
- Mobile 390×844: badge visible at top-right of content below rail, does not overlap `.theme-toggle`, no horizontal overflow; pins after scrolling.
- Animation: `.availability-badge` and `.status-dot::after` have running animations normally; with reduced-motion emulation, both report `animation-name: none` and badge opacity 1.
- Rail matrix: zero overflow, 9 links, 0 clipped, 0 wide labels at listed viewports; `rail-bio-compact` height ≈ 2 lines when shown.
- Scroll-spy still updates `aria-current` + `[data-nav-current]`; theme toggle still works in light/dark; console errors empty.
