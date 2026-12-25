# Compact Grouped Dossier Rail Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the long single-list rail with a compact identity header and two grouped nav labels so all 9 section links fit on a laptop screen, and add a mobile "Sections" disclosure menu.

**Architecture:** Static HTML/CSS/JS only. `index.html` gets the new rail markup; `styles/main.css` gets a compact desktop rail, grouped nav, short-viewport compaction, and mobile disclosure styles; `script.js` gets a small menu controller that reuses the existing scroll-spy's `setActiveSection` and keeps the closed mobile toggle label in sync.

**Tech Stack:** HTML5, CSS (custom properties, grid/flex), vanilla JS, agent-browser CLI for real-browser verification against `python -m http.server`.

## Global Constraints

- Spec: `docs/superpowers/specs/2026-12-25-compact-grouped-rail-design.md`
- No topbar, no new dependencies, no build step, no section content changes.
- All 9 `href`/`data-section` values stay unchanged: `#top`, `#capabilities`, `#experience`, `#client-projects`, `#projects`, `#job-search-agent`, `#document-intelligence`, `#customer-support-agent`, `#smartdesk`.
- Rail width stays `330px` (desktop ≥1051px) and `285px` (≤1050px); breakpoint for mobile stays `max-width: 760px`.
- **Do not `git push`.** Local commits only.
- Use agent-browser session `--session portfolio-rail` for every browser command; close it when done.
- Local server: `python -m http.server 8765 --bind 127.0.0.1` from `C:\Users\CT\Portfolio`, URL `http://127.0.0.1:8765/`.

---

### Task 1: Desktop compact grouped rail

**Files:**
- Modify: `index.html` (rail block, lines ~34–83)
- Modify: `styles/main.css` (rail block, lines ~145–444, plus `@media (max-width: 1050px)` if needed)
- Test: temp scripts under `C:\Users\CT\AppData\Local\Temp\opencode\` (not committed)

**Interfaces:**
- Produces DOM hooks used by Task 2: `.rail-head`, `.rail-identity`, `.rail-menu-toggle[aria-controls="rail-nav"]`, `.rail-menu-current[data-nav-current]`, `nav#rail-nav.rail-nav`, `.rail-nav-group`, `.rail-nav-label`, footer without `.rail-stack`.

- [ ] **Step 1: Start local server and capture baseline overflow (expected to fail)**

Start the server in the background from `C:\Users\CT\Portfolio`:
`python -m http.server 8765 --bind 127.0.0.1`

Open the page and measure the rail at 1366×768:
```powershell
agent-browser --session portfolio-rail open http://127.0.0.1:8765/
agent-browser --session portfolio-rail set viewport 1366 768
agent-browser --session portfolio-rail eval "(() => { const r = document.querySelector('.dossier-rail'); return { viewport: [innerWidth, innerHeight], clientHeight: r.clientHeight, scrollHeight: r.scrollHeight, overflow: r.scrollHeight - r.clientHeight }; })()"
```
Expected now: `overflow` is about +300 px (rail scrolls internally).

- [ ] **Step 2: Replace the rail markup in `index.html`**

Replace everything between `<div class="site-shell">` and `<main id="main-content" class="reading-column">` with:

