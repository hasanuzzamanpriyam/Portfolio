# Portfolio Dossier Refinement Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Refine the existing Engineering Dossier portfolio with dark mode, polished motion, refined typography, and enhanced micro-interactions — preserving all content and structure.

**Architecture:** Vanilla HTML/CSS/JS static site. Three files modified: `index.html` (structure + dark mode toggle), `styles/main.css` (design tokens, dark mode, animations, responsive), `script.js` (theme management, scroll spy, reveals, count-up, marker pulse). Zero dependencies, no build step.

**Tech Stack:** Semantic HTML5, CSS Custom Properties, Vanilla JavaScript (ES6+), existing local assets.

## Global Constraints

- Use only semantic HTML, CSS, and raw JavaScript; do not add frameworks, libraries, or a build step.
- Keep every current portfolio section and project visible.
- Preserve the existing avatar, résumé PDF, LinkedIn URL, GitHub URL, and project URLs.
- Use the approved color tokens exactly as specified in the design spec.
- Use Georgia (display), system-ui sans (body), monospace (technical) — no Google Fonts.
- Include subtle motion with fade/translate reveal, restrained hover/focus, `prefers-reduced-motion` support.
- Provide semantic landmarks, visible keyboard focus, descriptive link text, sufficient contrast, no color-only state indication.
- Make the layout responsive from mobile (375px) through wide desktop (1920px) without horizontal scrolling.
- Do not introduce external runtime dependencies.
- All colors, spacing, typography, and motion values must derive from design tokens in `:root` and `[data-theme="dark"]`.
- Dark mode must persist via `localStorage` and respect `prefers-color-scheme` on first visit.
- No flash of wrong theme on load — inline script in `<head>` sets `data-theme` before paint.

---

### Task 1: Add Dark Mode Tokens and Theme Toggle to HTML

**Files:**
- Modify: `index.html:1-25` (add inline theme script in `<head>`)
- Modify: `index.html:27-67` (add theme toggle button in rail top)
- Modify: `index.html:1078-1097` (add theme toggle in mobile rail header)

**Interfaces:**
- Consumes: Existing HTML structure
- Produces: `data-theme` attribute on `<html>`, theme toggle button with ARIA, inline script that runs before paint

- [ ] **Step 1: Add inline theme initialization script in `<head>` (before stylesheet)**

```html
<script>
  (function() {
    var theme = localStorage.getItem('theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var initialTheme = theme || (prefersDark ? 'dark' : 'light');
    document.documentElement.dataset.theme = initialTheme;
  })();
</script>
```

Place this immediately after `<meta name="viewport">` and before `<link rel="stylesheet">`.

- [ ] **Step 2: Add theme toggle button in rail top (desktop)**

In `.rail-top`, after `.rail-mark` and before `.portrait-frame`, add:

```html
<button class="theme-toggle" aria-label="Switch to dark mode" aria-pressed="false" title="Toggle theme">
  <svg class="icon-sun" aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>
  <svg class="icon-moon" aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
</button>
```

- [ ] **Step 3: Add theme toggle in mobile rail header**

In mobile rail (inside `@media (max-width: 760px)` section, `.rail-top` grid), add the same button at the end of the grid, spanning full width or placed appropriately. For mobile, add it as a child of `.rail-top` with `grid-column: 1 / -1` and appropriate styling.

- [ ] **Step 4: Verify HTML structure**

Open `index.html` in browser. Confirm:
- No console errors
- Theme toggle button visible in rail (desktop) and mobile header
- `data-theme` attribute on `<html>` matches system preference or stored value
- Toggle button has correct ARIA attributes

---

### Task 2: Implement Dark Mode Color Tokens in CSS

**Files:**
- Modify: `styles/main.css:1-23` (extend `:root` with all light tokens)
- Modify: `styles/main.css` (add `[data-theme="dark"]` override block after `:root`)

**Interfaces:**
- Consumes: Design tokens from spec Section 2.1
- Produces: Complete light/dark token system used by all components

- [ ] **Step 1: Replace existing `:root` block with complete token set**

```css
:root {
  color-scheme: light;
  --paper: #f5f2ea;
  --paper-deep: #ebe6db;
  --ink: #17202a;
  --graphite: #59636e;
  --vermilion: #e4572e;
  --vermilion-muted: rgba(228, 87, 46, 0.12);
  --teal: #146c94;
  --teal-muted: rgba(20, 108, 148, 0.08);
  --mist: #e5e8e5;
  --line: rgba(23, 32, 42, 0.16);
  --line-strong: rgba(23, 32, 42, 0.34);
  --white: #fffdf8;
  --shadow: 0 18px 50px rgba(23, 32, 42, 0.09);
  --shadow-strong: 0 8px 24px rgba(23, 32, 42, 0.12);
  --serif: Georgia, "Times New Roman", serif;
  --sans: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  --mono: "SFMono-Regular", Consolas, "Liberation Mono", monospace;
  --rail-width: 330px;
  --rail-width-narrow: 285px;
  --content-width: 880px;
  --page-gutter: clamp(1.25rem, 5vw, 5.5rem);
  --section-space: clamp(4.5rem, 10vw, 9rem);
  --radius: 3px;
  --ease: cubic-bezier(0.2, 0.7, 0.2, 1);
  --transition-fast: 150ms var(--ease);
  --transition-base: 200ms var(--ease);
  --transition-slow: 300ms var(--ease);
}
```

