# Final report: fixes from the "Services Section WP.org Review" artifact

Date: 2026-12-09. Review read: artifact "Services Section WP.org Review" (78 rules: 54 pass, 9 fail, 9 verify, 6 N/A; review of HEAD `01f6169`).
Rules for this work: no change for old users, style, functionality or UI; version stays 1.5.0; no commit by Claude.

> Note: the user committed `e06c2e9` (14:45) while the work was in progress. It contains most of the fixes below. Still uncommitted: `readme.txt` and `src/bplugins-admin/utils/data.js` (one 1.5.0 changelog line) and the matching `build/admin-dashboard.{js,asset.php}`, plus this report, `.claude/CHANGELOG.md` and `.claude/CLAUDE.md`.

## 1. Every finding, whether it is valid, and what was done

### Critical
| ID | Finding | Valid? | Result |
|---|---|---|---|
| PRV-1 / PRV-2 | Pricing and Feature Comparison tabs fetch api.bplugins.com without opt-in | **Not a guideline violation** | Kept (user's decision). The admin opens the tab themselves, only the public product id is sent, and the readme documents it with Terms and Privacy links. This is what the closure email asked for ("Undocumented use of a 3rd Party service"). Changing it would change the dashboard UI. |
| LIC-3 | Release not tagged in the public repo | Valid | Readme now names the tag `1.5.0` of `bPlugins/services-section-wp`. **You must create and push that tag** at the commit you upload to SVN (Claude does not commit or push). |

### High
| ID | Finding | Valid? | Result |
|---|---|---|---|
| RDM-5 / LIB-4 | HEAD `build/` is a dev build (source maps, 3 MB `bpl-icons-*.js`) | Valid | Watcher stopped, production build. No `.map`, no icon chunks. Identical to the SVN build before the code fixes. |
| LIB-4 | `package-lock.json` in the zip list | Valid (minor) | Removed from `package.json` `files`. |
| LIB-4 | en_US .po/.mo/.json are empty copies of the POT | Valid | Deleted (empty translations, so nothing changes). The `i18n-pot` script no longer creates the copy. |
| TRL-4 | `isPremium` branches and Pro badge CSS in the free build | Partly valid | Not a lock: it only switches the dashboard to its Pro-edition look and is never passed. Still cleaned: the new `webpack/FreeEditionLoader.js` turns the bpl-tools `isPremium` prop into `false` at build time. The build now has **0 `isPremium`**, and `.planBadge.isPro` CSS is stripped. The editor `premiumProps` / `.bPlNotice.premium` were already absent from a production build. The `.fcPlan.isPro` rules stay: they style the Pro plan card that is shown on Feature Comparison. |
| LIB-1 | Font Awesome Free 6.4.2 is outdated | Fixed (later on 2026-12-09) | Updated to Font Awesome Free 6.7.2, the latest 6.x (7.x renames icons saved in old posts). All 2,457 old icon classes kept, no UI difference; see CHANGELOG.md. |
| STD-8 | `function_exists` / `class_exists` around own code | Valid | Both wrappers removed. The code is prefixed, and the free code does not load when Pro is active, so names cannot clash. |
| SVC-2 / LIB-2 | select-pure readme link is 404 | Valid | select-pure is not in the production build, so its credit was removed. The credits now list only what ships, each checked in the build: immer 10.1.1, React Router 7.9.4, `react-dom/client` 18.3.1. cookie, set-cookie-parser, dnd-kit and the css-loader runtime are not in the production build. |
| STD-7 | `window.copyBPlAdminShortcode` and `bPlAdminShortcode-{id}` not prefixed | Valid | The global was removed (nothing called it). The id is now `services-section-shortcode-{id}`. The `.bPlAdminShortcode` class (styles) is kept. |
| STD-3 | Tested up to | Valid | WordPress 7.2 is the current release (api.wordpress.org), and the site runs 7.2, so the readme now says `Tested up to: 7.2`. |

### Low and quality
| ID | Finding | Valid? | Result |
|---|---|---|---|
| Sec. | Front-end `escapeHTML` lets unquoted `on*` attributes and `javascript:` links through | Valid (hardening) | New `src/utils/safeInlineHTML.js` for title and description. Normal content renders the same; the bad patterns are removed. WordPress already filters this for users without `unfiltered_html`. |
| Sec. / STD-1 | `render.php` does not validate `layout` / `columns` ("Array to string" possible) | Valid | `layout` is allow-listed (default, layout1–8; else default) and the columns go through `absint` (malformed value → default). Valid values give the same output. |
| Quality | Settings cleanup list claims "tracking and analytics data", "taxonomy terms" | Valid | Settings now gets `cleanupItems` that match `uninstall.php`: shortcode posts with meta and revisions, plugin settings and options. |
| Quality | Welcome step promises typography, spacing and shadows (Pro) | Valid | Now: "Adjust the layout, columns, colors, backgrounds and icons, then publish." |
| Quality | Demo URL typo `services-sectio-vertical-timeline-block` | **Unverified** | Not changed. bblockswp.com is behind a captcha, so the right slug could not be confirmed. **Open both URLs in a browser**: if `services-section-vertical-timeline-block` works, fix `src/bplugins-admin/utils/data.js`. |
| Quality | `package.json` license ISC | Valid | `GPL-3.0-or-later`. |
| Quality | `item_published` / `item_updated` outside `labels` | Valid | Removed (WordPress never read them, so nothing changes). |
| REM-3 | Commented remote `proThumbnail` / YouTube URLs in `data.js` | Valid | Comments deleted. |
| REM-4 | Unused `type: 'iframe'` keys in demo data | Valid | Removed (bpl-tools Demos never reads `type`). |
| TRL-3 | 8 Pro-block demos listed unlabelled | Suggestion | Their titles now end in "(Pro)". |
| STD-4 | Untranslated literals | Valid (minor) | "Upload Icon?" and the 5 dashboard nav names use `__()`. The POT was regenerated. |
| PROC-4 | No `.github/workflows` CI | Not a WP.org rule | Not added. A CI over the whole repo (with `.claude/` etc.) would fail. |
| Links / screenshots | SVN `assets/` has screenshots 14–21 but only 13 captions | **Valid** | Checked: 14–21 show the Pro blocks (Centered Circle, Layered Cards, …). These files are in SVN `assets/`, not in this repo. **Delete `screenshot-14.png`–`screenshot-21.png` from SVN assets** (or caption them as Pro). |
| PROC-1 / PROC-6 | Closure email reply | User action | Reply to the closure email after the SVN upload. The 60-day window ends about 2 Feb 2027. |
| PROC-5 | Same fixes for Services Section Pro | Out of scope | Not touched. |

## 2. Tests (all on WordPress 7.2, PHP 8.2, `WP_DEBUG` on)

| Test | Result |
|---|---|
| `npm run build` (production) | Compiled successfully, **0 warnings**; 0 `.map`; 0 `isPremium` in any bundle |
| PHP lint, all 19 PHP files | No syntax errors |
| Plugin Check 2.2.0, release package (132 files) with `--include-experimental` | **No errors found** |
| Plugin Check, installed plugin, runtime checks (security, performance, general, accessibility) | **No errors found** |
| UI capture before/after (`.claude/baseline/capture.cjs` + `compare.cjs --pixels`): 29,395 values | **Editor (9 layouts, 9 templates, inspector, toolbar), frontend pages 121/241 at 1440/768/375, shortcode output, Plugins row, CPT list: 0 differences.** Dashboard: only the intended text changes (Welcome step 4, Settings cleanup list, Demos "(Pro)"). Pixels differ only on those 3 dashboard screenshots and the known-noise `editor-inspector-child.png` (its JSON is identical). |
| `render.php` with valid and malformed attributes | Valid values give the same classes as before; malformed columns and unknown layouts give no PHP warning |
| Frontend XSS test (temporary page, deleted) | Title `<a href="javascript:…">`, `<span onclick=…>`, `<b onmouseover=…>` rendered without the handler or href; `<strong>`, `<em>`, `<br>`, `<span style>`, the https link kept; 0 alerts, 0 console errors |
| Shortcode column copy (temporary post, deleted) | Click → "Copied Successfully!" → back to "Copy To Clipboard" after 1.5 s; old id and global gone; 0 page errors |
| debug.log | 0 lines from this plugin today |

Clean-up done: auto-drafts 381–384, test page 385, test post 386, temporary admin session tokens.

## 3. What you need to do

1. Commit the 4 remaining changed files (readme, data.js, `build/admin-dashboard.*`), and the `.claude` notes if you want.
2. Check the vertical-timeline demo URL in a browser (see above).
3. Create and push the GitHub tag `1.5.0` at that commit (the readme links to it).
4. SVN: copy the package files to `trunk/`. Because the version stays 1.5.0, `tags/1.5.0` must be updated to match trunk. Delete `assets/screenshot-14.png`–`screenshot-21.png`.
5. Reply to the closure email.
6. Run `npm start` again only for development, and always finish with `npm run build` before committing.