```html
    <div class="site-shell">
        <aside class="dossier-rail" aria-label="Portfolio identity">
            <div class="rail-top">
                <div class="rail-head">
                    <a class="rail-mark" href="#top" aria-label="Back to top">
                        <span class="mark-glyph" aria-hidden="true">HP</span>
                        <span class="mark-label">Engineering dossier</span>
                    </a>

                    <button class="theme-toggle" type="button" aria-label="Switch to dark mode" aria-pressed="false" title="Toggle theme">
                      <svg class="icon-sun" aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>
                      <svg class="icon-moon" aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
                    </button>
                </div>

                <div class="rail-identity">
                    <div class="portrait-frame">
                        <img src="./assets/images/circular_avatar.png" alt="MD Hasanuzzaman Priyam" width="160"
                            height="160">
                    </div>
                    <p class="rail-name">Hasanuzzaman Priyam</p>
                </div>
                <p class="rail-role">Software Engineer</p>
                <a class="email-link" href="mailto:h.priyam1999@gmail.com">h.priyam1999@gmail.com</a>

                <button class="rail-menu-toggle" type="button" aria-expanded="false" aria-controls="rail-nav">
                    <span class="rail-menu-label">Sections</span>
                    <span class="rail-menu-current" data-nav-current>Overview</span>
                    <svg class="rail-menu-chevron" aria-hidden="true" width="16" height="16" viewBox="0 0 24 24"
                        fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"
                        stroke-linejoin="round">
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

- [ ] **Step 3: Rewrite the desktop rail CSS in `styles/main.css`**

Replace the block from `.dossier-rail {` (line ~151) through the end of the `@media (max-width: 760px) { .theme-toggle { ... } }` block (line ~444) with the following. Keep `.site-shell`, `.dossier-rail::after`, `.mark-glyph`, `.portrait-frame img`, `.eyebrow` base rule, `.availability`, `.status-dot`, and `.theme-toggle:hover/.icon-*` rules exactly as they are; the code below is the complete replacement block for that whole region (it includes the unchanged rules for clarity):

```css
.dossier-rail {
    position: sticky;
    top: 0;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 1.25rem;
    height: 100vh;
    padding: clamp(1rem, 1.8vw, 1.6rem) clamp(1.5rem, 3vw, 2.75rem);
    overflow-y: auto;
    background: var(--paper-deep);
    border-right: 1px solid var(--line);
    backdrop-filter: blur(14px);
}

.dossier-rail::after {
    position: absolute;
    top: 0;
    bottom: 0;
    right: -1px;
    width: 3px;
    background: linear-gradient(var(--vermilion), var(--teal));
    content: "";
}

.rail-top {
    display: flex;
    flex-direction: column;
}

.rail-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    margin-bottom: 1.35rem;
}

.rail-mark {
    display: inline-flex;
    align-items: center;
    gap: 0.65rem;
    font-family: var(--mono);
    font-size: 0.68rem;
    letter-spacing: 0.08em;
    text-decoration: none;
    text-transform: uppercase;
}

.rail-mark:hover {
    color: var(--vermilion);
}

.mark-glyph {
    display: grid;
    width: 2.1rem;
    height: 2.1rem;
    place-items: center;
    background: var(--ink);
    color: var(--paper);
    font-size: 0.68rem;
    font-weight: 800;
    letter-spacing: 0.02em;
}

.rail-identity {
    display: flex;
    align-items: center;
    gap: 0.9rem;
}

.portrait-frame {
    position: relative;
    flex: 0 0 auto;
    width: 4.25rem;
    height: 4.25rem;
    padding: 0.3rem;
    background: var(--white);
    border: 1px solid var(--line-strong);
    box-shadow: var(--shadow-strong);
}

.portrait-frame::after {
    position: absolute;
    right: -5px;
    bottom: -5px;
    width: 0.75rem;
    height: 0.75rem;
    background: var(--vermilion);
    content: "";
}

.portrait-frame img {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    object-fit: cover;
}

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

.eyebrow {
    margin: 0 0 0.55rem;
    color: var(--vermilion);
}

.rail-name {
    min-width: 0;
    margin: 0;
    font-family: var(--serif);
    font-size: clamp(1.4rem, 1.7vw, 1.6rem);
    font-weight: 500;
    line-height: 1;
    letter-spacing: -0.045em;
}

.rail-role {
  margin: 0.7rem 0 0;
  color: var(--teal);
  font-size: 0.7rem;
  letter-spacing: 0.1em;
}

.email-link {
    display: inline-block;
    width: fit-content;
    margin-top: 0.3rem;
    color: var(--ink);
    font-family: var(--mono);
    font-size: 0.66rem;
    text-decoration: underline;
    text-decoration-color: var(--vermilion);
    text-decoration-thickness: 2px;
    text-underline-offset: 0.28em;
}

