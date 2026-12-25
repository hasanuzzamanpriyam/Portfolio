# EmailBigData Client Project Card Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add the EmailBigData project as card 07 in the portfolio's Client projects section, with a full-width closing layout on desktop and stacked layout on mobile.

**Architecture:** Static HTML and CSS only. Append one `<article>` to `#client-projects .client-project-grid` and add a handful of CSS rules for the wide card's inner two-column grid. No JavaScript, dependencies, or build step.

**Tech Stack:** HTML5, CSS Grid, existing design tokens and card styles in `styles/main.css`; verification via local Python static server + agent-browser.

## Global Constraints

- No new dependencies and no build step.
- All 9 existing rail `href`/`data-section` values remain unchanged: `#top`, `#capabilities`, `#experience`, `#client-projects`, `#projects`, `#job-search-agent`, `#document-intelligence`, `#customer-support-agent`, `#smartdesk`.
- Never run `git push`.
- User's uncommitted content edits in `index.html` (hero intro paragraph, "Download Resume", "3+ years") and the pre-existing modified `assets/Hasanuzzaman_Priyam.pdf` must remain untouched and unstaged.
- Commit only the feature hunks: `styles/main.css` and the card-07 insertion in `index.html`.
- Spec: `docs/superpowers/specs/2026-12-25-emailbigdata-client-project-card-design.md`.

## File Structure

- **Modify `index.html`** — insert card 07 markup after the PayTic card, before the closing `</div>` of `.client-project-grid` (around lines 501–518).
- **Modify `styles/main.css`** — add `.client-project-wide`, `.client-project-card--wide`, and the `min-width: 761px` span/two-column rules after `.client-project-card .card-actions` (around line 1008).
- **Create `C:\Users\CT\AppData\Local\Temp\opencode\emailbigdata-card-check.ps1`** — browser regression check for card 07 content, span/layout, links, overflow, and mobile stacking.

---

### Task 1: Add EmailBigData card 07 and wide closing layout

**Files:**
- Modify: `C:\Users\CT\Portfolio\index.html` (append card in `#client-projects .client-project-grid`, after the PayTic `</article>`)
- Modify: `C:\Users\CT\Portfolio\styles\main.css` (after `.client-project-card .card-actions` rule)
- Test: `C:\Users\CT\AppData\Local\Temp\opencode\emailbigdata-card-check.ps1`

**Interfaces:**
- Consumes: existing `.client-project-grid`, `.client-project-card`, `.card-index`, `.project-stack`, `.card-actions`, `.button`, `--accent-color`, and CSS variables from `:root` / `[data-theme="dark"]`.
- Produces: 7th `article.client-project-card.client-project-card--wide` in `#client-projects`; new classes `.client-project-wide` and `.client-project-wide-main`; accent `--accent-color: #0d9488`.

- [ ] **Step 1: Write the failing browser check**

Create `C:\Users\CT\AppData\Local\Temp\opencode\emailbigdata-card-check.ps1` with:

```powershell
$ErrorActionPreference = 'Continue'
$session = 'portfolio-rail'
$url = 'http://127.0.0.1:8765/'
$exe = 'C:\Users\CT\AppData\Roaming\npm\node_modules\agent-browser\bin\agent-browser-win32-x64.exe'
$tmp = 'C:/Users/CT/AppData/Local/Temp/opencode'
$script:failures = @()

function Invoke-Ab {
    param([Parameter(ValueFromRemainingArguments = $true)][string[]]$ArgsList)
    $out = & $exe --session $session @ArgsList 2>$null
    if ($LASTEXITCODE -ne 0) { throw "agent-browser failed: $($ArgsList -join ' ')" }
    return ($out -join "`n")
}
function Eval-Json { param([string]$Js) return ((Invoke-Ab eval $Js) | ConvertFrom-Json) }
function Assert-True { param([bool]$Condition, [string]$Message) if (-not $Condition) { $script:failures += $Message; Write-Output "FAIL: $Message" } }

