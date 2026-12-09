# Portfolio Dossier Refinement — Design Specification

> **Status:** Approved for implementation
> **Date:** 2026-12-09
> **Scope:** Visual and interaction refinement of existing "Engineering Dossier" portfolio — no structural/content changes

---

## 1. Goal

Elevate the existing engineering dossier aesthetic to production-polished quality while preserving its distinctive identity: warm paper palette, vermilion/teal accents, Georgia serif display, two-column dossier layout. Add dark mode as a true counterpart, orchestrate entrance motion, and refine every micro-interaction.

**Non-goals:** No new sections, no content rewrites, no framework dependencies, no build step.

---

## 2. Design System

### 2.1 Color Tokens

| Token | Light | Dark | Usage |
|-------|-------|------|-------|
| `--paper` | `#F5F2EA` | `#1A1815` | Page background |
| `--paper-deep` | `#EBE6DB` | `#24211E` | Rail background, card surfaces |
| `--ink` | `#17202A` | `#F5F2EA` | Primary text |
| `--graphite` | `#59636E` | `#A8ADB3` | Secondary text, meta, timestamps |
| `--vermilion` | `#E4572E` | `#F97316` | Primary accent, CTAs, active nav, current role marker |
| `--vermilion-muted` | `rgba(228,87,46,0.12)` | `rgba(249,115,22,0.2)` | Hover backgrounds, subtle fills |
| `--teal` | `#146C94` | `#2DD4BF` | Secondary accent, links, code, section index |
| `--teal-muted` | `rgba(20,108,148,0.08)` | `rgba(45,212,191,0.15)` | Subtle backgrounds |
| `--mist` | `#E5E8E5` | `#2A2F2A` | Borders, dividers, pill backgrounds |
| `--line` | `rgba(23,32,42,0.16)` | `rgba(245,242,234,0.12)` | Hairlines |
| `--line-strong` | `rgba(23,32,42,0.34)` | `rgba(245,242,234,0.28)` | Stronger dividers, timeline rail |
| `--white` | `#FFFDF8` | `#1F1D1A` | Card backgrounds, portrait frame |
| `--shadow` | `0 18px 50px rgba(23,32,42,0.09)` | `0 18px 50px rgba(0,0,0,0.35)` | Card/portrait elevation |
| `--shadow-strong` | `0 8px 24px rgba(23,32,42,0.12)` | `0 8px 24px rgba(0,0,0,0.4)` | Portrait frame depth |

### 2.2 Typography

| Role | Font Stack | Size / Line Height | Weight / Tracking |
|------|------------|-------------------|-------------------|
| Display (Hero Name) | Georgia, "Times New Roman", serif | `clamp(3.5rem, 9vw, 7.5rem)` / 0.86 | 500 / -0.075em |
| Display Accent (Last Name) | Georgia, italic | same | 500 / -0.075em |
| Section Title | Georgia, "Times New Roman", serif | `clamp(2.25rem, 5vw, 4.5rem)` / 0.95 | 500 / -0.06em |
| Card/Entry Title | Georgia, "Times New Roman", serif | `1.45rem` / 1.15 | 500 / -0.03em |
| Body Large (Intro) | system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif | `clamp(1.05rem, 2vw, 1.2rem)` / 1.75 | 400 |
| Body (Default) | system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif | `1rem` / 1.7 | 400 |
| Body Small | system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif | `0.88rem` / 1.65 | 400 |
| Mono (Labels, Dates, Stack) | "SFMono-Regular", Consolas, "Liberation Mono", monospace | `0.68rem` / 1.3 | 600-700 / uppercase / 0.08-0.1em |
| Code Inline | "SFMono-Regular", Consolas, "Liberation Mono", monospace | `0.85em` / 1.5 | 500 |

### 2.3 Spacing & Layout Tokens

| Token | Value |
|-------|-------|
| `--rail-width` | `330px` |
| `--rail-width-narrow` | `285px` |
| `--content-width` | `880px` |
| `--page-gutter` | `clamp(1.25rem, 5vw, 5.5rem)` |
| `--section-space` | `clamp(4.5rem, 10vw, 9rem)` |
| `--radius` | `3px` |
| `--ease` | `cubic-bezier(0.2, 0.7, 0.2, 1)` |
| `--transition-fast` | `150ms var(--ease)` |
| `--transition-base` | `200ms var(--ease)` |
| `--transition-slow` | `300ms var(--ease)` |

### 2.4 Breakpoints

