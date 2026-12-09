# Audit: status of every issue from the "Services Section WP.org Review" artifact

Date: 2026-12-09. Audited: repo HEAD `d5b31ab` (pushed to origin/main; working tree clean apart from `.claude` notes), WordPress.org SVN (trunk r3855065, `tags/1.5.0`, `assets/`), the live test site (WordPress 7.2, PHP 8.2, `WP_DEBUG` on). Review artifact version `1796804743-b014` (unchanged since the fixes). No code was changed for this audit.

## Verdict

**The repo is clean, but WordPress.org is not yet.** Every issue that is fixed in code passes at HEAD, and Plugin Check reports no errors. Still open:
1. **GitHub tag `1.5.0` does not exist** (LIC-3, critical). The readme now links to it, so that link is a 404.
2. **SVN trunk still has the old code**: "Tested up to: 7.1", 4 × `isPremium` in the dashboard, the en_US files. The fixes reach the reviewers only after the upload.
3. **SVN `assets/screenshot-14…21`** (Pro blocks) are still there.

Kept on purpose (decided earlier, not violations): api.bplugins.com price fetch (PRV-1/PRV-2), no CI (PROC-4). LIB-1 (Font Awesome) was fixed later the same day: updated to 6.7.2, see CHANGELOG.md.

## Issue by issue

| ID | Severity | Review said | Status at HEAD `d5b31ab` | Evidence |
|---|---|---|---|---|
| PRV-1 | Critical | Dashboard fetches api.bplugins.com without opt-in | **Kept (decision)** | 2 fetches in `build/admin-dashboard.js`; documented in readme "External services" with Terms and Privacy links (both 200 or bot-check 202) |
| LIC-3 | Critical | Release not tagged | **OPEN** | `github.com/bPlugins/services-section-wp/tree/1.5.0` and `/releases/tag/1.5.0` → 404; `git ls-remote` shows no tags. Readme names the tag. |
| TRL-4 | High | `isPremium` branches, Pro badge CSS | **Fixed** | 0 × `isPremium`, `planBadge.isPro`, `premiumProps`, `bPlNotice.premium`, `labelPro` in all build JS/CSS |
| LIB-4 | High | Icon chunks, source maps, lockfile, empty en_US files | **Fixed in repo** | 0 `bpl-icons-*`, 0 `sourceMappingURL`, 0 `.map`, 0 en_US files, no `package-lock.json` in `files` (SVN trunk still has the en_US files) |
| LIB-1 | High | Font Awesome 6.4.2 outdated | **Fixed (later on 2026-12-09)** | Font Awesome Free 6.7.2 (latest 6.x); all old icon classes kept |
| STD-8 | High | `function_exists` / `class_exists` wrappers | **Fixed** | 0 in `plugin.php` and `includes/ssbPlugin/plugin.php` |
| SVC-2 | High | select-pure link 404 | **Fixed** | Credit removed. See "Links" below for the other links. |
| PROC-4 | Low | No CI | **Kept (decision)** | Not a WordPress.org rule |
| PRV-2 | Low | Pricing fetched in browser on tab open | **Kept (= PRV-1)** | — |
| RDM-5 | High (decision) | HEAD is a dev build | **Fixed in repo / OPEN on SVN** | HEAD and disk: minified, no maps. SVN trunk `admin-dashboard.js` is still the old build (119,695 B with 4 × `isPremium`; HEAD 119,570 B with 0). |
| PROC-1 / PROC-6 | High (decision) | Reply to the closure email | **You** | The 60-day window ends about 2 Feb 2027 |
| PROC-5 | High (decision) | Same fixes in Pro | **Out of scope** | — |
| STD-7 | High (decision) | Unprefixed global and ids | **Fixed** | 0 × `copyBPlAdminShortcode`, 0 × `bPlAdminShortcode-`; id `services-section-shortcode-<id>` |
| LIB-2 | High (decision) | select-pure dead code | **Fixed** | 0 in the production build |
| STD-1 | Verify | Activation with `WP_DEBUG` | **Pass** | Deactivate and activate through WP-CLI: 0 new debug.log lines; pages 121 and 241 return 200, no PHP notice in the HTML |
| STD-3 | Verify | Tested up to | **Fixed in repo** | `Tested up to: 7.2` = current release (SVN trunk still says 7.1) |
| Screenshots | Verify | 21 screenshots, 13 captions | **OPEN** | SVN `assets/screenshot-14.png`–`21.png` still present (they show Pro blocks) |
| Weak `escapeHTML` | Low | Unquoted handlers / `javascript:` links | **Fixed** | `src/utils/safeInlineHTML.js` used by Title.js and Desc.js; browser test earlier today: 0 handlers, 0 `javascript:` hrefs, normal HTML kept |
| render.php validation | Low | layout / columns unchecked | **Fixed** | allow-list + `absint` in `build/blocks/services/render.php`; page 121 renders `layout3 columns-3`, page 241 `default columns-3` |
| Cleanup list text | Quality | "tracking and analytics data" | **Fixed (displayed list)** | Settings shows the real list. The bpl-tools default array (never shown) still contains the text once in the bundle. |
| Welcome copy | Quality | promises Pro controls | **Fixed** | new text present, old text 0 |
| Demo URL typo | Quality | `services-sectio-…` | **OPEN (unverified)** | Still in build; bblockswp.com is behind a captcha, so check it in a browser |
| package.json license | Quality | ISC | **Fixed** | `GPL-3.0-or-later` |
| `item_published` / `item_updated` | Quality | dead CPT args | **Fixed** | Only mentioned in a code comment now |
| REM-3 / REM-4 | Notes | commented URL, `type: 'iframe'` | **Fixed** | both 0 in `data.js` |
| STD-4 | Note | untranslated literals | **Fixed** | "Upload Icon?" and nav names use `__()` |
| Remote files | — | — | **Pass** | 0 × fonts.googleapis, imgur, `<iframe`, jsdelivr, unpkg, cdnjs in build |