$stateJs = @"
(() => {
  const grid = document.getElementById('client-projects').querySelector('.client-project-grid');
  const cards = [...grid.querySelectorAll(':scope > .client-project-card')];
  const last = cards[cards.length - 1];
  const gridR = grid.getBoundingClientRect();
  const lastR = last ? last.getBoundingClientRect() : null;
  const firstR = cards[0] ? cards[0].getBoundingClientRect() : null;
  const secondR = cards[1] ? cards[1].getBoundingClientRect() : null;
  const wide = last ? last.querySelector('.client-project-wide') : null;
  const wideCS = wide ? getComputedStyle(wide) : null;
  const main = wide ? wide.querySelector('.client-project-wide-main') : null;
  const list = wide ? wide.querySelector('ul') : null;
  const h3 = last ? last.querySelector('h3') : null;
  const links = last ? [...last.querySelectorAll('.card-actions a')] : [];
  const trackCount = wideCS ? wideCS.gridTemplateColumns.trim().split(/\s+/).length : 0;
  const visibleInGrid = lastR ? lastR.left >= gridR.left - 1 && lastR.right <= gridR.right + 1 : false;
  return {
    count: cards.length,
    lastIndex: last ? last.querySelector('.card-index').textContent.trim() : null,
    isWide: last ? last.classList.contains('client-project-card--wide') : false,
    title: h3 ? h3.textContent.trim().replace(/\u2014/g, '--') : null,
    stack: last ? last.querySelector('.project-stack').textContent.trim() : null,
    bullets: list ? list.querySelectorAll('li').length : 0,
    wideText: last ? last.innerText.replace(/\s+/g, ' ').trim() : '',
    accent: last ? last.style.getPropertyValue('--accent-color').trim() : null,
    cardLeft: lastR ? Math.round(lastR.left * 10) / 10 : null,
    cardRight: lastR ? Math.round(lastR.right * 10) / 10 : null,
    cardW: lastR ? Math.round(lastR.width) : null,
    gridLeft: Math.round(gridR.left * 10) / 10,
    gridRight: Math.round(gridR.right * 10) / 10,
    firstLeft: firstR ? Math.round(firstR.left * 10) / 10 : null,
    secondRight: secondR ? Math.round(secondR.right * 10) / 10 : null,
    sameColLeft: lastR && firstR ? Math.abs(lastR.left - firstR.left) <= 1.5 : false,
    sameColRight: lastR && secondR ? Math.abs(lastR.right - secondR.right) <= 1.5 : false,
    trackCount: trackCount,
    h3Top: h3 ? Math.round(h3.getBoundingClientRect().top * 10) / 10 : null,
    listTop: list ? Math.round(list.getBoundingClientRect().top * 10) / 10 : null,
    listLeft: list ? Math.round(list.getBoundingClientRect().left * 10) / 10 : null,
    mainRight: main ? Math.round(main.getBoundingClientRect().right * 10) / 10 : null,
    links: links.map(a => ({ href: a.getAttribute('href'), text: a.innerText.replace(/\s+/g, ' ').trim().replace(/\u2197/g, '^'), target: a.getAttribute('target'), rel: a.getAttribute('rel'), visible: a.getBoundingClientRect().width > 20 && a.getBoundingClientRect().height > 20 })),
    overflowX: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    navLinks: document.querySelectorAll('#rail-nav a').length,
    visibleInGrid: visibleInGrid
  };
})()
"@