.email-link:hover {
    color: var(--vermilion);
}

.rail-menu-toggle {
    display: none;
}

.rail-menu-current {
    margin-left: auto;
    color: var(--vermilion);
}

.rail-nav {
    display: grid;
    gap: 0.8rem;
    margin-top: 1.35rem;
    padding-top: 1rem;
    border-top: 1px solid var(--line-strong);
}

.rail-nav-group {
    display: grid;
    gap: 0.05rem;
}

.rail-nav-label {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    margin: 0 0 0.25rem;
    color: var(--graphite);
    font-family: var(--mono);
    font-size: 0.6rem;
    font-weight: 700;
    letter-spacing: 0.14em;
    text-transform: uppercase;
}

.rail-nav-label::after {
    flex: 1;
    height: 1px;
    background: var(--line);
    content: "";
}

.rail-nav a {
    position: relative;
    padding: 0.3rem 0 0.3rem 1.05rem;
    color: var(--graphite);
    font-size: 0.72rem;
    font-weight: 650;
    line-height: 1.25;
    letter-spacing: 0.08em;
    text-decoration: none;
    transition: color 180ms var(--ease), transform 180ms var(--ease);
}

.rail-nav a::before {
    position: absolute;
    top: 50%;
    left: 0;
    width: 0.35rem;
    height: 0.35rem;
    background: transparent;
    border: 1px solid var(--line-strong);
    border-radius: 50%;
    content: "";
    transform: translateY(-50%);
    transition: background 180ms var(--ease), border-color 180ms var(--ease), transform 180ms var(--ease);
}

.rail-nav a:hover {
    color: var(--ink);
    transform: translateX(3px);
}

.rail-nav a[aria-current="true"] {
    color: var(--ink);
}

.rail-nav a[aria-current="true"]::before {
    background: var(--vermilion);
    border-color: var(--vermilion);
    transform: translateY(-50%) scale(1.35);
}

.rail-footer {
    display: grid;
    gap: 0.3rem;
    padding-top: 0.85rem;
    border-top: 1px solid var(--line);
    color: var(--graphite);
    line-height: 1.45;
}

.availability {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    color: var(--ink);
    font-family: var(--sans);
    font-size: 0.78rem;
    font-weight: 700;
    letter-spacing: 0;
    text-transform: none;
}

.status-dot {
    width: 0.55rem;
    height: 0.55rem;
    background: var(--teal);
    border: 2px solid var(--white);
    border-radius: 50%;
    box-shadow: 0 0 0 1px var(--teal);
}

.rail-location {
    margin: 0;
    font-size: 0.64rem;
    font-weight: 600;
    letter-spacing: 0.09em;
    text-transform: uppercase;
}