| Name | Query | Rail Behavior |
|------|-------|---------------|
| Wide Desktop | `≥1050px` | Full 330px sticky |
| Desktop | `760px – 1049px` | Narrow 285px sticky |
| Mobile | `≤759px` | Collapsed to compact header |

---

## 3. Component Specifications

### 3.1 Dossier Rail (Desktop)

```css
.dossier-rail {
  position: sticky;
  top: 0;
  width: var(--rail-width);
  height: 100vh;
  padding: clamp(1.5rem, 3vw, 2.75rem);
  background: var(--paper-deep);
  border-right: 1px solid var(--line);
  backdrop-filter: blur(14px);
  overflow-y: auto;
}

/* Gradient accent line on right edge */
.dossier-rail::after {
  content: "";
  position: absolute;
  top: 0; bottom: 0; right: -1px;
  width: 3px;
  background: linear-gradient(var(--vermilion), var(--teal));
}
```

**Portrait Frame:**
- 160×160px (desktop), 72×72px (narrow), 64×64px (mobile)
- White background, `var(--line-strong)` border, `box-shadow: 8px 8px 0 var(--mist)` (light) / `var(--shadow-strong)` (dark)
- Vermilion corner accent (bottom-right, 18px / 14px / 12px)
- Inner subtle shadow for depth: `inset 0 1px 3px rgba(0,0,0,0.05)`

**Nav Links:**
- `padding: 0.55rem 0 0.55rem 1.15rem`
- Circular indicator (7px) left of label
- Active: `aria-current="true"` → indicator fills vermilion, scales 1.35x
- Hover: `color: var(--ink)`, `transform: translateX(3px)`
- Transition: `180ms var(--ease)`

### 3.2 Hero

**Structure:**
```
.hero-kicker (mono, vermilion rule + "Software engineering portfolio")
h1.hero-name (Georgia, two lines: "Hasanuzzaman" / "Priyam" in italic teal)
p.hero-intro (max 58ch, graphite)
.hero-actions (3 buttons: Primary=Résumé, Secondary=GitHub, Tertiary=LinkedIn)
.hero-meta (3-col DL: Focus / Location / Practice)
.signal-strip (3 metrics with live entrance animation)
```

**Entrance Choreography (staggered, 80ms delay each):**
1. Kicker → fade + translateY(12px)
2. Name lines (stagger 40ms between lines)
3. Intro
4. CTA buttons (stagger 60ms)
5. Meta DL
6. Signal strip (metrics count up, rules draw)

### 3.3 Capability Cards (2-col Grid)

- Min-height: `15rem` (desktop), auto (mobile)
- Background: `rgba(255,253,248,0.78)` → `var(--white)` on hover
- Bottom rule: 3.5rem × 3px, `transform: scaleX(0)` → `scaleX(1)` from center on hover
- Transition: `220ms var(--ease)`

### 3.4 Tech Groups (3-col)

- Top border: `2px solid var(--ink)` (light) / `2px solid var(--teal)` (dark)
- Pills: `background: var(--mist)`, hover → `border-color: var(--accent)`, `color: var(--accent)`

### 3.5 Experience Timeline

- Left rail: `1px solid var(--line-strong)` from 0.55rem to -0.55rem
- Markers: 15px circle, `border: 2px solid var(--teal)`, `box-shadow: 0 0 0 5px var(--paper)`
- **Current role (first):** vermilion background + border, "Current" badge (mono, vermilion)
- Scroll-reveal: marker pulses once (scale 1 → 1.4 → 1) when entry enters viewport

### 3.6 Client Project Cards (2-col Grid)

- Per-card accent color via `--accent-color` custom property
- Card index uses accent color
- Bullet dash uses accent color
- Stack pill: `background: var(--mist)`, `border: 1px solid var(--accent-color)` on hover
- CTA buttons: Primary (ink/vermilion), Secondary (transparent/accent-border)

### 3.7 Project List Rows

- Grid: `3rem minmax(0,1fr) auto 1.5rem`
- Hover: `padding-left: 1rem`, arrow translates `(3px, -3px)`
- Progressive disclosure: tech tags appear on hover/focus (mono, graphite)

---

## 4. Motion Specification

### 4.1 Entrance Sequence (Page Load)