$srv = Start-Process -FilePath python -ArgumentList '-m','http.server','8765','--bind','127.0.0.1' -WorkingDirectory 'C:\Users\CT\Portfolio' -WindowStyle Hidden -PassThru
Start-Sleep -Milliseconds 900
try {
    & $exe --session $session close 2>$null | Out-Null

    # ---------- Desktop 1440x900 ----------
    Invoke-Ab set viewport 1440 900 | Out-Null
    Invoke-Ab open ($url + '?card=1') | Out-Null
    Start-Sleep -Milliseconds 700
    $d = Eval-Json $stateJs

    Assert-True ($d.count -eq 7) "1440: expected 7 client cards, got $($d.count)"
    Assert-True ($d.isWide -eq $true) "1440: card 07 missing client-project-card--wide"
    Assert-True ($d.lastIndex -eq '07') "1440: card index '$($d.lastIndex)'"
    Assert-True ($d.title -eq 'EmailBigData -- B2B Email List & Mailing Platform') "1440: title '$($d.title)'"
    Assert-True ($d.stack -eq 'PHP, MySQL, PDO, JavaScript, Stripe, PayPal, CoinPayments, Heleket, FastSpring') "1440: stack '$($d.stack)'"
    Assert-True ($d.bullets -eq 4) "1440: expected 4 bullets, got $($d.bullets)"
    Assert-True ($d.accent -eq '#0d9488') "1440: accent '$($d.accent)'"
    foreach ($phrase in @(
        'Engineered the production PHP/MySQL platform behind EmailBigData.com',
        'Multi-role customer, employee, and admin portals',
        'wallet top-ups, coupons, refunds, subscriptions, and notifications',
        'five payment providers: Stripe, PayPal, CoinPayments, Heleket, and FastSpring',
        'ready-made and custom list catalog spanning job titles, industries, and regions',
        'category pages, a blog/CMS, and SEO tooling',
        'SecureConfig',
        'parameterized PDO queries, CSRF tokens, and password hashing'
    )) { Assert-True ($d.wideText.Contains($phrase)) "1440: card text missing '$phrase'" }
    Assert-True ($d.visibleInGrid -eq $true) "1440: card 07 outside grid bounds"
    Assert-True ($d.sameColLeft -and $d.sameColRight) "1440: card 07 does not span both columns (left $($d.cardLeft) vs $($d.firstLeft), right $($d.cardRight) vs $($d.secondRight))"
    Assert-True ($d.trackCount -eq 2) "1440: .client-project-wide expected 2 columns, got $($d.trackCount)"
    Assert-True ([math]::Abs($d.h3Top - $d.listTop) -le 1.5) "1440: h3 top $($d.h3Top) vs bullets top $($d.listTop) not aligned"
    Assert-True ($d.listLeft -gt $d.mainRight) "1440: bullets column left $($d.listLeft) not right of main column right $($d.mainRight)"
    Assert-True ($d.overflowX -eq 0) "1440: horizontal overflow $($d.overflowX)"
    Assert-True ($d.navLinks -eq 9) "1440: rail links $($d.navLinks)"
    Assert-True ($d.links.Count -eq 2) "1440: expected 2 action links, got $($d.links.Count)"
    $live = $d.links | Where-Object { $_.href -eq 'https://emailbigdata.com/' }
    $src = $d.links | Where-Object { $_.href -eq 'https://github.com/hasanuzzamanpriyam/email_data' }
    Assert-True ($null -ne $live -and $live.visible) "1440: live site link missing/hidden"
    Assert-True ($null -ne $src -and $src.visible) "1440: source link missing/hidden"
    foreach ($l in $d.links) {
        Assert-True ($l.target -eq '_blank' -and $l.rel -eq 'noreferrer') "1440: link $($l.href) target/rel '$($l.target)'/'$($l.rel)'"
        Assert-True ($l.text.EndsWith('^')) "1440: link '$($l.text)' missing arrow glyph"
    }
    Write-Output "OK 1440x900: cards=$($d.count) index=$($d.lastIndex) span=$($d.cardLeft)-$($d.cardRight) cols=$($d.trackCount) h3Top=$($d.h3Top) listTop=$($d.listTop) overflowX=$($d.overflowX)"
    Invoke-Ab screenshot "$tmp/emailbigdata-card-desktop-light.png" | Out-Null

    # Dark theme
    Invoke-Ab click '.theme-toggle' | Out-Null
    Start-Sleep -Milliseconds 300
    $dark = Eval-Json "(() => { const c = document.querySelector('.client-project-card--wide'); const b = c.querySelector('.client-project-wide ul li'); return { theme: document.documentElement.dataset.theme, bg: getComputedStyle(c).backgroundColor, liColor: getComputedStyle(b).color, h: Math.round(c.getBoundingClientRect().height), visible: c.getBoundingClientRect().width > 300 }; })()"
    Assert-True ($dark.theme -eq 'dark') "dark: theme '$($dark.theme)'"
    Assert-True ($dark.visible -eq $true -and $dark.h -gt 150) "dark: wide card hidden or collapsed (h=$($dark.h))"
    Write-Output "OK dark: theme=$($dark.theme) bg=$($dark.bg) liColor=$($dark.liColor) height=$($dark.h)"
    Invoke-Ab screenshot "$tmp/emailbigdata-card-desktop-dark.png" | Out-Null
    Invoke-Ab click '.theme-toggle' | Out-Null
    Start-Sleep -Milliseconds 200

    # ---------- 1024x768 ----------
    Invoke-Ab set viewport 1024 768 | Out-Null
    Invoke-Ab open ($url + '?card=1024') | Out-Null
    Start-Sleep -Milliseconds 600
    $d = Eval-Json $stateJs
    Assert-True ($d.count -eq 7 -and $d.sameColLeft -and $d.sameColRight -and $d.trackCount -eq 2) "1024: 7-card span/two-column failed (count=$($d.count), cols=$($d.trackCount))"
    Assert-True ($d.overflowX -eq 0) "1024: horizontal overflow $($d.overflowX)"
    Write-Output "OK 1024x768: cards=$($d.count) span=$($d.cardLeft)-$($d.cardRight) cols=$($d.trackCount) overflowX=$($d.overflowX)"

    # ---------- Mobile 390x844 ----------
    Invoke-Ab set viewport 390 844 | Out-Null
    Invoke-Ab open ($url + '?card=mobile') | Out-Null
    Start-Sleep -Milliseconds 600
    $d = Eval-Json $stateJs
    Assert-True ($d.count -eq 7) "390: expected 7 cards, got $($d.count)"
    Assert-True ($d.trackCount -eq 1) "390: expected stacked 1 column, got $($d.trackCount)"
    Assert-True ($d.sameColLeft -and [math]::Abs($d.cardRight - $d.gridRight) -le 2) "390: wide card not full width (card $($d.cardLeft)-$($d.cardRight), grid $($d.gridLeft)-$($d.gridRight))"
    Assert-True ($d.listTop -gt $d.h3Top) "390: bullets should stack below title (listTop $($d.listTop), h3Top $($d.h3Top))"
    Assert-True ($d.overflowX -eq 0) "390: horizontal overflow $($d.overflowX)"
    Assert-True ($d.links.Count -eq 2 -and ($d.links | Where-Object { -not $_.visible }).Count -eq 0) "390: action links not fully visible"
    $d2 = Eval-Json "(() => { const g = document.getElementById('client-projects').querySelector('.client-project-grid').getBoundingClientRect(); const c = document.querySelector('.client-project-card--wide').getBoundingClientRect(); const ls = [...document.querySelectorAll('.client-project-card--wide .card-actions a')].map(a => a.getBoundingClientRect()); return { cardBottomInGrid: c.right <= g.right + 1 && c.left >= g.left - 1, linksInside: ls.every(r => r.left >= c.left - 1 && r.right <= c.right + 1) }; })()"
    Assert-True ($d2.cardBottomInGrid -eq $true) "390: wide card overflows grid horizontally"
    Assert-True ($d2.linksInside -eq $true) "390: action buttons overflow card horizontally"
    Write-Output "OK 390x844: cards=$($d.count) cols=$($d.trackCount) card=$($d.cardLeft)-$($d.cardRight) h3Top=$($d.h3Top) listTop=$($d.listTop) overflowX=$($d.overflowX)"
    Invoke-Ab eval "(() => { document.querySelector('.client-project-card--wide').scrollIntoView({ block: 'center' }); return 'ok'; })()" | Out-Null
    Start-Sleep -Milliseconds 400
    Invoke-Ab screenshot "$tmp/emailbigdata-card-mobile.png" | Out-Null

    # ---------- Narrow 320x640 ----------
    Invoke-Ab set viewport 320 640 | Out-Null
    Invoke-Ab open ($url + '?card=320') | Out-Null
    Start-Sleep -Milliseconds 600
    $d = Eval-Json $stateJs
    Assert-True ($d.count -eq 7 -and $d.trackCount -eq 1) "320: expected 7 cards / 1 column, got $($d.count)/$($d.trackCount)"
    Assert-True ($d.overflowX -eq 0) "320: horizontal overflow $($d.overflowX)"
    Assert-True ($d.links.Count -eq 2 -and ($d.links | Where-Object { -not $_.visible }).Count -eq 0) "320: action links not visible"
    Write-Output "OK 320x640: cards=$($d.count) cols=$($d.trackCount) cardW=$($d.cardW) overflowX=$($d.overflowX)"

    # ---------- Rail unchanged ----------
    $rail = Eval-Json "(() => { const ids = [...document.querySelectorAll('#rail-nav a')].map(a => a.getAttribute('data-section')); return { ids: ids.join(','), hrefs: [...document.querySelectorAll('#rail-nav a')].map(a => a.getAttribute('href')).join(',') }; })()"
    Assert-True ($rail.ids -eq 'top,capabilities,experience,client-projects,projects,job-search-agent,document-intelligence,customer-support-agent,smartdesk') "rail data-sections changed: $($rail.ids)"
    Assert-True ($rail.hrefs -eq '#top,#capabilities,#experience,#client-projects,#projects,#job-search-agent,#document-intelligence,#customer-support-agent,#smartdesk') "rail hrefs changed: $($rail.hrefs)"

    $errs = (Invoke-Ab errors)
    Assert-True ($errs -match 'No errors|no errors|^$') "page errors: $($errs.Trim())"
    Write-Output "errors: $($errs.Trim())"
}
finally {
    Stop-Process -Id $srv.Id -Force -ErrorAction SilentlyContinue
}
if ($script:failures.Count -gt 0) { Write-Output "FAILED: $($script:failures.Count) assertion(s)"; exit 1 }
Write-Output "PASS: EmailBigData card 07 content, full-width span, two-column desktop, stacked mobile, links, rail unchanged"
exit 0
```

- [ ] **Step 2: Run the check and verify it fails**

Run: `powershell.exe -NoProfile -ExecutionPolicy Bypass -File "C:/Users/CT/AppData/Local/Temp/opencode/emailbigdata-card-check.ps1"`
Expected: FAIL — `1440: expected 7 client cards, got 6` (plus dependent failures), exit code 1.

- [ ] **Step 3: Add card 07 markup to `index.html`**

Insert immediately after the PayTic `</article>` and before the closing `</div>` of `.client-project-grid`:

```html
                    <article class="client-project-card client-project-card--wide" style="--accent-color: #0d9488;">
                        <span class="card-index">07</span>
                        <div class="client-project-wide">
                            <div class="client-project-wide-main">
                                <h3>EmailBigData — B2B Email List &amp; Mailing Platform</h3>
                                <p class="project-stack">PHP, MySQL, PDO, JavaScript, Stripe, PayPal, CoinPayments, Heleket, FastSpring</p>
                                <p>Engineered the production PHP/MySQL platform behind EmailBigData.com, where customers search, purchase, and download targeted B2B email lists.</p>
                                <div class="card-actions">
                                    <a class="button button-primary" href="https://emailbigdata.com/" target="_blank"
                                        rel="noreferrer">
                                        View Live Site <span aria-hidden="true">↗</span>
                                    </a>
                                    <a class="button button-secondary"
                                        href="https://github.com/hasanuzzamanpriyam/email_data" target="_blank"
                                        rel="noreferrer">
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

