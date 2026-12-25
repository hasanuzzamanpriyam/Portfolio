# Compact Grouped Dossier Rail — Design Specification

> **Status:** Approved
> **Date:** 2026-12-25
> **Scope:** Navigation and identity layout inside the left dossier rail, plus a mobile section menu
> **Files:** `index.html`, `styles/main.css`, `script.js`

---

## 1. Goal

The portfolio now has 9 sections. The sticky 100vh rail stacks the brand mark, portrait,
eyebrow, name, email, role, long bio, 9 nav links, and a three-line footer, so the nav
overflows and needs its own scrollbar. Goal: make every section link visible at a glance on
a normal laptop without scrolling the rail, and give mobile a proper section menu — while
keeping the existing "Engineering Dossier" identity.

**Non-goals:** No topbar, no section/content rewrites, no new dependencies, no build step,
no changes to theme, scroll-spy thresholds, or reveal animations.

---

## 2. Rail Markup (target structure)

```html
<aside class="dossier-rail" aria-label="Portfolio identity">
    <div class="rail-top">
        <div class="rail-head">
            <a class="rail-mark" href="#top" aria-label="Back to top">
                <span class="mark-glyph" aria-hidden="true">HP</span>
                <span class="mark-label">Engineering dossier</span>
            </a>
            <button class="theme-toggle" type="button" aria-label="Switch to dark mode"
                aria-pressed="false" title="Toggle theme"><!-- sun/moon svgs unchanged --></button>
        </div>

        <div class="rail-identity">
            <div class="portrait-frame">
                <img src="./assets/images/circular_avatar.png" alt="MD Hasanuzzaman Priyam"
                    width="160" height="160">
            </div>
            <p class="rail-name">Hasanuzzaman Priyam</p>
        </div>
        <p class="rail-role">Software Engineer</p>
        <a class="email-link" href="mailto:h.priyam1999@gmail.com">h.priyam1999@gmail.com</a>

        <button class="rail-menu-toggle" type="button" aria-expanded="false" aria-controls="rail-nav">
            <span class="rail-menu-label">Sections</span>
            <span class="rail-menu-current" data-nav-current>Overview</span>
            <svg class="rail-menu-chevron" aria-hidden="true" width="16" height="16"
                viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"
                stroke-linecap="round" stroke-linejoin="round">
                <polyline points="6 9 12 15 18 9" />
            </svg>
        </button>

        <nav id="rail-nav" class="rail-nav" aria-label="Portfolio sections">
            <div class="rail-nav-group" role="group" aria-labelledby="rail-group-portfolio">
                <p class="rail-nav-label" id="rail-group-portfolio">Portfolio</p>
                <a href="#top" data-section="top" aria-current="true">Overview</a>
                <a href="#capabilities" data-section="capabilities">Capabilities</a>
                <a href="#experience" data-section="experience">Experience</a>
                <a href="#client-projects" data-section="client-projects">Client Projects</a>
                <a href="#projects" data-section="projects">Projects</a>
            </div>
            <div class="rail-nav-group" role="group" aria-labelledby="rail-group-ai">
                <p class="rail-nav-label" id="rail-group-ai">AI projects</p>
                <a href="#job-search-agent" data-section="job-search-agent">AI Job-Search Agent</a>
                <a href="#document-intelligence" data-section="document-intelligence">AI Document Intelligence</a>
                <a href="#customer-support-agent" data-section="customer-support-agent">AI Customer Support Agent</a>
                <a href="#smartdesk" data-section="smartdesk">SmartDesk Service Desk</a>
            </div>
        </nav>
    </div>

    <div class="rail-footer">
        <p class="availability"><span class="status-dot" aria-hidden="true"></span>Available for new work</p>
        <p class="rail-location">Rajshahi, Bangladesh</p>
    </div>
</aside>
```

**Removed from the rail:** `.rail-bio` paragraph, the rail "Portfolio / 2026" eyebrow,
`.rail-stack` line (tech stack is covered by Capabilities). Section hrefs, labels, and
`data-section` values are unchanged so the existing scroll spy keeps working.

---

## 3. Desktop Layout (≥ 761px)

- `.dossier-rail`: sticky 100vh, flex column, `justify-content: space-between`, `gap: 1.25rem`,
  vertical padding `clamp(1rem, 1.8vw, 1.6rem)`, horizontal padding unchanged
  (`clamp(1.5rem, 3vw, 2.75rem)`); `overflow-y: auto` stays only as a short-viewport fallback.
  Rail width, paper-deep background, right border, and gradient edge unchanged.