- [ ] **Step 2: Add dark mode token overrides**

```css
[data-theme="dark"] {
  color-scheme: dark;
  --paper: #1a1815;
  --paper-deep: #24211e;
  --ink: #f5f2ea;
  --graphite: #a8adb3;
  --vermilion: #f97316;
  --vermilion-muted: rgba(249, 115, 22, 0.2);
  --teal: #2dd4bf;
  --teal-muted: rgba(45, 212, 191, 0.15);
  --mist: #2a2f2a;
  --line: rgba(245, 242, 234, 0.12);
  --line-strong: rgba(245, 242, 234, 0.28);
  --white: #1f1d1a;
  --shadow: 0 18px 50px rgba(0, 0, 0, 0.35);
  --shadow-strong: 0 8px 24px rgba(0, 0, 0, 0.4);
}
```

- [ ] **Step 3: Update body background to use new tokens**

Replace existing `body` background (lines 37-40) with:

```css
body {
  min-width: 320px;
  margin: 0;
  background:
    radial-gradient(circle at 8% 9%, var(--teal-muted), transparent 27rem),
    radial-gradient(circle at 93% 28%, var(--vermilion-muted), transparent 29rem),
    var(--paper);
  color: var(--ink);
  font-family: var(--sans);
  line-height: 1.6;
  text-rendering: optimizeLegibility;
}
```

- [ ] **Step 4: Update body::before grid pattern for dark mode**

Replace `body::before` (lines 47-55) with:

```css
body::before {
  position: fixed;
  inset: 0;
  z-index: -1;
  background-image:
    linear-gradient(var(--line) 1px, transparent 1px),
    linear-gradient(90deg, var(--line) 1px, transparent 1px);
  background-size: 28px 28px;
  content: "";
  pointer-events: none;
}
```

- [ ] **Step 5: Update all component styles to use tokens (audit pass)**

Search for hardcoded colors in `main.css` and replace with tokens:
- `.dossier-rail` background → `var(--paper-deep)`
- `.dossier-rail::after` gradient → `linear-gradient(var(--vermilion), var(--teal))`
- `.portrait-frame` background → `var(--white)`, border → `var(--line-strong)`, shadow → `var(--shadow-strong)`
- `.portrait-frame::after` → `var(--vermilion)`
- `.rail-mark` background → `var(--ink)`, color → `var(--paper)`
- `.rail-name` color → `var(--ink)`
- `.rail-role` color → `var(--teal)`
- `.rail-bio` color → `var(--graphite)`
- `.email-link` color → `var(--ink)`, text-decoration-color → `var(--vermilion)`
- `.email-link:hover` color → `var(--vermilion)`
- `.rail-nav a` color → `var(--graphite)`
- `.rail-nav a:hover` color → `var(--ink)`
- `.rail-nav a[aria-current="true"]` color → `var(--ink)`
- `.rail-nav a[aria-current="true"]::before` background/border → `var(--vermilion)`
- `.rail-footer` color → `var(--graphite)`
- `.availability` color → `var(--ink)`
- `.status-dot` background → `var(--teal)`, border → `var(--white)`, box-shadow → `0 0 0 1px var(--teal)`
- `.hero-kicker` color → `var(--graphite)`
- `.kicker-rule` background → `var(--vermilion)`
- `h1` color → `var(--ink)`
- `.hero-name-accent` color → `var(--teal)`
- `.hero-intro` color → `var(--graphite)`
- `.button` border → `var(--ink)`
- `.button-primary` background → `var(--ink)`, color → `var(--white)`
- `.button-primary:hover` background/border → `var(--vermilion)`
- `.button-secondary` color → `var(--ink)`
- `.button-secondary:hover` background → `var(--mist)`, border/color → `var(--teal)`
- `.hero-meta dt` color → `var(--vermilion)`
- `.hero-meta dd` color → `var(--ink)`
- `.signal` background → `rgba(255, 253, 248, 0.86)` (light) / will be handled by dark mode
- `.signal strong` color → `var(--ink)`
- `.signal span` color → `var(--graphite)`
- `.content-section` border-top → `var(--line-strong)`
- `.section-index` color → `var(--teal)`
- `.section-heading h2` color → `var(--ink)`
- `.section-intro` color → `var(--graphite)`
- `.capability-card` background → `rgba(255, 253, 248, 0.78)`, hover → `var(--white)`
- `.capability-card::after` background → `var(--vermilion)`
- `.card-index` color → `var(--teal)`
- `.capability-card h3` color → `var(--ink)`
- `.capability-card p` color → `var(--graphite)`
- `.client-project-card` background → `rgba(255, 253, 248, 0.78)`, hover → `var(--white)`
- `.client-project-card::after` background → `var(--accent-color, var(--vermilion))`
- `.client-project-card .card-index` color → `var(--accent-color, var(--teal))`
- `.client-project-card h3` color → `var(--ink)`
- `.client-project-card .project-stack` background → `var(--mist)`, color → `var(--ink)`
- `.client-project-card p` color → `var(--graphite)`
- `.client-project-card li` color → `var(--graphite)`
- `.client-project-card li::before` background → `var(--accent-color, var(--vermilion))`
- `.tech-group` border-top → `2px solid var(--ink)`
- `.tech-group h3` color → `var(--ink)`
- `.tech-group > .eyebrow` color → `var(--teal)`
- `.tech-list li` background → `var(--mist)`, color → `var(--ink)`
- `.experience-list::before` background → `var(--line-strong)`
- `.entry-marker` background → `var(--paper)`, border → `var(--teal)`, box-shadow → `0 0 0 5px var(--paper)`
- `.experience-entry:first-child .entry-marker` background/border → `var(--vermilion)`
- `.entry-meta` color → `var(--graphite)`
- `.entry-meta span:last-child::before` color → `var(--vermilion)`
- `.entry-heading h3` color → `var(--ink)`
- `.company` color → `var(--teal)`
- `.entry-current` color → `var(--vermilion)`
- `.experience-entry li` color → `var(--graphite)`
- `.experience-entry li::before` background → `var(--vermilion)`
- `.project-row` border-bottom → `var(--line)`
- `.project-number` color → `var(--teal)`
- `.project-title` color → `var(--ink)`
- `.project-kind` color → `var(--graphite)`
- `.project-arrow` color → `var(--vermilion)`
- `.site-footer` color → `var(--graphite)`
- `.site-footer a` color → `var(--ink)`
- `.site-footer a:hover` color → `var(--vermilion)`