The oldString for the edit is the existing PayTic closing block:

```html
                        </div>
                    </article>
                </div>
            </section>

            <section id="projects"
```

Replace it with the same closing lines, inserting the new card between `</article>` and `</div>`.

- [ ] **Step 4: Add wide-card CSS to `styles/main.css`**

Insert after the `.client-project-card .card-actions { ... }` rule (around line 1008), before `.tech-groups`:

```css
/* Wide closing card: keeps an odd card count visually complete in the two-column grid */
.client-project-card--wide .client-project-wide {
    display: grid;
    align-items: start;
    gap: 1.25rem;
    padding-top: 1.5rem;
}

.client-project-card--wide h3 {
    margin-top: 0;
}

@media (min-width: 761px) {
    .client-project-card--wide {
        grid-column: 1 / -1;
    }

    .client-project-card--wide .client-project-wide {
        grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
        column-gap: clamp(1.75rem, 4vw, 3rem);
    }
}
```

- [ ] **Step 5: Run the check and verify it passes**

Run: `powershell.exe -NoProfile -ExecutionPolicy Bypass -File "C:/Users/CT/AppData/Local/Temp/opencode/emailbigdata-card-check.ps1"`
Expected: PASS, exit code 0; OK lines for 1440×900, dark, 1024×768, 390×844, 320×640; errors empty.