| Step | Elements | Animation | Delay |
|------|----------|-----------|-------|
| 1 | `.hero-kicker` | `opacity: 0→1, translateY(12px→0)` | 0ms |
| 2 | `.hero-name` lines | `opacity: 0→1, translateY(16px→0)` | 80ms (+40ms between lines) |
| 3 | `.hero-intro` | `opacity: 0→1, translateY(12px→0)` | 240ms |
| 4 | `.hero-actions .button` | `opacity: 0→1, translateY(16px→0)` | 320ms (+60ms each) |
| 5 | `.hero-meta` | `opacity: 0→1` | 500ms |
| 6 | `.signal-strip .signal` | Count-up + rule draw | 600ms (+100ms each) |

**Count-up:** CSS `animation: countUp 1000ms var(--ease) forwards` with `@property` registered counter (JS fallback for browsers without `@property`)

**Rule draw:** `::after` width `0→100%` over 800ms

### 4.2 Scroll Reveals

- Sections (`.reveal`): `opacity: 0→1, translateY(18px→0)` over `650ms var(--ease)`
- Stagger: 2nd child +80ms, 3rd +160ms, 4th +240ms (via CSS `transition-delay`)
- Trigger: `IntersectionObserver` with `rootMargin: "0px 0px -10% 0px"`, `threshold: 0.08`

### 4.3 Micro-Interactions

| Element | Hover/Focus | Transition |
|---------|-------------|------------|
| Rail nav link | `translateX(3px)`, indicator fills | `180ms` |
| Button | `translateY(-3px)`, bg/border shift | `180ms` |
| Capability/Project card | `translateY(-4px)`, bottom rule draws center→edges | `220ms` |
| Project row | `padding-left: 1rem`, arrow translates | `180ms` |
| Tech pill | Border + text color → accent | `150ms` |
| Experience marker (scroll) | Pulse scale 1→1.4→1 | `600ms` |

### 4.4 Dark Mode Toggle

- Cross-fade all `background-color`, `color`, `border-color` over `300ms var(--ease)`
- No transition on initial load — respect `prefers-color-scheme` instantly via inline script

---

## 5. Dark Mode Details

### 5.1 Color Mapping (repeated for clarity)

All light-mode tokens have dark counterparts defined in Section 2.1. Key principles:
- Paper → warmed near-black (`#1A1815`), not pure `#000`
- Ink → warm off-white (`#F5F2EA`)
- Vermilion → brighter, more saturated (`#F97316`)
- Teal → brighter cyan (`#2DD4BF`)
- Shadows → stronger, darker (`rgba(0,0,0,0.35-0.4)`)

### 5.2 Toggle Implementation

```html
<button class="theme-toggle" aria-label="Toggle dark mode" aria-pressed="false">
  <svg class="icon-sun" aria-hidden="true">...</svg>
  <svg class="icon-moon" aria-hidden="true">...</svg>
</button>
```

- Position: Rail top-right (desktop), mobile header right (mobile)
- Persistence: `localStorage.setItem('theme', 'light'|'dark')`
- Initialization: Inline script in `<head>` reads storage → sets `document.documentElement.dataset.theme`
- Fallback: `window.matchMedia('(prefers-color-scheme: dark)')`

### 5.3 Reduced Motion

- `prefers-reduced-motion: reduce` → all transitions/animations disabled (`0.01ms`)
- Reveals: instant `opacity: 1, transform: none`
- Count-up: instant final values
- Entrance stagger: removed
- Theme toggle: instant swap (no cross-fade)

---

## 6. Accessibility Requirements

| Requirement | Implementation |
|-------------|----------------|
| Skip link | Already present, verify focus style |
| Landmarks | `<aside role="complementary" aria-label="Portfolio identity">`, `<main id="main-content">`, `<nav aria-label="Portfolio sections">`, `<footer>` |
| Heading order | h1 (hero name) → h2 (section titles) → h3 (cards/entries) |
| Focus visible | `outline: 3px solid var(--vermilion); outline-offset: 4px` on all interactive elements |
| Color contrast | Text ≥4.5:1, UI ≥3:1 in both modes (verify with tools) |
| Reduced motion | `@media (prefers-reduced-motion: reduce)` disables all motion |
| Touch targets | Buttons ≥44×44px, nav links ≥44px height |
| Link semantics | Descriptive text, `rel="noreferrer"` on external, `aria-label` where icon-only |
| Alt text | Avatar: `alt="MD Hasanuzzaman Priyam"`, decorative: `alt=""` or `aria-hidden="true"` |

---

## 7. Responsive Behavior

### 7.1 Desktop (≥1050px)
- Two-column grid: rail (330px) + reading column (fluid, max 880px + gutters)
- Rail sticky, full height

### 7.2 Narrow Desktop/Tablet (760–1049px)
- Rail: 285px, tighter padding
- Reading column: max-width reduces