- [ ] **Step 6: Add dark mode specific overrides for signal strip and other semi-transparent backgrounds**

```css
[data-theme="dark"] .signal {
  background: rgba(31, 29, 26, 0.86);
}

[data-theme="dark"] .capability-card,
[data-theme="dark"] .client-project-card {
  background: rgba(31, 29, 26, 0.78);
}

[data-theme="dark"] .capability-card:hover,
[data-theme="dark"] .client-project-card:hover {
  background: var(--white);
}

[data-theme="dark"] .project-row:hover {
  background: rgba(31, 29, 26, 0.5);
}
```

- [ ] **Step 7: Add theme toggle button styles**

```css
.theme-toggle {
  position: absolute;
  top: clamp(1.5rem, 3vw, 2.75rem);
  right: clamp(1.5rem, 3vw, 2.75rem);
  width: 2.5rem;
  height: 2.5rem;
  display: grid;
  place-items: center;
  background: transparent;
  border: 1px solid var(--line-strong);
  border-radius: var(--radius);
  cursor: pointer;
  color: var(--ink);
  transition: background var(--transition-fast), border-color var(--transition-fast), color var(--transition-fast);
}

.theme-toggle:hover {
  background: var(--vermilion-muted);
  border-color: var(--vermilion);
  color: var(--vermilion);
}

.theme-toggle:focus-visible {
  outline: 3px solid var(--vermilion);
  outline-offset: 3px;
}

.theme-toggle .icon-sun {
  display: none;
}

.theme-toggle .icon-moon {
  display: block;
}

[data-theme="dark"] .theme-toggle .icon-sun {
  display: block;
}

[data-theme="dark"] .theme-toggle .icon-moon {
  display: none;
}

/* Mobile theme toggle positioning */
@media (max-width: 760px) {
  .theme-toggle {
    position: static;
    justify-self: end;
    grid-column: 1 / -1;
    margin-top: 0.5rem;
  }
}
```

- [ ] **Step 8: Test both themes**

Open in browser. Toggle theme. Verify:
- All colors switch correctly
- No hardcoded colors remain
- Contrast meets 4.5:1 for text, 3:1 for UI in both modes
- Theme persists on reload
- No flash on initial load

---

### Task 3: Refine Typography Scale and Weights

**Files:**
- Modify: `styles/main.css` (update typography rules throughout)

**Interfaces:**
- Consumes: Design tokens from spec Section 2.2
- Produces: Cohesive type system across all components

- [ ] **Step 1: Update hero name typography**

```css
.hero h1 {
  max-width: 12ch;
  margin: 0;
  font-family: var(--serif);
  font-size: clamp(3.5rem, 9vw, 7.5rem);
  font-weight: 500;
  line-height: 0.86;
  letter-spacing: -0.075em;
}

.hero-name {
  display: block;
}

.hero-name-accent {
  color: var(--teal);
  font-style: italic;
}
```

- [ ] **Step 2: Update section heading typography**

```css
.section-heading h2 {
  margin: 0;
  font-family: var(--serif);
  font-size: clamp(2.25rem, 5vw, 4.5rem);
  font-weight: 500;
  line-height: 0.95;
  letter-spacing: -0.06em;
}
```

- [ ] **Step 3: Update card/entry title typography**

```css
.capability-card h3,
.client-project-card h3 {
  margin: 1.5rem 0 0.7rem;
  font-family: var(--serif);
  font-size: 1.45rem;
  font-weight: 500;
  line-height: 1.15;
  letter-spacing: -0.03em;
}

.entry-heading h3 {
  margin: 0;
  font-family: var(--serif);
  font-size: clamp(1.55rem, 3vw, 2.15rem);
  font-weight: 500;
  line-height: 1.08;
  letter-spacing: -0.04em;
}
```

- [ ] **Step 4: Update body text sizes**

```css
.hero-intro {
  max-width: 58ch;
  margin: 2rem 0 0;
  color: var(--graphite);
  font-size: clamp(1.05rem, 2vw, 1.2rem);
  line-height: 1.75;
}

.section-intro {
  max-width: 60ch;
  margin: -0.5rem 0 2.6rem;
  color: var(--graphite);
  font-size: 1.05rem;
  line-height: 1.75;
}

.capability-card p,
.client-project-card p {
  margin: 0 0 1rem;
  color: var(--graphite);
  font-size: 0.88rem;
  line-height: 1.65;
}

.experience-entry li {
  max-width: 68ch;
  padding-left: 1.2rem;
  color: var(--graphite);
  font-size: 0.88rem;
  line-height: 1.7;
}
```