/* Theme Toggle */
.theme-toggle {
  flex: 0 0 auto;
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

@media (max-height: 620px) and (min-width: 761px) {
    .dossier-rail {
        gap: 0.8rem;
        padding-top: 0.9rem;
        padding-bottom: 0.9rem;
    }

    .rail-head {
        margin-bottom: 0.8rem;
    }

    .rail-identity {
        gap: 0.75rem;
    }

    .portrait-frame {
        width: 3.5rem;
        height: 3.5rem;
    }

    .rail-name {
        font-size: 1.3rem;
    }

    .rail-role {
        margin-top: 0.45rem;
    }

    .rail-nav {
        gap: 0.55rem;
        margin-top: 0.8rem;
        padding-top: 0.7rem;
    }

    .rail-nav a {
        padding-top: 0.24rem;
        padding-bottom: 0.24rem;
    }

    .rail-footer {
        padding-top: 0.6rem;
    }

    .rail-location {
        display: none;
    }
}
```

Note: Do NOT delete the existing `@media (max-width: 760px)` block here; it is rewritten in Task 2. For now, leave it as-is except delete its `.theme-toggle` grid override and its `.rail-top`/`.rail-mark`/`.portrait-frame`/`.rail-name`/`.rail-role`/`.email-link`/`.rail-bio` grid rules only when Task 2 rewrites it — until then the page is mid-change.

- [ ] **Step 4: Measure desktop rail (expected to pass)**

Reload and evaluate at each viewport:
```powershell
agent-browser --session portfolio-rail set viewport 1366 768
agent-browser --session portfolio-rail open http://127.0.0.1:8765/
agent-browser --session portfolio-rail eval "(() => { const r = document.querySelector('.dossier-rail'); const links = [...document.querySelectorAll('.rail-nav a')]; const rr = r.getBoundingClientRect(); return { vp: [innerWidth, innerHeight], client: r.clientHeight, scroll: r.scrollHeight, overflow: r.scrollHeight - r.clientHeight, links: links.length, clipped: links.filter(a => { const b = a.getBoundingClientRect(); return b.top < rr.top || b.bottom > rr.bottom || b.right > rr.right + 0.5; }).map(a => a.textContent.trim()), wide: links.filter(a => a.scrollWidth > a.clientWidth + 1).map(a => a.textContent.trim()), groups: [...document.querySelectorAll('.rail-nav-label')].map(l => l.textContent.trim()), footer: document.querySelector('.rail-footer').innerText.replace(/\s+/g, ' ').trim() }; })()"
```
Expected: `overflow <= 0`, `links: 9`, `clipped: []`, `wide: []`, `groups: ["Portfolio","AI projects"]`, footer without stack text.

Repeat for `1440 900`, `1280 720`, `1280 650`, `1280 590` (short-viewport compaction: `rail-location` hidden), and `1024 768`. If any viewport reports `overflow > 0` or non-empty `clipped`/`wide`, tune the compact values (padding / font-size) in the new CSS until all pass — do not change the breakpoint or remove links.

- [ ] **Step 5: Commit**

```powershell
git add index.html styles/main.css
git commit -m "Compact the dossier rail and group section links"
```

---

### Task 2: Mobile section menu

**Files:**
- Modify: `styles/main.css` (`@media (max-width: 760px)` rail rules, `@media (max-width: 420px)` rail rules)
- Modify: `script.js` (scroll spy label sync + new menu block)
- Test: temp browser checks

**Interfaces:**
- Consumes: Task 1 DOM hooks (`#rail-nav`, `.rail-menu-toggle`, `[data-nav-current]`, `.rail-nav.is-open` toggling).
- Produces: `setMenuOpen(isOpen)` internal helper; `aria-expanded` reflects open state; `menuCurrent.textContent` mirrors active link text.

- [ ] **Step 1: Baseline mobile check (expected to fail the new behavior)**

At 390×844, confirm the old layout has no menu toggle:
```powershell
agent-browser --session portfolio-rail set viewport 390 844
agent-browser --session portfolio-rail open http://127.0.0.1:8765/
agent-browser --session portfolio-rail eval "(() => ({ toggleVisible: !!document.querySelector('.rail-menu-toggle') && getComputedStyle(document.querySelector('.rail-menu-toggle')).display !== 'none', navDisplay: getComputedStyle(document.querySelector('.rail-nav')).display }))()"
```
Expected now: `toggleVisible: false` (or markup missing until Task 1 is in place), `navDisplay: 'flex'` (old horizontal strip).

- [ ] **Step 2: Add the menu controller to `script.js`**

Near the top of the scroll-spy section, right after `const sectionLinks = ...`, add:
```js
  const menuCurrent = document.querySelector('[data-nav-current]');
```

Replace `setActiveSection` with:
```js
  function setActiveSection(sectionId) {
    let activeLabel = '';
    sectionLinks.forEach((link) => {
      const isActive = link.dataset.section === sectionId;
      if (isActive) {
        link.setAttribute('aria-current', 'true');
        activeLabel = link.textContent.trim();
      } else {
        link.removeAttribute('aria-current');
      }
    });
    if (menuCurrent && activeLabel) {
      menuCurrent.textContent = activeLabel;
    }
  }
```

After the closing `}` of the scroll-spy section (before `// REVEAL ON SCROLL`), add:
```js
  // ============================================
  // MOBILE SECTION MENU
  // ============================================
  const railNav = document.getElementById('rail-nav');
  const menuToggle = document.querySelector('.rail-menu-toggle');
  const desktopNavQuery = window.matchMedia('(min-width: 761px)');

  function setMenuOpen(isOpen) {
    if (!railNav || !menuToggle) return;
    railNav.classList.toggle('is-open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  }

  if (railNav && menuToggle) {
    menuToggle.addEventListener('click', () => {
      setMenuOpen(!railNav.classList.contains('is-open'));
    });

    railNav.addEventListener('click', (event) => {
      if (event.target.closest('a')) {
        setMenuOpen(false);
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && railNav.classList.contains('is-open')) {
        setMenuOpen(false);
        menuToggle.focus();
      }
    });

    desktopNavQuery.addEventListener?.('change', (event) => {
      if (event.matches) {
        setMenuOpen(false);
      }
    });
  }
```

- [ ] **Step 3: Rewrite the mobile rail CSS**

In `@media (max-width: 760px)`, replace the rules from `.dossier-rail {` through `.rail-footer { display: none; }` with (keep `.site-shell { display: block; }` as-is):

```css
    .dossier-rail {
        position: relative;
        height: auto;
        gap: 0;
        padding: 1.1rem var(--page-gutter) 1.25rem;
        overflow: visible;
    }

    .dossier-rail::after {
        top: auto;
        right: var(--page-gutter);
        bottom: 0;
        left: var(--page-gutter);
        width: auto;
        height: 3px;
    }

    .rail-head {
        margin-bottom: 0.9rem;
    }

    .rail-identity {
        gap: 0.8rem;
    }

    .portrait-frame {
        width: 3.75rem;
        height: 3.75rem;
        padding: 0.25rem;
    }

    .portrait-frame::after {
        right: -4px;
        bottom: -4px;
        width: 0.65rem;
        height: 0.65rem;
    }

    .eyebrow {
        margin-bottom: 0;
    }

    .rail-name {
        font-size: 1.45rem;
    }

    .rail-role {
        margin-top: 0.55rem;
        font-size: 0.64rem;
    }

    .email-link {
        margin-top: 0.25rem;
        font-size: 0.64rem;
    }

    .rail-menu-toggle {
        display: flex;
        align-items: center;
        gap: 0.6rem;
        width: 100%;
        margin-top: 0.9rem;
        padding: 0.7rem 0.85rem;
        background: var(--white);
        border: 1px solid var(--line-strong);
        border-radius: var(--radius);
        color: var(--ink);
        font-family: var(--mono);
        font-size: 0.68rem;
        font-weight: 700;
        letter-spacing: 0.1em;
        text-align: left;
        text-transform: uppercase;
        cursor: pointer;
    }

    .rail-menu-toggle:focus-visible {
        outline: 3px solid var(--vermilion);
        outline-offset: 2px;
    }

    .rail-menu-chevron {
        flex: 0 0 auto;
        width: 0.85rem;
        height: 0.85rem;
        transition: transform 180ms var(--ease);
    }

    .rail-menu-toggle[aria-expanded="true"] .rail-menu-chevron {
        transform: rotate(180deg);
    }

    html:not(.js) .rail-menu-toggle {
        display: none;
    }

    .rail-nav {
        display: grid;
        gap: 0.85rem;
        margin-top: 0.7rem;
        padding: 0.9rem 0.85rem 0.75rem;
        background: var(--white);
        border: 1px solid var(--line-strong);
        border-radius: var(--radius);
    }

    .js .rail-nav {
        display: none;
    }

    .js .rail-nav.is-open {
        display: grid;
    }

    .rail-nav a {
        padding: 0.58rem 0 0.58rem 1.05rem;
        font-size: 0.74rem;
    }

    .rail-footer {
        display: none;
    }
```

In `@media (max-width: 420px)`, replace the `.rail-top`, `.theme-toggle`, `.portrait-frame`, `.rail-name` rules with:
```css
  .theme-toggle {
    width: 2.25rem;
    height: 2.25rem;
  }

  .portrait-frame {
    width: 3.25rem;
    height: 3.25rem;
  }

  .rail-name {
    font-size: 1.3rem;
  }
```
Keep `:root { --page-gutter: 1rem; }`, the `.hero h1`, `.hero-actions`, `.button`, `.project-title` rules unchanged.

- [ ] **Step 4: Verify mobile behavior**

At 390×844, run these checks (reload after CSS/JS edits):

1. Default state (menu closed):
```powershell
agent-browser --session portfolio-rail eval "(() => { const t = document.querySelector('.rail-menu-toggle'); const n = document.getElementById('rail-nav'); return { toggleDisplay: getComputedStyle(t).display, expanded: t.getAttribute('aria-expanded'), label: t.innerText.replace(/\s+/g, ' ').trim(), navDisplay: getComputedStyle(n).display, bodyOverflowX: document.documentElement.scrollWidth - document.documentElement.clientWidth }; })()"
```
Expected: `toggleDisplay: 'flex'`, `expanded: 'false'`, label `SECTIONS OVERVIEW` (uppercase from CSS), `navDisplay: 'none'`, `bodyOverflowX: 0`.

2. Open via click, check panel and touch row height:
```powershell
agent-browser --session portfolio-rail click ".rail-menu-toggle"
agent-browser --session portfolio-rail eval "(() => { const t = document.querySelector('.rail-menu-toggle'); const n = document.getElementById('rail-nav'); const rows = [...n.querySelectorAll('a')].map(a => Math.round(a.getBoundingClientRect().height)); return { expanded: t.getAttribute('aria-expanded'), navDisplay: getComputedStyle(n).display, links: rows.length, minRow: Math.min(...rows), groups: [...n.querySelectorAll('.rail-nav-label')].map(l => l.textContent.trim()) }; })()"
```
Expected: `expanded: 'true'`, `navDisplay: 'grid'`, `links: 9`, `minRow >= 36`, `groups: ["Portfolio","AI projects"]`.

3. Click "Experience" link → menu closes, URL hash `#experience`, toggle label updates to Experience:
```powershell
agent-browser --session portfolio-rail click "#rail-nav a[href='#experience']"
agent-browser --session portfolio-rail eval "(() => { const t = document.querySelector('.rail-menu-toggle'); const n = document.getElementById('rail-nav'); return { hash: location.hash, expanded: t.getAttribute('aria-expanded'), navDisplay: getComputedStyle(n).display, label: t.innerText.replace(/\s+/g, ' ').trim(), active: document.querySelector('#rail-nav a[aria-current=\"true\"]').textContent.trim() }; })()"
```
Expected: `hash: '#experience'`, `expanded: 'false'`, `navDisplay: 'none'`, label includes `Experience`, `active: 'Experience'`.

4. Escape closes and restores focus:
Reopen the menu, press Escape, then:
```powershell
agent-browser --session portfolio-rail eval "(() => ({ expanded: document.querySelector('.rail-menu-toggle').getAttribute('aria-expanded'), focusOnToggle: document.activeElement === document.querySelector('.rail-menu-toggle'), navDisplay: getComputedStyle(document.getElementById('rail-nav')).display }))()"
```
Expected: `expanded: 'false'`, `focusOnToggle: true`, `navDisplay: 'none'`.

5. Resize back to desktop (1180×800): nav must be visible (`display: grid`), toggle hidden, `aria-expanded` reset to `false`.

6. No-JS fallback simulation: remove the `js` class in the page and check:
```powershell
agent-browser --session portfolio-rail eval "(() => { document.documentElement.classList.remove('js'); const t = document.querySelector('.rail-menu-toggle'); const n = document.getElementById('rail-nav'); const out = { toggleDisplay: getComputedStyle(t).display, navDisplay: getComputedStyle(n).display }; document.documentElement.classList.add('js'); return out; })()"
```
Expected: `toggleDisplay: 'none'`, `navDisplay: 'grid'`.

- [ ] **Step 5: Commit**

```powershell
git add styles/main.css script.js
git commit -m "Add grouped mobile section menu for the dossier rail"
```

---

### Task 3: Full verification sweep and visual check

**Files:**
- Verify only: `index.html`, `styles/main.css`, `script.js`
- If fixes are needed, amend the relevant CSS/JS and commit with a `fix:` message.

- [ ] **Step 1: Desktop pass across viewports**

For each of `1440 900`, `1366 768`, `1280 720`, `1280 650`, `1280 560`, `1024 768`, run the Task 1 Step 4 eval and require `overflow <= 0`, `links: 9`, `clipped: []`, `wide: []`.

- [ ] **Step 2: Scroll-spy and theme checks (desktop 1366×768)**

```powershell
agent-browser --session portfolio-rail eval "(() => { document.getElementById('smartdesk').scrollIntoView(); return document.querySelector('.rail-nav a[aria-current=\"true\"]').textContent.trim(); })()"
```
After a short wait (`agent-browser wait --fn "document.querySelector('.rail-nav a[aria-current=\"true\"]').textContent.trim() === 'SmartDesk Service Desk'"`), also check `document.querySelector('[data-nav-current]').textContent.trim() === 'SmartDesk Service Desk'`, then scroll back to top and confirm Overview re-activates.

Theme: click `.theme-toggle`, confirm `document.documentElement.dataset.theme === 'dark'` and `aria-pressed === 'true'`; click again to return to light. Switch to dark again and capture a desktop screenshot to `C:\Users\CT\AppData\Local\Temp\opencode\rail-desktop-dark.png`, then return to light.

- [ ] **Step 3: Mobile pass and screenshots**

At 390×844 and 360×640: repeat Task 2 Step 4 checks 1–3; confirm `bodyOverflowX: 0`. Take a screenshot with the menu open at 390×844 (`rail-mobile-open.png`) and closed (`rail-mobile-closed.png`), plus a desktop screenshot at 1366×768 (`rail-desktop-light.png`). View them with the read tool to confirm: no clipped labels, aligned toggle/theme row, balanced spacing, readable contrast in light and dark.

- [ ] **Step 4: Console errors check**

Use agent-browser console output (`agent-browser --session portfolio-rail console`) and confirm no errors from `script.js` or `main.css` (Google Analytics/network errors from the offline environment are environmental, not regressions).

- [ ] **Step 5: Close browser/server and final commit if anything changed**

```powershell
agent-browser --session portfolio-rail close
git status --short
git log --oneline -5
```
Do NOT push. Report final commit hashes and verification results.

---

## Self-Review

- Spec coverage: markup → Task 1 Step 2; desktop layout/grouped nav/footer/height compaction → Task 1 Step 3; mobile layout + disclosure → Task 2 Step 3; JS behavior (toggle, link close, Escape + focus, resize reset, label sync) → Task 2 Step 2; accessibility → Tasks 1–2 markup + Task 3 checks; verification matrix → Task 3; no-push rule → Global Constraints.
- Placeholder scan: no TBD/TODO; every code step includes the code; tuning guidance names exact values to adjust.
- Consistency: selectors `#rail-nav`, `.rail-menu-toggle`, `[data-nav-current]`, `.rail-nav.is-open`, `.rail-nav-label`, `.rail-nav-group`, `.rail-head`, `.rail-identity` match across HTML, CSS, JS, and test steps.