- `.rail-head`: flex row, mark left, theme toggle right. `.rail-mark` loses its
  `margin-bottom: 2.5rem`; `.theme-toggle` is no longer absolutely positioned
  (remove `position`/`top`/`right`, drop the 760px override block).
- `.rail-identity`: flex row, `gap: 0.9rem`, `align-items: center`.
  - `.portrait-frame`: `4.25rem` square, `padding: 0.3rem`, no bottom margin; keeps border,
    shadow, circular image; corner accent reduced to `0.75rem` and offset `-5px`.
  - `.rail-name`: beside the portrait, `font-size: clamp(1.4rem, 1.7vw, 1.6rem)`,
    `line-height: 1`, `max-width: none`; wraps naturally to two lines.
- `.rail-role`: below identity, `margin: 0.7rem 0 0`, `font-size: 0.7rem`, teal.
- `.email-link`: `margin-top: 0.3rem`, `font-size: 0.66rem`.
- `.rail-footer`: hairline top border, `padding-top: 0.85rem`, `gap: 0.3rem`; availability and
  location only. Hidden on mobile as before.

### 3.1 Grouped nav

- `.rail-nav`: grid, `gap: 0.8rem`, `margin-top: 1.35rem`, `padding-top: 1rem`,
  `border-top: 1px solid var(--line-strong)`.
- `.rail-nav-group`: grid, `gap: 0.05rem`.
- `.rail-nav-label`: mono, `0.6rem`, weight 700, uppercase, `letter-spacing: 0.14em`,
  color graphite, `display: flex; align-items: center; gap: 0.6rem`; `::after` draws a
  flexible hairline rule (`1px`, `var(--line)`) to the right. `margin-bottom: 0.25rem`.
- `.rail-nav a`: `padding: 0.3rem 0 0.3rem 1.05rem`, `font-size: 0.72rem`,
  `letter-spacing: 0.08em`, `line-height: 1.25`. Dot indicator, active vermilion state, and
  hover slide stay exactly as they are. No label may wrap at the 285px narrow rail width.

### 3.2 Height budget

Target: all 9 links visible with no rail scrollbar at 1366×768 (~630px inner height) and at
1280×720 (~590px inner height). Short-viewport compaction for below that:

```css
@media (max-height: 600px) and (min-width: 761px) {
  .dossier-rail { padding-top: 0.9rem; padding-bottom: 0.9rem; gap: 0.8rem; }
  .rail-head { margin-bottom: 0.8rem; }
  .portrait-frame { width: 3.5rem; height: 3.5rem; }
  .rail-name { font-size: 1.3rem; }
  .rail-identity { gap: 0.75rem; }
  .rail-role { margin-top: 0.45rem; }
  .rail-nav { margin-top: 0.8rem; padding-top: 0.7rem; gap: 0.55rem; }
  .rail-nav a { padding-top: 0.24rem; padding-bottom: 0.24rem; }
  .rail-footer { padding-top: 0.6rem; }
  .rail-location { display: none; }
}
```

Exact pixel values may be tuned during browser verification as long as the target holds.

---

## 4. Mobile Layout (≤ 760px)

The rail stays an in-flow compact header (not sticky). `.dossier-rail` becomes
`position: relative; height: auto; overflow: visible; gap: 0` with bottom gradient bar as
before. The old grid-placement rules for `.rail-top`, `.rail-mark`, `.portrait-frame`,
`.rail-name`, `.rail-role`, `.email-link`, `.rail-bio`, and `.theme-toggle` are replaced.

- `.rail-head`: row with mark and theme toggle; `margin-bottom: 0.9rem`.
- `.rail-identity`: row, portrait `3.75rem` (`3.25rem` at ≤420px), name `1.45rem`
  (`1.3rem` at ≤420px), no `max-width`.
- `.rail-role`: `margin-top: 0.55rem; font-size: 0.64rem`.
- `.email-link`: `margin-top: 0.25rem; font-size: 0.64rem`.
- `.rail-footer`: hidden.
- `.eyebrow` mobile rule keeps only `margin-bottom: 0` so section eyebrows are unchanged
  from today.

### 4.1 Section disclosure menu