- [ ] **Step 5: Update mono/technical label styles**

```css
.eyebrow,
.section-index,
.entry-meta,
.rail-footer,
.hero-meta dt,
.tech-group > .eyebrow,
.card-index,
.project-number,
.project-kind,
.rail-role,
.rail-stack,
.rail-nav a,
.entry-current,
.client-project-card .project-stack,
.tech-list li {
  font-family: var(--mono);
  font-size: 0.68rem;
  letter-spacing: 0.09em;
  text-transform: uppercase;
  font-weight: 600;
}

/* Specific overrides */
.rail-role { font-size: 0.82rem; letter-spacing: 0.12em; }
.rail-stack, .rail-location { font-size: 0.64rem; }
.entry-meta { font-size: 0.64rem; }
.hero-meta dt { font-size: 0.62rem; }
.project-number { font-size: 0.68rem; }
.project-kind { font-size: 0.64rem; letter-spacing: 0.06em; }
.client-project-card .project-stack { font-size: 0.62rem; }
.tech-list li { font-size: 0.66rem; }
.entry-current { font-size: 0.62rem; letter-spacing: 0.08em; }
```

- [ ] **Step 6: Verify typography consistency**

Check in browser at multiple viewports:
- Hero name scales correctly
- Section titles scale correctly
- Body text readable at all sizes
- Mono labels consistent weight/size
- No layout shifts from font changes

---

### Task 4: Implement Entrance Animations and Scroll Reveals

**Files:**
- Modify: `styles/main.css` (add animation keyframes, entrance classes, reveal styles)
- Modify: `script.js` (add entrance orchestration, signal count-up, marker pulse)

**Interfaces:**
- Consumes: `.reveal` elements, `.signal-strip`, `.experience-entry`
- Produces: Orchestrated page load sequence, scroll-triggered reveals, metric count-up, marker pulse

- [ ] **Step 1: Add animation keyframes to CSS**

```css
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(16px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes ruleDraw {
  from { width: 0; }
  to { width: 100%; }
}

@keyframes countUp {
  from { --count: 0; }
  to { --count: var(--target); }
}

@keyframes markerPulse {
  0% { transform: scale(1); }
  50% { transform: scale(1.4); }
  100% { transform: scale(1); }
}
```

- [ ] **Step 2: Add entrance animation classes**

```css
/* Entrance stagger delays */
.entrance-1 { animation: fadeInUp 650ms var(--ease) forwards; animation-delay: 0ms; opacity: 0; }
.entrance-2 { animation: fadeInUp 650ms var(--ease) forwards; animation-delay: 80ms; opacity: 0; }
.entrance-3 { animation: fadeInUp 650ms var(--ease) forwards; animation-delay: 160ms; opacity: 0; }
.entrance-4 { animation: fadeInUp 650ms var(--ease) forwards; animation-delay: 240ms; opacity: 0; }
.entrance-5 { animation: fadeInUp 650ms var(--ease) forwards; animation-delay: 320ms; opacity: 0; }
.entrance-6 { animation: fadeInUp 650ms var(--ease) forwards; animation-delay: 380ms; opacity: 0; }
.entrance-7 { animation: fadeInUp 650ms var(--ease) forwards; animation-delay: 440ms; opacity: 0; }
.entrance-8 { animation: fadeInUp 650ms var(--ease) forwards; animation-delay: 500ms; opacity: 0; }
.entrance-9 { animation: fadeInUp 650ms var(--ease) forwards; animation-delay: 560ms; opacity: 0; }
.entrance-10 { animation: fadeInUp 650ms var(--ease) forwards; animation-delay: 620ms; opacity: 0; }

/* Button entrance */
.entrance-btn { animation: fadeInUp 650ms var(--ease) forwards; opacity: 0; }

/* Signal entrance */
.signal-entrance { animation: fadeIn 800ms var(--ease) forwards; opacity: 0; }
.signal-entrance .signal-rule::after { animation: ruleDraw 800ms var(--ease) forwards; width: 0; }
```

- [ ] **Step 3: Update `.js .reveal` styles for scroll reveals**

```css
.js .reveal {
  opacity: 0;
  transform: translateY(18px);
  transition: opacity 650ms var(--ease), transform 650ms var(--ease);
}

.js .reveal.is-revealed {
  opacity: 1;
  transform: translateY(0);
}

/* Stagger delays for scroll reveals */
.js .capability-card:nth-child(2),
.js .tech-group:nth-child(2),
.js .experience-entry:nth-child(2),
.js .client-project-card:nth-child(2) {
  transition-delay: 80ms;
}

.js .capability-card:nth-child(3),
.js .tech-group:nth-child(3),
.js .experience-entry:nth-child(3) {
  transition-delay: 160ms;
}

.js .capability-card:nth-child(4),
.js .experience-entry:nth-child(4) {
  transition-delay: 240ms;
}

.js .client-project-card:nth-child(3) { transition-delay: 160ms; }
.js .client-project-card:nth-child(4) { transition-delay: 240ms; }
.js .client-project-card:nth-child(5) { transition-delay: 320ms; }
.js .client-project-card:nth-child(6) { transition-delay: 400ms; }
```

