# EmailBigData Client Project Card — Design Spec

## Goal

Add the public `email_data` project (EmailBigData) to the portfolio's **Client projects** section as card 07, matching the existing card system and keeping the grid visually complete with an odd number of cards.

## Scope

- Modify `index.html`: append one `<article class="client-project-card client-project-card--wide">` after the PayTic card in `#client-projects .client-project-grid`.
- Modify `styles/main.css`: styles for the wide closing card and its two-column inner layout on desktop, stacking on mobile.
- No changes to the rail, navigation section IDs, scripts, or other sections.

## Card content

- **Index:** `07`
- **Title:** `EmailBigData — B2B Email List & Mailing Platform`
- **Accent color:** `#0d9488` (deep teal; readable in light and dark themes)
- **Stack line:** `PHP, MySQL, PDO, JavaScript, Stripe, PayPal, CoinPayments, Heleket, FastSpring`
- **Summary:** `Engineered the production PHP/MySQL platform behind EmailBigData.com, where customers search, purchase, and download targeted B2B email lists.`
- **Bullets:**
  - `Built multi-role customer, employee, and admin portals for orders, list delivery, wallet top-ups, coupons, refunds, subscriptions, and notifications.`
  - `Integrated checkout and callback/webhook flows across five payment providers: Stripe, PayPal, CoinPayments, Heleket, and FastSpring.`
  - `Developed a ready-made and custom list catalog spanning job titles, industries, and regions, backed by category pages, a blog/CMS, and SEO tooling.`
  - `Centralized environment-backed configuration (SecureConfig) alongside parameterized PDO queries, CSRF tokens, and password hashing.`
- **Actions:**
  - Primary: `View Live Site` → `https://emailbigdata.com/`
  - Secondary: `View Source Code` → `https://github.com/hasanuzzamanpriyam/email_data`
  - Both open in a new tab with `rel="noreferrer"` and an `aria-hidden="true"` `↗` glyph, matching existing cards.

Content facts come from the repository README, file structure, and the live site. No secret values or repository internals beyond public feature names are included.

## Markup

```html
<article class="client-project-card client-project-card--wide" style="--accent-color: #0d9488;">
    <span class="card-index">07</span>
    <div class="client-project-wide">
        <div class="client-project-wide-main">
            <h3>EmailBigData — B2B Email List &amp; Mailing Platform</h3>
            <p class="project-stack">PHP, MySQL, PDO, JavaScript, Stripe, PayPal, CoinPayments, Heleket, FastSpring</p>
            <p>Engineered the production PHP/MySQL platform behind EmailBigData.com, where customers search, purchase, and download targeted B2B email lists.</p>
            <div class="card-actions">
                <a class="button button-primary" href="https://emailbigdata.com/" target="_blank" rel="noreferrer">
                    View Live Site <span aria-hidden="true">↗</span>
                </a>
                <a class="button button-secondary" href="https://github.com/hasanuzzamanpriyam/email_data" target="_blank" rel="noreferrer">
                    View Source Code <span aria-hidden="true">↗</span>
                </a>
            </div>
        </div>
        <ul>
            <li>Built multi-role customer, employee, and admin portals for orders, list delivery, wallet top-ups, coupons, refunds, subscriptions, and notifications.</li>
            <li>Integrated checkout and callback/webhook flows across five payment providers: Stripe, PayPal, CoinPayments, Heleket, and FastSpring.</li>
            <li>Developed a ready-made and custom list catalog spanning job titles, industries, and regions, backed by category pages, a blog/CMS, and SEO tooling.</li>
            <li>Centralized environment-backed configuration (SecureConfig) alongside parameterized PDO queries, CSRF tokens, and password hashing.</li>
        </ul>
    </div>
</article>
```

## Layout

The existing `.client-project-grid` is a two-column grid with `gap: 1px` and `background: var(--line-strong)` acting as the cell divider. A seventh normal card would leave an empty eighth cell exposing that dark line color as a large blank rectangle. Instead, card 07 spans both columns as a closing card:

- Base: `.client-project-card--wide` inherits all existing card styles (border via grid gap, padding, hover, accent, bullets, buttons).
- Desktop (`min-width: 761px`):
  - `.client-project-card--wide { grid-column: 1 / -1; }`
  - `.client-project-wide { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr); column-gap: clamp(1.75rem, 4vw, 3rem); align-items: start; padding-top: 1.5rem; }`
  - `.client-project-wide h3 { margin-top: 0; }` so the left title and right bullet list start on the same line, 1.5rem below the card index.
- Mobile (`max-width: 760px`): `.client-project-wide { grid-template-columns: 1fr; }` and the bullet list gets `margin-top: 1.25rem`.
- No empty grid cell is rendered at any width; all existing six cards keep their current layout and behavior.
- Card hover accent (bottom rule, stack chip border/text, bullet dashes) uses the existing `--accent-color` pattern.

## Out of scope

- Cleaning the `email_data` repository, rotating exposed credentials, or investigating the live-site spam injection. These are reported separately as security follow-ups.
- Adding other projects or changing existing card copy, counts, or styling.

## Verification

Browser checks against a local static server:

1. Desktop 1440×900 and 1024×768 (light and dark themes): `#client-projects` shows 7 cards; card 07 spans the full grid content width; no empty grid cell; both columns align; no overflow or clipped text; no horizontal page overflow.
2. Mobile 390×844 and 320×640: card 07 stacks title/summary/actions above bullets; no horizontal overflow; all buttons remain tappable, no rail regressions.
3. Link checks: card 07 live-site and source-code URLs, `target="_blank"`, `rel="noreferrer"`; headings and bullets render as written.
4. Existing rail/menu behavior unaffected; page loads with no console errors.
5. User's uncommitted content edits in `index.html` and `assets/Hasanuzzaman_Priyam.pdf` remain uncommitted and unstaged.
