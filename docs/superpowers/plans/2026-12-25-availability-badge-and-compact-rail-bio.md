# Availability Badge and Compact Rail Bio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:writing-plans → superpowers:executing-plans (inline) to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Move "Available for new work" out of the sidebar into a pinned top-right badge in the content area with a fade-in + pulsing dot ring, and turn the stray `<small>` bio in the rail into a compact two-line clamped paragraph without breaking the rail height budget.

**Architecture:** Static HTML/CSS only. `index.html` moves the availability paragraph from `.rail-footer` into a `.availability-dock` as the first child of `<main class="reading-column">`, and replaces the rail `<small>` with `<p class="rail-bio-compact">`. `styles/main.css` gains the sticky dock/pill badge/ping animation styles, the compact bio styles, the raised short-height compaction threshold, and reduced-motion overrides.

**Tech Stack:** HTML5, CSS custom properties/grid/flex/sticky, `agent-browser` CLI against local `python -m http.server`.

## Global Constraints

- Spec: `docs/superpowers/specs/2026-12-25-availability-badge-and-compact-rail-bio-design.md`
- No new dependencies, no build step, no topbar; all 9 `href`/`data-section` values unchanged.
- No JavaScript changes required.
- Do not push. Local commits only.
- User's other uncommitted edits in `index.html` (hero intro, "Download Resume", "3+ years") and modified `assets/Hasanuzzaman_Priyam.pdf` must be left in the working tree, not staged. Stage only feature hunks.

---

### Task 1: Availability badge in the content area

**Files:**
- Modify: `index.html` (remove `.availability` from `.rail-footer`; insert `.availability-dock` as first child of `<main>`)
- Modify: `styles/main.css` (replace `.availability` rule with `.availability-dock`/`.availability-badge`, update `.status-dot`, add keyframes and reduced-motion override)

**Interfaces:**
- Consumes: existing `<main id="main-content" class="reading-column">`, `.rail-footer`, `.status-dot`, `--teal`, `--white`, `--line-strong`, `--shadow-strong`, `--ease`.
- Produces: `.availability-dock`, `.availability-badge`, `.status-dot::after`, `@keyframes statusPing`, `@keyframes availabilityIn` for Task 3 checks.

- [ ] **Step 1: Baseline check (expected to fail new behavior)**

```powershell
# run with local server started in the same command
$exe = 'C:\Users\CT\AppData\Roaming\npm\node_modules\agent-browser\bin\agent-browser-win32-x64.exe'
& $exe --session portfolio-rail set viewport 1440 900
& $exe --session portfolio-rail open http://127.0.0.1:8765/
& $exe --session portfolio-rail eval "(() => ({ inMain: !!document.querySelector('main .availability-badge, main .availability'), inRailFooter: !!document.querySelector('.rail-footer .availability') }))()"
```
Expected: `inMain: false`, `inRailFooter: true`.

- [ ] **Step 2: Edit `index.html`**

Remove from `.rail-footer`:
```html
<p class="availability"><span class="status-dot" aria-hidden="true"></span>Available for new work</p>
```
leaving `.rail-footer` containing only `.rail-location`.

Add as the first child of `<main id="main-content" class="reading-column">`, immediately before `<section id="top" ...>`:
```html
<div class="availability-dock">
    <p class="availability-badge"><span class="status-dot" aria-hidden="true"></span>Available for new work</p>
</div>
```

- [ ] **Step 3: Edit `styles/main.css`**

Replace the existing `.availability { ... }` rule (currently lines ~402-412) with:
```css
.availability-dock {
    position: sticky;
    top: 1rem;
    z-index: 20;
    display: flex;
    justify-content: flex-end;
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

Replace the existing `.status-dot { ... }` rule with:
```css
.status-dot {
    position: relative;
    flex: 0 0 auto;
    width: 0.55rem;
    height: 0.55rem;
    background: var(--teal);
    border: 2px solid var(--white);
    border-radius: 50%;
    box-shadow: 0 0 0 1px var(--teal);
}

.status-dot::after {
    position: absolute;
    inset: -3px;
    border: 1px solid var(--teal);
    border-radius: 50%;
    content: "";
    animation: statusPing 2400ms var(--ease) infinite;
}
```

Add near the existing keyframes block (after `@keyframes markerPulse`):
```css
@keyframes statusPing {
    0% { transform: scale(0.9); opacity: 0.75; }
    70%, 100% { transform: scale(2.6); opacity: 0; }
}

@keyframes availabilityIn {
    from { opacity: 0; transform: translateY(-8px); }
    to { opacity: 1; transform: translateY(0); }
}
```

Add inside `@media (prefers-reduced-motion: reduce)`:
```css
    .availability-badge,
    .status-dot::after {
        animation: none !important;
        opacity: 1 !important;
        transform: none !important;
    }