- [ ] **Step 4: Add signal metric count-up styles**

In HTML, each `.signal` needs a `data-value` attribute on the `<strong>` element. Add CSS:

```css
.signal strong {
  --target: 0;
  --count: 0;
}

.signal.counting strong {
  animation: countUp 1000ms var(--ease) forwards;
}

/* Fallback for browsers without @property */
.signal[data-counting="true"] strong::after {
  content: attr(data-value);
}
```

- [ ] **Step 5: Add experience marker pulse trigger**

```css
.experience-entry .entry-marker.pulse {
  animation: markerPulse 600ms var(--ease);
}
```

- [ ] **Step 6: Update script.js — Theme management**

Replace entire `script.js` with:

```javascript
// Portfolio Dossier — Vanilla JS Module
// Theme, Scroll Spy, Reveals, Signal Count-Up, Marker Pulse

(function() {
  'use strict';

  const root = document.documentElement;
  root.classList.add('js');

  // ============================================
  // THEME MANAGEMENT
  // ============================================
  const themeToggle = document.querySelector('.theme-toggle');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');

  function getStoredTheme() {
    return localStorage.getItem('theme');
  }

  function setTheme(theme) {
    root.dataset.theme = theme;
    localStorage.setItem('theme', theme);
    updateToggleAria(theme);
  }

  function updateToggleAria(theme) {
    if (themeToggle) {
      const isDark = theme === 'dark';
      themeToggle.setAttribute('aria-pressed', isDark);
      themeToggle.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
    }
  }

  function toggleTheme() {
    const current = root.dataset.theme;
    const next = current === 'dark' ? 'light' : 'dark';
    setTheme(next);
  }

  // Initialize theme (inline script in head handles initial paint)
  // This ensures toggle ARIA is correct on load
  updateToggleAria(root.dataset.theme || (prefersDark.matches ? 'dark' : 'light'));

  if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
  }

  // Listen for system preference changes (only if no stored preference)
  prefersDark.addEventListener?.('change', (e) => {
    if (!getStoredTheme()) {
      setTheme(e.matches ? 'dark' : 'light');
    }
  });

  // ============================================
  // SCROLL SPY (ACTIVE NAV)
  // ============================================
  const sectionLinks = Array.from(document.querySelectorAll('[data-section]'));
  const sections = sectionLinks
    .map((link) => document.getElementById(link.dataset.section))
    .filter(Boolean);

  function setActiveSection(sectionId) {
    sectionLinks.forEach((link) => {
      const isActive = link.dataset.section === sectionId;
      if (isActive) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  sectionLinks.forEach((link) => {
    link.addEventListener('click', () => {
      setActiveSection(link.dataset.section);
    });
  });

  if ('IntersectionObserver' in window && sections.length > 0) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, {
      rootMargin: '-25% 0px -65% 0px',
      threshold: 0
    });

    sections.forEach((section) => sectionObserver.observe(section));
  } else {
    const updateSectionFromScroll = () => {
      const marker = window.scrollY + 140;
      const currentSection = sections.reduce((current, section) => (
        section.offsetTop <= marker ? section : current
      ), sections[0]);
      if (currentSection) {
        setActiveSection(currentSection.id);
      }
    };

    window.addEventListener('scroll', updateSectionFromScroll, { passive: true });
    updateSectionFromScroll();
  }

  // ============================================
  // REVEAL ON SCROLL
  // ============================================
  const revealElements = Array.from(document.querySelectorAll('.reveal'));
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  function revealAll() {
    revealElements.forEach((element) => element.classList.add('is-revealed'));
  }

  function observeReveals() {
    if (reducedMotionQuery.matches || !('IntersectionObserver' in window)) {
      revealAll();
      return;
    }

    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-revealed');
        observer.unobserve(entry.target);
      });
    }, {
      rootMargin: '0px 0px -10% 0px',
      threshold: 0.08
    });

    revealElements.forEach((element) => revealObserver.observe(element));
  }

  observeReveals();

  reducedMotionQuery.addEventListener?.('change', () => {
    if (reducedMotionQuery.matches) {
      revealAll();
    } else {
      revealElements.forEach((element) => element.classList.remove('is-revealed'));
      observeReveals();
    }
  });

  // ============================================
  // SIGNAL METRIC COUNT-UP
  // ============================================
  const signalStrip = document.querySelector('.signal-strip');
  const signalValues = signalStrip ? Array.from(signalStrip.querySelectorAll('.signal strong')) : [];

  function animateCountUp(element, target) {
    const duration = 1000;
    const start = performance.now();
    const isDecimal = target.includes('.');
    const targetNum = parseFloat(target);

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
      const current = targetNum * eased;
      element.textContent = isDecimal ? current.toFixed(1) : Math.round(current);
      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        element.textContent = target;
      }
    }

    requestAnimationFrame(tick);
  }

  function initSignalCountUp() {
    if (!signalStrip || reducedMotionQuery.matches) {
      // Reduced motion: show final values immediately
      signalValues.forEach((el) => {
        el.textContent = el.dataset.value || el.textContent;
      });
      return;
    }

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        signalValues.forEach((el, i) => {
          const target = el.dataset.value || el.textContent;
          setTimeout(() => animateCountUp(el, target), i * 100);
        });
        obs.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -20% 0px', threshold: 0.1 });

    observer.observe(signalStrip);
  }

  // ============================================
  // EXPERIENCE MARKER PULSE
  // ============================================
  const experienceEntries = Array.from(document.querySelectorAll('.experience-entry'));

  function initMarkerPulse() {
    if (reducedMotionQuery.matches) return;

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const marker = entry.target.querySelector('.entry-marker');
        if (marker) {
          marker.classList.add('pulse');
          setTimeout(() => marker.classList.remove('pulse'), 600);
        }
        obs.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -30% 0px', threshold: 0.1 });

    experienceEntries.forEach((entry) => observer.observe(entry));
  }

  // ============================================
  // INITIALIZATION
  // ============================================
  document.addEventListener('DOMContentLoaded', () => {
    initSignalCountUp();
    initMarkerPulse();
  });

})();
```