- `.rail-menu-toggle` is `display: none` on desktop. On mobile it is a full-width bordered
  bar (`--white` background, `--line-strong` border, radius 3px, padding `0.7rem 0.85rem`,
  mono uppercase `0.68rem`, weight 700, tracking `0.1em`) with "Sections" on the left,
  the current section name in vermilion pushed right (`margin-left: auto`), and a chevron
  that rotates 180° when `aria-expanded="true"`.
- Focus style: `outline: 3px solid var(--vermilion); outline-offset: 2px`.
- Nav on mobile: renders as a bordered panel (`--white`, `--line-strong`, radius 3px,
  padding `0.9rem 0.85rem 0.75rem`, `margin-top: 0.7rem`). Without JS it is visible.
  With JS (`.js` on `<html>`): collapsed by default, shown when `.rail-nav.is-open`.
  Link rows get `padding: 0.58rem 0 0.58rem 1.05rem` for touch targets.
- Without JS (`html:not(.js)`), `.rail-menu-toggle` is hidden and the nav shows expanded.

```css
.rail-nav { display: grid; }
.js .rail-nav { display: none; }
.js .rail-nav.is-open { display: grid; }
html:not(.js) .rail-menu-toggle { display: none; }
```

(inside the ≤760px media query). The `.js` class is already added by `script.js`; no inline
head change is needed because if `script.js` fails to load, `.js` is absent and the menu
degrades to the expanded nav.

---

## 5. JavaScript Behavior (`script.js`)

Add a **Mobile section menu** block after the scroll-spy setup:

- `railNav` (`#rail-nav`), `menuToggle` (`.rail-menu-toggle`), `menuCurrent`
  (`[data-nav-current]`), `desktopNavQuery = window.matchMedia('(min-width: 761px)')`.
- `setMenuOpen(isOpen)`: toggles `is-open` on `railNav`, sets `aria-expanded` to
  `"true"`/`"false"`. No-op if elements are missing.
- Toggle button click flips open state.
- Clicking any link inside `railNav` closes the menu (the anchor navigation still fires).
- `Escape` while open closes the menu and returns focus to `menuToggle`.
- Crossing to desktop (`desktopNavQuery` change to `matches`) closes the menu so state is not
  stale on resize; optional-chaining `addEventListener?.` matches existing code style.
- `setActiveSection(sectionId)` additionally writes the active link's `textContent` into
  `menuCurrent`, so the closed mobile bar always shows the current section. Initial HTML text
  is "Overview".
- Existing theme, scroll spy, reveal, count-up, and marker-pulse behavior is untouched.

---

## 6. Accessibility

- Toggle is a native `<button type="button">` with `aria-expanded` and `aria-controls="rail-nav"`.
- Nav groups are `role="group"` with `aria-labelledby` pointing at their visible label.
- Nav landmark keeps `aria-label="Portfolio sections"`.
- Escape closes the menu and restores focus; link selection closes it.
- `aria-current="true"` stays driven by the existing scroll spy for all 9 links.
- All interactive elements keep the global visible focus outline.
- Hidden nav on mobile is only hidden from view with `display: none`; desktop never hides it.
- Respects `prefers-reduced-motion` (chevron transition gets the global reduced-motion override).

---

## 7. Verification

Use a real browser (agent-browser CLI) against the local static site (`python -m http.server`).

| Viewport | Checks |
|----------|--------|
| 1440×900, 1366×768, 1280×720 | Rail `scrollHeight <= clientHeight` (no rail scrollbar); all 9 links inside the viewport and visible; groups labeled "Portfolio" and "AI projects"; no label wraps or overflows the rail |
| 1024×768 (285px rail) | Same as above; longest link ("AI Customer Support Agent") does not overflow |
| 600px-height desktop (short viewport) | Compaction rules keep all links visible without scrolling |
| 390×844, 360×640 | Toggle shows "Sections" + current section; nav hidden by default; tap opens menu with two groups; tapping a link scrolls to the section, closes the menu, and updates the toggle label; Escape closes and restores focus; no horizontal overflow |
| JS disabled (mobile) | Toggle hidden, grouped nav visible and usable |

Also verify in dark mode, check console errors, confirm the theme toggle still switches and
persists, scroll through the page and confirm the active link and the toggle's current-section
label follow the scroll spy, and confirm the skip link and keyboard tab order still work.

---

## 8. Git

Commit spec, implementation, and verification notes locally in small commits. **Do not push.**