```

- [ ] **Step 4: Verify badge behavior in browser**

Write `C:\Users\CT\AppData\Local\Temp\opencode\rail-badge-check.ps1` that starts the python server via `Start-Process`, runs agent-browser checks, stops the server, and exits 0 only if all pass:
- 1440×900 top: `main .availability-badge` exists; `.rail-footer .availability` does not; `.availability-badge` right edge equals the right edge of `#top .hero-kicker` (within 1.5px); badge top is at reading-column content top (above hero text).
- Scroll to `#smartdesk`: badge rect top stays `≈ 1rem` (16px ± 2) from viewport top; right edge unchanged; badge stays inside the reading column horizontally.
- 390×844: badge visible; its rect does not intersect `.theme-toggle`; `document.documentElement.scrollWidth - clientWidth === 0`; after scrolling deep, badge top ≈ 16px.
- Animations: computed `animationName` on `.availability-badge` is `availabilityIn`, and on `.status-dot::after` is `statusPing` with `iterationCount: infinite`.
- Reduced motion: start a second agent-browser session or use `eval` with emulated media? (agent-browser supports `--reduced-motion` / emulate media; if unavailable, verify CSS override via a temp injected style test and note it) → badge/dot `animationName` is `none`, badge opacity 1.

- [ ] **Step 5: Commit (feature hunks only)**

Stage only the Task 1 hunks of `index.html` (excluding the hero-intro/"Download Resume"/"3+ years" hunks) plus `styles/main.css`; commit `Move availability badge to pinned top-right of content area`.

---

### Task 2: Compact rail bio and height thresholds

**Files:**
- Modify: `index.html` (replace `<small>…</small>` inside the rail with `<p class="rail-bio-compact">…</p>`)
- Modify: `styles/main.css` (add `.rail-bio-compact`, raise compaction threshold, hide bio in short-height compaction, mobile sizing check)

**Interfaces:**
- Consumes: Task 1's rail CSS state, `--graphite`, `--sans`.
- Produces: `.rail-bio-compact`, compaction breakpoint at `max-height: 700px` (tunable per measurement).

- [ ] **Step 1: Baseline check**

At 1280×660 open the page and confirm `.rail-bio-compact` is absent and the rail currently overflows from the unstyled `<small>`.

- [ ] **Step 2: Edit `index.html`**

Inside `.rail-top`, replace:
```html
<small>I architect scalable backend systems and secure RESTful APIs, with a strong focus on Laravel, database optimization, and building maintainable enterprise solutions.</small>
```
with:
```html
<p class="rail-bio-compact">I architect scalable backend systems and secure RESTful APIs, with a strong focus on Laravel, database optimization, and building maintainable enterprise solutions.</p>
```

- [ ] **Step 3: Edit `styles/main.css`**

Add after the `.email-link:hover` rule:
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

Change the short-height media query from `@media (max-height: 650px) and (min-width: 761px)` to:
```css
@media (max-height: 700px) and (min-width: 761px) {
```
and add inside it:
```css
    .rail-bio-compact {
        display: none;
    }
```
Then add a companion rule (after that block) for windows 651–700px tall where compaction applies and the bio should remain visible if measurement confirms it fits:
```css
@media (min-height: 651px) and (max-height: 700px) and (min-width: 761px) {
    .rail-bio-compact {
        display: -webkit-box;
    }
}
```
If measurements show 651–700px does not fit with the bio, simply keep the bio hidden for all `max-height: 700px` and record the ruling.

- [ ] **Step 4: Verify rail matrix and bio**

Write `C:\Users\CT\AppData\Local\Temp\opencode\rail-matrix-check.ps1` (same server start/stop pattern) asserting for every viewport in `1440x900, 1366x768, 1280x720, 1280x700, 1280x660, 1280x650, 1280x630, 1280x560, 1024x768, 1024x600, 390x844`:
- `.dossier-rail` `scrollHeight - clientHeight <= 0`; 9 links; 0 clipped links; 0 wide labels; footer text does not include the availability line.
- Bio: `getComputedStyle(.rail-bio-compact).display !== 'none'` at 1440×900, 1366×768, 1280×720, 390×844; its height ≈ 2 lines (≤ 40px) and it is visible; hidden at 1280×650 and below.
- Screenshot 1440×900 desktop and 390×844 mobile open-menu.

- [ ] **Step 5: Commit**

Commit `Add compact rail bio with short-viewport compaction` (only feature hunks; verify hero/user content hunks remain unstaged).

---

### Task 3: Full verification sweep and final review

**Files:**
- Test: reuse/update `rail-desktop-check.ps1`, `rail-mobile-check.ps1`, `rail-badge-check.ps1`, `rail-matrix-check.ps1`
- No source changes expected; fix regressions in place with rulings recorded in ledger.

- [ ] **Step 1:** Run all matrices (desktop >760px, mobile ≤760px, badge, reduced motion).
- [ ] **Step 2:** Scroll-spy + label sync (`smartdesk` → active + `[data-nav-current]`, back to top → Overview); theme toggle dark/light updates `data-theme` + `aria-pressed`; badge readable in both themes.
- [ ] **Step 3:** Mobile menu: closed by default with `.js`, opens to 9 links, link click closes + navigates, Escape closes + restores focus, resize to desktop resets, no-JS fallback shows grouped nav and hides toggle, no horizontal overflow. Baseline scripts may need viewport-open handling because of sticky scroll (avoid `wait --fn` stalls; add short `Start-Sleep -Milliseconds 400` after navigation).
- [ ] **Step 4:** Capture and view screenshots (desktop light at 1440×900 top + scrolled, desktop dark, mobile closed/open) with the read tool; check console errors are empty.
- [ ] **Step 5:** Final whole-branch self-review / subagent review; record rulings; confirm `git status` shows only user's content hunks uncommitted and nothing pushed.