- [ ] **Step 7: Add entrance classes to HTML**

In `index.html`, add entrance classes to hero elements:
- `.hero-kicker` → add `class="hero-kicker entrance-1"`
- `.hero-name` (first line) → `class="hero-name entrance-2"`
- `.hero-name-accent` → `class="hero-name hero-name-accent entrance-3"`
- `.hero-intro` → `class="hero-intro entrance-4"`
- `.button` (each) → add `entrance-btn` with inline style `--delay: 320ms` etc.
- `.hero-meta` → `class="hero-meta entrance-5"`
- `.signal-strip` → add `class="signal-strip entrance-6"` and each `.signal` add `signal-entrance`
- Add `data-value` attribute to each `.signal strong` with the numeric value (e.g., `data-value="99.9"`)

- [ ] **Step 8: Test animations**

Open in browser. Verify:
- Entrance sequence plays on load (staggered)
- Scroll reveals work on all sections
- Signal metrics count up when strip enters viewport
- Experience markers pulse on scroll
- Theme toggle works during animations
- Reduced motion: all instant, no animations

---

### Task 5: Refine Micro-Interactions and Hover/Focus States

**Files:**
- Modify: `styles/main.css` (update hover, focus, active states)

**Interfaces:**
- Consumes: All interactive elements
- Produces: Polished, consistent micro-interactions

- [ ] **Step 1: Update button hover/focus**

```css
.button {
  transition: background var(--transition-fast), color var(--transition-fast), border-color var(--transition-fast), transform var(--transition-fast);
}

.button:hover {
  transform: translateY(-3px);
}

.button:focus-visible {
  outline: 3px solid var(--vermilion);
  outline-offset: 4px;
}

.button-primary:hover {
  background: var(--vermilion);
  border-color: var(--vermilion);
}

.button-secondary:hover {
  background: var(--mist);
  border-color: var(--teal);
  color: var(--teal);
}
```

- [ ] **Step 2: Update rail nav link hover/active**

```css
.rail-nav a {
  transition: color var(--transition-fast), transform var(--transition-fast);
}

.rail-nav a:hover {
  color: var(--ink);
  transform: translateX(3px);
}

.rail-nav a[aria-current="true"]::before {
  transition: background var(--transition-fast), border-color var(--transition-fast), transform var(--transition-fast);
}
```

- [ ] **Step 3: Update card hover states**

```css
.capability-card,
.client-project-card {
  transition: background var(--transition-base), transform var(--transition-base);
}

.capability-card:hover,
.client-project-card:hover {
  background: var(--white);
  transform: translateY(-4px);
}

.capability-card::after,
.client-project-card::after {
  transition: transform var(--transition-base);
  transform-origin: center;
}

.capability-card:hover::after,
.client-project-card:hover::after {
  transform: scaleX(1);
}
```

- [ ] **Step 4: Update project row hover**

```css
.project-row {
  transition: background var(--transition-fast), padding var(--transition-fast);
}

.project-row:hover {
  padding-right: 0;
  padding-left: 1rem;
  background: rgba(255, 253, 248, 0.8);
}

.project-row:hover .project-arrow {
  transform: translate(3px, -3px);
}

[data-theme="dark"] .project-row:hover {
  background: rgba(31, 29, 26, 0.5);
}
```

- [ ] **Step 5: Update tech pill hover**

```css
.tech-list li {
  transition: border-color var(--transition-fast), color var(--transition-fast);
  border: 1px solid transparent;
}

.tech-list li:hover {
  border-color: var(--teal);
  color: var(--teal);
}

[data-theme="dark"] .tech-list li:hover {
  border-color: var(--vermilion);
  color: var(--vermilion);
}
```

- [ ] **Step 6: Update client project card stack pill hover**

```css
.client-project-card .project-stack {
  transition: border-color var(--transition-fast), color var(--transition-fast);
  border: 1px solid transparent;
}

.client-project-card:hover .project-stack {
  border-color: var(--accent-color, var(--vermilion));
  color: var(--accent-color, var(--vermilion));
}
```

- [ ] **Step 7: Verify all interactions**

Test in browser:
- Buttons: hover lift, focus ring, dark mode colors
- Rail nav: hover translateX, active marker
- Cards: hover lift, bottom rule draw
- Project rows: hover shift, arrow move
- Tech pills: border/color change
- Stack pills: accent border/color
- All focus-visible states visible and consistent

---

### Task 6: Polish Responsive Layout and Edge Cases

**Files:**
- Modify: `styles/main.css` (refine responsive rules)