## Tests run for this audit

| Test | Result |
|---|---|
| Plugin Check 2.2.0 on the HEAD package (git archive, 132 files), all checks + `--include-experimental` | **No errors found** |
| Plugin Check on the installed plugin, runtime categories (security, performance, general, accessibility, plugin_repo) | **No errors found** |
| PHP lint (PHP 8.2), 19 files | 0 errors |
| Version | Header 1.5.0 = constant 1.5.0 = Stable tag 1.5.0 |
| Activation cycle with `WP_DEBUG` | 0 new debug.log lines |
| Frontend pages 121, 241 | 200, 5 block wrappers each, no PHP notice, no Google or Imgur request |

## Links in readme.txt

200: bplugins.com product, pricing, demos and terms pages; fontawesome.com; github bpl-tools and tag v2.0.1; services-section-wp repo; immer; react-router; openfontlicense.org; wordpress.org privacy and support pages.
**404: `services-section-wp/tree/1.5.0`** (tag missing).
Bot challenge or timeout (open by hand): bblockswp.com and bplugins.com/privacy-policy (202), freemius terms and privacy (202), buymeacoffee (403), gnu.org (timeout).
`github.com/facebook/react` is followed by "; React itself …" in the text. The link itself is fine.

## Also noticed

- The services-section `npm start` watcher was started again at 14:45:47. `build/` is still the production build because no source changed since, but **any save in `src/` will turn `build/` back into a dev build**. Stop it and run `npm run build` before the next commit.

## To reach zero open items

1. Create and push the git tag `1.5.0` at `d5b31ab` (or at the commit you upload).
2. Upload the HEAD package files to SVN `trunk/`. The version stays 1.5.0, so update `tags/1.5.0` to match. Remove `trunk/languages/services-section-en_US*`.
3. Delete `assets/screenshot-14.png` to `screenshot-21.png` in SVN (or caption them as Pro).
4. Open both vertical-timeline demo URLs in a browser and fix `data.js` if needed.
5. Reply to the closure email.
