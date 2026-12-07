# Services Section Block: WordPress.org Review Fix Report

| | |
|---|---|
| Date | 2026-12-05 |
| Based on | [SERVICES-SECTION-WORDPRESS-REVIEW-AUDIT.md](SERVICES-SECTION-WORDPRESS-REVIEW-AUDIT.md) |
| Plugin version | 1.4.8 → **1.5.0** |
| Rule followed | Fix the audit issues **without changing old users' designs or functionality**. Nothing outside the audit scope was changed. |
| Git | Not committed. All changes are in the working copy, on top of commit `711f96f`. |

## 1. Result per audit issue

| # | Issue | Result | What was done |
|---|---|---|---|
| 1 | Trialware / Pro restrictions | **Fixed** | All 9 layouts are selectable again (restored the original layout2–8 presets in `handleLayoutAttributes`). Removed the Freemius `trial` config. Readme, dashboard and deal texts no longer call bundled features "Pro". |
| 2 | Licence-based block registration | Was already absent | (Removed in the previous task.) The stale zip that still contained it was removed (A1). |
| 3 | File-edit restriction | Was already absent | Same as #2. |
| 4 | Pro locks / upgrade restrictions | **Fixed** | Layout select unrestricted. Upsell cards reduced from 6 to 1 (Layout Settings panel). The empty "Elements Settings" panel was removed. The readme Pro list now names only what the separate Pro plugin adds. |
| 5 | Imgur image | **Fixed** | Image bundled (`src/images/service-hover-bg.png` → `build/images/`). block.json default, templates and presets use the token `ssb-default-hover-bg`. The old saved Imgur URL is recognised by its file name `/i6qCSdM.png` and mapped to the bundled file (`src/utils/hoverBG.js`, `service/render.php`), so the Imgur URL text is no longer in the plugin. Nothing is requested from Imgur. |
| 6 | Remote CSS/JS/images | **Fixed** (6a) / disclosed (6b–6f) | 6a: Google Fonts `@import` removed from the build (webpack plugin `webpack/StripRemoteFontImportPlugin.js`). Lato and Roboto are bundled (`src/bplugins-admin/fonts*`, OFL). 6b: frontend Google font only for legacy saved typography; **kept so old designs do not change**, and disclosed. 6c–6f: disclosed. |
| 7 | api.bplugins.com | **Disclosed** / SDK fixed | The dashboard pricing fetch lives in the shared `bpl-tools` (not changed, other plugins use it), so it is documented in the readme. The Freemius-lite SDK is opt-in only; it is now disclosed, and the SDK files were updated to the fixed bPlugins copy (see #10). |
| 8 | Missing readme disclosure | **Fixed** | Added `== External services ==` (bPlugins API, opt-in usage data, Freemius Checkout, Google Fonts, bblockswp.com demos, WordPress.org), with what is sent, when, and the terms/privacy links (all links checked: HTTP 200). Added `== Credits ==` (Font Awesome, Lato, Roboto). |
| 9 | Direct access in render.php | **Fixed** | `ABSPATH` guard in both `src/blocks/*/render.php` (copied to `build/`). Verified: a direct request now returns an empty page instead of a fatal error with the server path. |
| 10 | Missing ABSPATH guards | **Fixed** | Guards added to the 6 `includes/ssbPlugin/inc/*.php` files (placed after `namespace SSB;`, which must come first). freemius-lite `start.php`, `FSActivate.php`, `FS_Lite.php` and `Freemius_Lite.php` were replaced with the identical-but-fixed SDK copy used by Animated Text Block (guards, static uninstall callback fix, `self::FS_VERSION` fix). **Every PHP file now returns empty output on direct request** (scan of all files). |
| 11 | apiVersion 2 | **Fixed** | `apiVersion: 3` in both block.json. All fixtures stay valid and not dirty; the editor runs in iframe mode; the deprecation warnings are gone. |
| 12 | WP 7.x / iframe | **Partly fixed** | Removed the `services-view-css` admin enqueue (block.json already loads it; the "added to the iframe incorrectly" warning is gone). **Not fixed:** the toolbar deprecation (comes from bpl-tools `BplBlockPreview`, a shared component with 9 buttons; works normally) and `__experimentalUnitControl` (no stable replacement in `@wordpress/components`). |
| 13 | Security / coding standards | **Mostly fixed** | `extract()` removed (13a). i18n and no inline `onclick` in CustomColumn (13c). AdminMenu i18n (13d). post.js text domain plus `@wordpress/i18n` import (13e). `$_SERVER` sanitized (13f). Banner CSS/JS moved to `wp_add_inline_style`/`wp_add_inline_script` (13g). SDK static uninstall fix (13h). Handles prefixed: `ssb-font-awesome`, `ssb-admin-post`, `ssb-admin-dashboard` (13i). **Not applied:** 13b shortcode post-type check, because it could stop `[services_section id=…]` shortcodes that old users point at other post types. It only renders content that is already public. |
| 14 | Additional issues | see below | |

### Additional issues (A1–A14)
| # | Result |
|---|---|
| A1 stale zip with Pro code | **Fixed**: `services-section-block.zip` removed from the plugin folder (backup kept outside the repo). |
| A2 version / commit | Version bumped to **1.5.0** (header, `SSB_VERSION`, Stable tag) with a readme changelog entry. **Not committed** (you did not ask me to commit). |
| A3 inaccurate readme | **Fixed**: free features listed accurately; category name fixed; FAQ fixed; Pro-plugin screenshots labelled "(Pro plugin only)". |
| A4 uninstall setting did nothing | **Fixed**: new `uninstall.php` (ATB pattern). It deletes data only when the setting is on and the Pro plugin is not installed, and it sends the SDK uninstall event for opted-in sites. Tested with the setting off: nothing deleted. |
| A5 unminified build + maps | **Fixed**: `npm run build` now minifies (only the production minimizer is restored; the style split-chunk group stays off so `view.css` keeps its name). No `.map` files. **Cause found:** your `npm start` watcher (`wp-scripts start`, running since 15:40) writes a development build. See section 3. |
| A6 dashboard deps | **Fixed**: dashboard and admin-post scripts use their `*.asset.php` dependencies and versions. |
| A7 upsell volume | Reduced (see #4); the banner stays on plugin screens only and is dismissible. |
| A8 opt-in personal data | Disclosed (opt-in unchanged). |
| A9 SDK direct access | **Fixed** (see #10). |
| A10 remote pricing | Disclosed (shared bpl-tools code not changed). |
| A11 legacy Google font | Disclosed (kept for old designs). |
| A12 junk files | **Removed**: `bash.exe.stackdump`, `readme.md`, `todo.txt` (backup kept). |
| A13 packaging rules | **Fixed**: `.distignore` added (excludes `.git`, `.claude`, `node_modules`, zips, maps; keeps `src/` and the build config so the build can be reproduced). `.gitignore` extended. |
| A14 orphaned options | `ssbBlocks` and `ssbUtils` are removed by `uninstall.php` when deletion is enabled. |

## 2. Old-user compatibility verification (Playwright, Local site, WP 7.1.5)
23 fixture posts covered: defaults, all 9 templates, custom free values, saved Pro values on every layout, layout4 directions, layout8 border-div, layout3/5/6 values, links, Pro blocks + selector, CPT, shortcode. They were compared with the clean capture of the previous version (same fixtures).

| Check | Result |
|---|---|
| Frontend DOM + computed styles (400 / 1440px, plus hover state) | **22/22 pages identical.** The only change is the hover image URL (Imgur → bundled file; the file is byte-identical, 4997 bytes, 300×357). |
| Frontend console | 3 → **0** (the Imgur timeouts are gone) |
| Editor: validity / dirty / content | **All 23 valid, not dirty, content unchanged** |
| Editor canvas styles | Identical except the hover image URL |
| Editor interactions (insert, layout change, Min Height, Columns, Link In, Upload Icon, template apply, save + reload) | Same results |
| Layout select → Layout 3 | Applies the original preset (circle, icon, colours, linkIn) |
| Editor console | 102 → **48** (apiVersion 2 and iframe-style warnings gone) |
| Dashboard | All routes OK; Lato/Roboto load locally; **0 requests to Google** |
| Promo banner | Shows, styled, dismiss works (inline assets via `wp_add_inline_*`) |
| List column copy | Works without inline `onclick`; strings translatable |
| Settings uninstall toggle | AJAX 200, persists, switches off again |
| Direct access scan (all PHP files) | **No output from any file** |
| PHP lint | Clean |

Test data (fixture posts, a probe auto-draft, the login session, the test option value) was removed afterwards. Page 121, which is not a test post, was left untouched.

## 3. Things you need to do
1. **Restart your `npm start` watcher, or stop it before releasing.** It was started before the `webpack.config.js` change, so if any `src` file changes it will overwrite `build/` with a development build. That build has no minification, includes `.map` files, and brings back the Google Fonts `@import`. Run `npm run build` right before packaging and check that `build/` has no `.map` files.
2. Review and commit the changes, then package with the `.distignore` rules.
3. Run the **Plugin Check (PCP)** plugin. It is not installed in this environment.
4. Consider making the bpl-tools pricing fetch user-initiated, or shipping static pricing. That is a shared-library change, so it was not made here. It is disclosed now, but a reviewer may still ask for it.

## 4. Changed files
- **PHP:** `plugin.php`, `uninstall.php` (new), `includes/class-services-section-promo-banner.php`, `includes/ssbPlugin/inc/{Init,AdminMenu,Enqueue,ShortCode,CustomColumn,RestAPI}.php`, `src/blocks/{services,service}/render.php`, `vendor/freemius-lite/{start.php,inc/Base/FSActivate.php,inc/Base/FS_Lite.php,inc/Base/Freemius_Lite.php}`
- **JS / JSON / SCSS:** `src/utils/{data.js,themes.js,hoverBG.js (new)}`, `src/blocks/service/{block.json,Components/Common/Style.js,Components/Backend/Settings/Settings.js}`, `src/blocks/services/{block.json,Components/Backend/Settings/Settings.js}`, `src/bplugins-admin/{post.js,dashboard.scss,fonts.scss (new),fonts/ (new),utils/data.js}`, `src/images/service-hover-bg.png` (new)
- **Build tooling:** `webpack.config.js`, `webpack/StripRemoteFontImportPlugin.js` (new), `.distignore` (new), `.gitignore`
- **Readme:** `readme.txt`
- **Removed:** `services-section-block.zip`, `bash.exe.stackdump`, `readme.md`, `todo.txt`
- **Build:** `build/` regenerated with `npm run build`