**Interfaces:**
- Consumes: Existing responsive breakpoints
- Produces: Pixel-perfect layout at all viewports

- [ ] **Step 1: Refine desktop (≥1050px) — already solid, verify**

- [ ] **Step 2: Refine narrow desktop (760–1049px)**

```css
@media (max-width: 1050px) {
  :root {
    --rail-width: var(--rail-width-narrow);
  }

  .reading-column {
    max-width: calc(var(--content-width) + 3rem);
  }

  .hero h1 {
    font-size: clamp(3.4rem, 11vw, 6.4rem);
  }

  .portrait-frame {
    width: 7.5rem;
    height: 7.5rem;
  }
}
```

- [ ] **Step 3: Refine mobile (≤759px) — enhance rail header grid**

```css
@media (max-width: 760px) {
  .site-shell {
    display: block;
  }

  .dossier-rail {
    position: relative;
    height: auto;
    padding: 1.25rem var(--page-gutter) 1.35rem;
    overflow: visible;
    border-right: none;
    border-bottom: 1px solid var(--line);
    backdrop-filter: none;
  }

  .dossier-rail::after {
    top: auto;
    right: var(--page-gutter);
    bottom: 0;
    left: var(--page-gutter);
    width: auto;
    height: 3px;
  }

  .rail-top {
    display: grid;
    grid-template-columns: 4.5rem 1fr auto;
    column-gap: 1rem;
    align-items: start;
  }

  .rail-mark {
    grid-column: 1 / -1;
    grid-row: 1;
    margin-bottom: 1rem;
  }

  .portrait-frame {
    grid-column: 1;
    grid-row: 2 / span 4;
    width: 4.5rem;
    height: 4.5rem;
    margin: 0;
    box-shadow: 5px 5px 0 var(--mist);
  }

  .portrait-frame::after {
    right: -5px;
    bottom: -5px;
    width: 0.8rem;
    height: 0.8rem;
  }

  .theme-toggle {
    grid-column: 3;
    grid-row: 1;
    justify-self: end;
    margin-top: 0;
  }

  .eyebrow {
    grid-column: 2;
    grid-row: 2;
    margin-bottom: 0;
  }

  .rail-name {
    grid-column: 2;
    grid-row: 3;
    max-width: 10ch;
    font-size: 1.65rem;
  }

  .rail-role,
  .rail-bio,
  .email-link {
    grid-column: 2;
  }

  .rail-role {
    grid-row: 4;
    margin-top: 0.35rem;
    margin-bottom: 0.35rem;
    font-size: 0.68rem;
  }

  .rail-bio {
    grid-row: 5;
    max-width: 42ch;
    font-size: 0.8rem;
  }

  .email-link {
    grid-row: 6;
    margin-top: 0.55rem;
    font-size: 0.64rem;
  }

  .rail-nav {
    grid-column: 1 / -1;
    display: flex;
    gap: 1.1rem;
    margin-top: 1.4rem;
    padding-top: 0.85rem;
    overflow-x: auto;
    scrollbar-width: none;
  }

  .rail-nav::-webkit-scrollbar {
    display: none;
  }

  .rail-nav a {
    flex: 0 0 auto;
    padding-left: 0.9rem;
    font-size: 0.7rem;
  }

  .rail-footer {
    display: none;
  }

  .reading-column {
    padding-top: 3rem;
    padding-bottom: 2.5rem;
  }

  .hero {
    min-height: auto;
    padding-bottom: 3rem;
  }

  .hero h1 {
    font-size: clamp(3.25rem, 18vw, 5.5rem);
  }

  .hero-meta {
    grid-template-columns: 1fr;
    gap: 1.1rem;
    margin-top: 2.5rem;
  }

  .signal-strip {
    grid-template-columns: 1fr;
    margin-top: 2.5rem;
  }

  .signal {
    padding: 1rem;
  }

  .section-heading {
    grid-template-columns: 2.6rem 1fr;
    gap: 0.7rem;
  }

  .section-index {
    padding-top: 0.4rem;
    font-size: 0.6rem;
  }

  .section-heading h2 {
    font-size: clamp(2.35rem, 13vw, 3.8rem);
  }

  .capability-grid,
  .tech-groups,
  .client-project-grid {
    grid-template-columns: 1fr;
  }

  .capability-card,
  .client-project-card {
    min-height: auto;
    padding: 1.25rem;
  }

  .tech-groups {
    gap: 1.8rem;
  }

  .experience-list {
    gap: 2.6rem;
  }

  .experience-entry {
    padding-left: 2.35rem;
  }

  .experience-list::before {
    left: 0.34rem;
  }

  .entry-marker {
    width: 0.78rem;
    height: 0.78rem;
  }

  .entry-heading {
    display: block;
  }

  .entry-heading h3 {
    margin-bottom: 0.25rem;
  }

  .entry-current {
    width: auto;
    margin-bottom: 0.45rem;
  }

  .project-row {
    grid-template-columns: 2.2rem minmax(0, 1fr) 1.25rem;
    gap: 0.7rem;
    min-height: 4.6rem;
  }

  .project-kind {
    display: none;
  }

  .site-footer {
    display: grid;
    gap: 0.6rem;
  }
}
```

- [ ] **Step 4: Refine small mobile (≤420px)**