- [ ] **Step 6: Visually review screenshots**

Read all three screenshots with the read tool and confirm:
- `C:/Users/CT/AppData/Local/Temp/opencode/emailbigdata-card-desktop-light.png`
- `C:/Users/CT/AppData/Local/Temp/opencode/emailbigdata-card-desktop-dark.png`
- `C:/Users/CT/AppData/Local/Temp/opencode/emailbigdata-card-mobile.png`

Check: card 07 spans both columns, title and bullets align on desktop, no blank dark cell at bottom right, bullets readable on desktop and stacked under buttons on mobile, buttons fit inside the card in light/dark themes.

- [ ] **Step 7: Commit only the feature hunks**

The working tree contains user edits in `index.html` that must stay uncommitted. Run:

```powershell
cd C:\Users\CT\Portfolio
Copy-Item index.html "$env:TEMP\index.work.emailbigdata.html" -Force
git checkout -- index.html
# Re-apply ONLY the card-07 insertion from Step 3 to the clean HEAD copy of index.html
# (use edit tool with the exact Step 3 oldString/newString on index.html)
git add index.html styles/main.css
git commit -m "Add EmailBigData client project card"
Copy-Item "$env:TEMP\index.work.emailbigdata.html" index.html -Force
git status --short
git log --oneline -1
```

Expected: new commit `Add EmailBigData client project card`; `git status --short` shows only `M assets/Hasanuzzaman_Priyam.pdf` and `M index.html` (user edits restored); card 07 is committed in HEAD.

---

## Self-Review

- **Spec coverage:** Card content (index, title, accent, stack, summary, four bullets, two links), wide closing layout, desktop two-column inner grid, mobile stacking, and verification are all covered by Task 1 steps 1–7.
- **Placeholder scan:** No TBD/TODO placeholders; all markup, CSS, and test code are explicit.
- **Type/name consistency:** Class names in markup and CSS match: `.client-project-card--wide`, `.client-project-wide`, `.client-project-wide-main`; link URLs match the spec; card index `07`; accent `#0d9488`.