### 7.3 Mobile (≤759px)
- Single column, rail becomes header:
  - Grid: `4.5rem 1fr` (portrait left, info right)
  - Portrait: 72×72px
  - Name: `max-width: 10ch`, `1.65rem`
  - Nav: horizontal flex, `overflow-x: auto`, `scrollbar-width: none`
  - Rail footer hidden
- Reading column: `padding-top: 3rem`, reduced section space
- Hero: `min-height: auto`, name `clamp(3.25rem, 18vw, 5.5rem)`
- Signal strip: single column
- Capability/Tech/Project grids: single column
- Experience: tighter padding, markers smaller (12.5px)
- Project rows: 3-col grid, kind hidden

### 7.4 Small Mobile (≤420px)
- `--page-gutter: 1rem`
- Portrait: 64×64px
- Name: `1.45rem`
- Buttons: full-width stacked
- Project title: `1.05rem`

---

## 8. JavaScript Module (script.js)

### 8.1 Responsibilities

1. **Theme Management**
   - Initialize from `localStorage` / `prefers-color-scheme`
   - Toggle handler with persistence
   - Cross-fade transition coordination

2. **Scroll Spy (Active Nav)**
   - `IntersectionObserver` on sections with `rootMargin: "-25% 0px -65% 0px"`
   - Fallback: scroll listener with `window.scrollY + 140` marker
   - Sets `aria-current="true"` on matching rail link

3. **Reveal on Scroll**
   - `IntersectionObserver` on `.reveal` elements
   - Adds `.is-revealed` class
   - Respects reduced motion (instant reveal)

4. **Signal Metric Count-Up**
   - `IntersectionObserver` on `.signal-strip`
   - Animates numbers from 0 to target value
   - Draws rule under label
   - Reduced motion: instant

5. **Experience Marker Pulse**
   - `IntersectionObserver` on `.experience-entry`
   - Triggers CSS animation on marker when entry enters

6. **Reduced Motion Listener**
   - Watches `matchMedia('(prefers-reduced-motion: reduce)')`
   - Reveals all instantly when enabled
   - Re-enables observers when disabled

### 8.2 API Surface

```js
// No public API — self-initializing module
// Exposes nothing globally except via custom events if needed
```

### 8.3 Performance

- All observers use `passive: true` where applicable
- Debounced scroll fallback (if needed) at 100ms
- No layout thrashing — reads batched, writes batched
- Total JS: ~120 lines (currently 92)

---

## 9. File Changes Summary

### 9.1 `index.html`
- Add dark mode toggle button in rail (desktop) / mobile header
- Add `data-theme` attribute handling (inline script in `<head>`)
- Minor class/attribute additions for new interactions (signal count-up, marker pulse)
- All existing content/structure preserved

### 9.2 `styles/main.css`
- Add dark mode token overrides under `[data-theme="dark"]`
- Refine typography scale and weights
- Add entrance animation keyframes and stagger delays
- Add card hover/touch refinements
- Add theme toggle styles
- Add reduced-motion overrides
- All existing responsive rules preserved/enhanced

### 9.3 `script.js`
- Add theme management
- Add signal count-up logic
- Add experience marker pulse trigger
- Enhance reduced motion handling
- Keep scroll spy and reveal logic (refined)

---

## 10. Verification Checklist

- [ ] All 7 work-history entries visible and styled
- [ ] All 6 client project cards (including PayTic) visible
- [ ] All 11 project list rows visible
- [ ] Résumé, GitHub, LinkedIn, all live site links functional
- [ ] Dark mode toggles correctly, persists, no flash on load
- [ ] Reduced motion: no animations, all content visible instantly
- [ ] Keyboard navigation: all interactive elements reachable, focus visible
- [ ] Color contrast: ≥4.5:1 text, ≥3:1 UI in both modes
- [ ] No horizontal overflow at 375px, 768px, 1024px, 1440px, 1920px
- [ ] Touch targets ≥44×44px
- [ ] Entrance sequence plays once on load (not on scroll back)
- [ ] Scroll spy updates rail nav correctly
- [ ] Theme toggle accessible (ARIA pressed, labels)
- [ ] GitHub Pages deployment works (relative paths, no server logic)

---

## 11. Out of Scope

- Content changes (copy, dates, links)
- New sections or features
- Framework migration (React, Vue, etc.)
- Build tooling (Vite, Webpack, etc.)
- CMS integration
- Analytics beyond existing GA
- Contact form
- Blog/posts section
- Print stylesheet

---

**End of Specification**