```css
@media (max-width: 420px) {
  :root {
    --page-gutter: 1rem;
  }

  .rail-top {
    grid-template-columns: 4rem 1fr auto;
    column-gap: 0.8rem;
  }

  .portrait-frame {
    width: 4rem;
    height: 4rem;
  }

  .rail-name {
    font-size: 1.45rem;
  }

  .hero h1 {
    font-size: 3.1rem;
  }

  .hero-actions {
    display: grid;
  }

  .button {
    width: 100%;
    justify-content: center;
  }

  .project-title {
    font-size: 1.05rem;
  }

  .theme-toggle {
    width: 2.25rem;
    height: 2.25rem;
  }
}
```

- [ ] **Step 5: Test at all breakpoints**

Test in browser dev tools at: 375px, 420px, 768px, 1024px, 1440px, 1920px
Verify:
- No horizontal overflow
- Rail collapses correctly
- Theme toggle accessible at all sizes
- Nav scrollable on mobile
- Content readable, good line lengths
- Touch targets ≥44px

---

### Task 7: Reduced Motion and Accessibility Polish

**Files:**
- Modify: `styles/main.css` (reduced motion overrides)
- Modify: `script.js` (verify reduced motion handling)

**Interfaces:**
- Consumes: `prefers-reduced-motion` media query
- Produces: Fully accessible experience for motion-sensitive users

- [ ] **Step 1: Enhance reduced motion CSS**

```css
@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }

  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    transition-duration: 0.01ms !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
  }

  .js .reveal {
    opacity: 1;
    transform: none;
  }

  .entrance-1,
  .entrance-2,
  .entrance-3,
  .entrance-4,
  .entrance-5,
  .entrance-6,
  .entrance-7,
  .entrance-8,
  .entrance-9,
  .entrance-10,
  .entrance-btn,
  .signal-entrance {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
  }

  .signal-entrance .signal-rule::after {
    animation: none !important;
    width: 100% !important;
  }

  .signal strong {
    animation: none !important;
  }

  .experience-entry .entry-marker.pulse {
    animation: none !important;
  }

  .theme-toggle {
    transition: none !important;
  }
}
```

- [ ] **Step 2: Verify script.js reduced motion handling**

Confirm script.js:
- Checks `reducedMotionQuery.matches` at startup for reveals
- Listens for `change` event on media query
- Reveals all instantly when reduced motion enabled
- Re-enables observers when disabled
- Signal count-up shows final values instantly
- Marker pulse skipped

- [ ] **Step 3: Full accessibility audit**

Test with:
- Keyboard only (Tab, Shift+Tab, Enter, Space, Arrow keys)
- Screen reader (NVDA/VoiceOver) — verify landmarks, headings, labels
- Color contrast analyzer (both themes)
- Zoom 200% — no horizontal scroll, content readable
- Reduced motion enabled — no animations, all content visible

Fix any issues found.

---

### Task 8: Final Verification and Polish

**Files:**
- All project files

**Interfaces:**
- Consumes: Complete implementation
- Produces: Production-ready portfolio

- [ ] **Step 1: Content verification**

Verify all content present and correct:
- [ ] Hero: name, intro, 3 CTAs, meta DL (3 items), signal strip (3 metrics)
- [ ] Capabilities: 4 cards + 3 tech groups (Languages 4, Frameworks 8, Data 3)
- [ ] Experience: 7 entries (2019–2026), all bullets
- [ ] Client Projects: 6 cards (RMS, DevHome, Prospct, eShoper, Firoz, PayTic)
- [ ] Projects: 11 rows
- [ ] Footer: copyright, GitHub/LinkedIn links, back to top

- [ ] **Step 2: Link verification**

Click all links:
- [ ] Résumé PDF downloads
- [ ] GitHub profile opens
- [ ] LinkedIn profile opens
- [ ] RMS live site + GitHub
- [ ] DevHome live site
- [ ] Prospct live site + GitHub
- [ ] eShoper live site
- [ ] Firoz live site + GitHub
- [ ] PayTic live site
- [ ] All 11 project GitHub repos
- [ ] All links have `rel="noreferrer"` and `target="_blank"` where external

- [ ] **Step 3: Functional verification**

- [ ] Dark mode toggles, persists, no flash on reload
- [ ] Theme respects system preference on first visit (no localStorage)
- [ ] Scroll spy updates rail nav correctly
- [ ] Entrance animations play once on load
- [ ] Scroll reveals work on all sections
- [ ] Signal metrics count up
- [ ] Experience markers pulse
- [ ] All hover/focus states work
- [ ] Reduced motion: instant, no animations
- [ ] No console errors

- [ ] **Step 4: Performance check**

- [ ] Page loads fast (no blocking resources)
- [ ] CSS/JS minimal and efficient
- [ ] No layout shift (CLS = 0)
- [ ] Images optimized (avatar is 160×160 PNG)

- [ ] **Step 5: Cross-browser spot check**

Test in: Chrome, Firefox, Safari (if available)
Verify core functionality works.

---

## Execution Notes

- Tasks 1–3 can be done in parallel (HTML, CSS tokens, Typography)
- Task 4 (animations/JS) depends on Task 1 (theme toggle in HTML) and Task 2 (tokens)
- Task 5 (micro-interactions) depends on Task 2 (tokens)
- Task 6 (responsive) depends on Task 2, 3
- Task 7 (a11y) depends on all prior
- Task 8 (final) runs after all complete

**Estimated time:** 4–6 hours for careful implementation

---

**End of Plan**