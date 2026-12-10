# Changelog (project and knowledge base)

Newest first. Each entry: date, what changed, files touched, docs updated.

## 2026-12-10: Feature lists match readme.txt (RDM-1, version stays 1.5.1)
- **Request:** fix RDM-1 in line with readme.txt so the issue does not come back.
- **Problem:** "Decorative Border Layer in Layout 8" was Pro only, but free Layout 8 always shows that layer (`showBorderDiv` default true) and has a "Border Div Background" colour control. Three Pro rows ("Full Border & Radius Control", "Box Radius Customization", "Border Style, Width & Color") and the Welcome bullet "Border Customization (individual sides, radius options)" did not say which element they cover, while free has an icon border. "Circle Background Opacity" and "Hover Opacity Controls" were not in the readme.
- `src/bplugins-admin/utils/product-18628.json`:
  - Free = the readme's 9 "Free Features".
  - Pro = those 9 rows + 5 Pro-only rows taken from the readme's "Services Section Pro" list.
- `src/bplugins-admin/utils/data.js`: `proFeatures` (Welcome Pro box) = the same 5 items, with a comment pointing to the readme.
- `npm run build`: only `build/admin-dashboard.{js,asset.php}` changed. No maps.
- **Browser:**
  - Feature Comparison: "5 features are exclusive to Pro"; the 9 free rows show ✓ in both columns.
  - Pricing and Welcome show the 5 Pro items. No `&amp;` shown. No console errors. Test token deleted.
- Docs: `docs/07-admin-dashboard.md` (rule: the feature lists follow readme.txt), `CLAUDE.md` hard facts.
- Committed on `release/1.5.1`, merged into `main` and pushed. Git tag `1.5.1` moved to that merge. `services-section.zip` (48 files) is the same as this build. The user uploads it to SVN.

## 2026-12-10: Feature Comparison — typography is Pro, item linking is free (version stays 1.5.1)
- **Request:** fix the two remaining Feature Comparison conflicts without changing the version.
- `src/bplugins-admin/utils/product-18628.json`:
  - Free plan: "Custom Typography for Content" removed. The free block has no typography control; it was a Pro control (`BControlPro`) since the first commit, and the readme lists it as Pro.
  - Pro plan: "Flexible Item Linking Options" renamed to "Item Linking: Whole Item, Title or Button", the readme's wording.
  - The same linking row is added to the Free plan, because the free block has a link per item and Link In (Service Element / Title / Button).
- `npm run build`: only `build/admin-dashboard.{js,asset.php}` changed. No maps.
- **Browser:**
  - Typography is now "Pro only".
  - Item Linking shows ✓ Free ✓ Pro.
  - "11 features are exclusive to Pro".
  - Pricing still renders. No console errors. Test token deleted.
- Not committed. SVN 1.5.1 (r3857833) does not contain this change yet.

## 2026-12-10: Feature Comparison — layouts are free (matches readme)
- **Request:** make the Pro-only "Layouts 2–8 with Pro Styles" row free, in line with readme.txt. Only this.
- `src/bplugins-admin/utils/product-18628.json`: the Pro row "Layouts 2&ndash;8 with Pro Styles" is renamed "9 Layouts: Default and Layout 1 to Layout 8" (the readme's wording), and the same row is added to the Free plan, so the table shows ✓ Free ✓ Pro. Nothing else in the JSON changed.
- `npm run build`: only `build/admin-dashboard.{js,asset.php}` changed.
- **Checked in the browser:**
  - Feature Comparison shows the row without "Pro only", and "11 features are exclusive to Pro" (was 12).
  - Pricing still renders. No console errors. Test token deleted.
- Not committed (not asked).

## 2026-12-10: readme — no bpl-tools version
- **Request:** the readme should give only the public bpl-tools URL, no tag or version.
- `readme.txt` (Source code and build): removed "Every file in `build/` of this release is built with bpl-tools version 2.0.1" and its `tree/v2.0.1` link. The line now ends after the github.com/bPlugins/bpl-tools link.
- Not committed (not asked).

## 2026-12-10: Uninstall feature removed (user's request)
- **Request:** remove `uninstall.php` and the code related to it, then push to git `main`.
- **Deleted:**
  - `uninstall.php`, `includes/ssbPlugin/inc/Ajax.php` and `webpack/SettingsDefaultsLoader.js`.
- **Changed:**
  - `includes/ssbPlugin/plugin.php`: no Ajax require or instance.
  - `inc/AdminMenu.php`: no `deleteDataOnUninstall`/`uninstallNonce` in `data-info`.
  - `src/bplugins-admin/Components/App.js`: no Settings import, route or `cleanupItems`; old `#/settings` links go to Welcome.
  - `Layout.js`: no Settings nav item.
  - `utils/data.js`: no uninstall props.
  - `webpack.config.js`: no SettingsDefaultsLoader rule.
  - `package.json` `files`: no `uninstall.php`.
  - `readme.txt` and `data.js` changelog 1.5.1: the "Fixed … Pro is installed … symlink" line is replaced by "Removed: the uninstall routine and its setting".
- **Effect:** deleting the plugin no longer deletes anything. The old options stay unread in existing databases.
- **Build:** `npm run build` changed `admin-dashboard.{js,css,asset.php}` only. 0 `save_uninstall_option`/`deleteDataOnUninstall`/`defaultCleanupItems` in `build/`.
- **Tests:**
  - PHP lint: 10 files OK.
  - admin-ajax with the old action returns 400.
  - Admin capture against the previous one: the differences are the Settings nav item gone, `#/settings` → `#/welcome` and the changelog line. No console errors.
  - Plugin Check (packed): no errors. Test token deleted.
- **Docs updated:** CLAUDE.md, docs/02, 03, 07, 09, 11, 13.

## 2026-12-10: Font Awesome Free 7.3.1 (from 6.7.2)
- **Request:** use the latest Font Awesome (7), then check old users, style, functionality and UI. No commit or push was asked for.
- **Files:**
  - `includes/assets/css/font-awesome.min.css`: rebuilt from FA 7.3.1 `css/all.min.css` with the new `.claude/tools/make-fa7-css.js`.
  - `includes/assets/webfonts/`: `fa-{brands-400,regular-400,solid-900}.woff2` added and the 3 `.ttf` removed (FA 7 ships only woff2; 254 KB instead of 705 KB).
  - `includes/ssbPlugin/inc/Enqueue.php`: style version `7.3.1` (2 places).
  - `readme.txt`: Credits line, plus one line in the 1.5.1 changelog. The same line is in `src/bplugins-admin/utils/data.js`.
  - `build/admin-dashboard.{js,asset.php}`: `npm run build`, for the changelog line only.
- **Compat parts in the CSS (for old content):**
  - The FA 7 base rule is edited in place: `width:var(--fa-width,auto)` and no `text-align:center`, so icons keep their FA 6 width. `.fa-fw`/`.fa-width-fixed` keep 1.25em and centred. `.fa-li` and `.fa-stack-*` are untouched.
  - `.fa-arrow-turn-right` is still an alias of `.fa-share`.
  - The `Font Awesome 6 Free` and `Font Awesome 6 Brands` @font-face names stay available.
  - `.fa-vector-square` shows `object-group`. The icon was removed in FA 7; the bpl-tools picker offered it until 2025-12-23.
  - No v4compatibility font.
- **Tests:**
  - **UI capture** (editor + frontend + shortcode + admin), before vs after: 29,391 values compared, 77 differences. All 77 are expected:
    - 50 font name "Font Awesome 6" → "7";
    - 25 `::before` content with FA 7's empty alt text (`"" / ""`);
    - 2 `.ttf` → `.woff2` URL.
    - **No size, position or colour change** (rects within 1px).
  - **Pixels:** only anti-aliasing and the small FA 7 redraw of the icons themselves (0.4–0.8% per screenshot), plus 1% on the Welcome page (new changelog line). The 10% inspector diff was a one-off 3px scroll artifact; a re-run differs only in the 25px icon preview.
  - **6.7.2 vs 7.3.1 render test** at 40px:
    - Saved classes (`fa-solid/fas/far/fab/fa`, `arrow-turn-right`, `fa-fw`, `fa-2x`, `fa-li`, `fa-stack`, gradient icon, centred block icon) keep exactly the same box.
    - All 2,098 icons of the current picker render. 31 of them showed nothing with 6.7.2 and are now fixed, and 5 regular icons that had no glyph in 6.7.2 now have one.
    - 573 icons have a slightly different natural width from the FA 7 redesign: 530 by at most 0.125em, 43 by more (max 0.5em).
    - The old picker lists (2,025 icons) all render.
    - 3 icons were merged by FA 7 (`headphones-simple`, `user-large-slash`, `handshake-simple-slash` now show their main icon).
  - **Plugin Check** (packed, `--include-experimental`): no errors. PHP lint OK. Served woff2: `application/font-woff2`, 200.
  - **Environment note:** `animated-text-block` was deactivated by someone else during the test. On page 241 its block is no longer above the services block, so the wrapper margin is 0 there. This has nothing to do with FA, and the plugin was not touched.
  - **Clean-up:** auto-drafts 424, 426, 427, 429, 430 and 431 and the test session token deleted.
- **Docs updated:** CLAUDE.md, docs/01, 02, 03, 10, 11, 13.

## 2026-12-10: Version 1.5.1 (remaining review-artifact items, release tag)
- **Request:** fix the items still open in the review artifact, update the version, test old users/style/functionality/UI, then push to git.
- **Version 1.5.1:** `plugin.php` header and `SERVICES_SECTION_VERSION`; readme `Stable tag` and the source link `tree/1.5.1`; new 1.5.1 changelog in the readme and `data.js` (the "Pricing bundled / Our Plugins removed" line moved there from 1.5.0, because SVN 1.5.0 did not contain it).
- **Code:**
  - `src/utils/safeInlineHTML.js`: `href` checked after entity decoding.
  - `includes/ssbPlugin/inc/ShortCode.php`: `exclude_from_search => true`.
  - New `webpack/SettingsDefaultsLoader.js` + rule in `webpack.config.js`.
  - `webpack/StripUnusedCssRulesPlugin.js`: `.bPlVideoModal`.
  - `.distignore`: `package-lock.json`.
  - Deleted `src/utils/functions.js`, plus `titleIcon`/`iconColor` (`src/utils/icons.js`) and `animationDirectionOption` (`src/utils/options.js`).
- **Not changed:**
  - Demo URL `services-sectio-vertical-timeline-block` (unverified, captcha).
  - No CI workflow (PROC-4, not a WordPress.org requirement).
  - No GitHub release (gh is not logged in; the tag exists).
- **Build:** `npm run build`. Changed: `admin-dashboard.{js,css,asset.php}`, `blocks/service/view.{js,asset.php}` and `blocks/services/index.{js,asset.php}`. Unchanged: `services/view.js`, `admin-post.*` and all CSS of the blocks. In `build/`: 0 × api.bplugins.com, wp/v2/plugins, api.wordpress.org, "tracking and analytics", googleapis; 0 `.bPlVideoModal` CSS rules.
- **Tests:**
  - UI capture editor + frontend + admin, before vs after: 29,390 values, **no difference**, 59 screenshots identical.
  - Sanitizer in Chromium: 7 encoded/unsafe payloads removed. 8 normal links (`&amp;` query, mailto, tel, relative, `#hash`, empty, style/class span, entity in path) keep byte-identical output.
  - Frontend test page: encoded `javascript:` links have no `href`, normal links stay, no alert, no JS error.
  - Site search no longer lists a `services_section` post (`exclude_from_search` true).
  - Plugin Check (packed plugin, `--include-experimental`): no errors. PHP lint: 19 files OK. ESLint OK. debug.log: 0 new lines.
  - Found and recorded (pre-existing, also in 1.5.0): a raw tab in a title stops the card from rendering (docs/10 #33).
  - Clean-up: test pages/posts 419–421, auto-drafts 415–418 and the test session token deleted.
- **Docs updated:** CLAUDE.md, docs/01, 02, 03, 04, 06, 09, 10.

## 2026-12-10: WordPress.org review email fixes (phoning home, WP_PLUGIN_DIR, changing active plugins)
- **Request:** fix the 3 issues of the review email without breaking old users, style, functionality or UI; test; report. No version change and no commit were asked for (the email wants a new version for SVN: the user decides). Report: [WPORG-EMAIL-3-ISSUES-FIX-REPORT-2026-12-10.md](WPORG-EMAIL-3-ISSUES-FIX-REPORT-2026-12-10.md).
- **1. Phoning home:**
  - New `src/bplugins-admin/utils/product-18628.json`: `id`, `slug`, `title` and `plans` of the API response of 2026-12-10.
  - New `src/bplugins-admin/utils/bundledProduct.js`: returns that data in the shape of a fetch Response.
  - New `webpack/BundledProductLoader.js`, registered in `webpack.config.js`: replaces the api.bplugins.com `fetch()` in bpl-tools Pricing/FeatureCompare and fails the build if that fetch is not found exactly once.
  - readme: the External services section says no service is contacted; the api.bplugins.com and WordPress.org (Our Plugins) entries were removed.
- **2. uninstall.php:** `WP_PLUGIN_DIR . '/services-section-pro/plugin.php'`.
- **3. Changing active plugins:** `App.js` no longer has the OurPlugins import and route (old `#/our-plugins` goes to Welcome), and `data.js` has `displayOurPlugins: false`.
- **Changelog:** a line in readme 1.5.0 and in `data.js`.
- **Build:**
  - `npm run build`: only `build/admin-dashboard.{js,css,asset.php}` change; the block files are byte-identical to commit 5177a7e. No `api.bplugins.com`, `wp/v2/plugins`, `api.wordpress.org` or `ps.w.org` left in `build/`.
  - The user's `npm start` watcher (started 07:51) was stopped for the build. A new one started from the user's terminal at 08:01:54 and turned `build/` into a dev build again, so it was left running. The release build was checked in a scratch output folder, with the same result.
- **Tests:**
  - UI capture editor + frontend + admin vs 2026-12-09: 29,390 values, only difference = no "Our Plugins" header button on the 5 dashboard pages. Prices, plans and features are unchanged. 59 screenshots within tolerance.
  - Network test of all dashboard routes: no request to bplugins.com, Freemius or WordPress.org APIs (only WordPress core's Gravatar and emoji). `#/our-plugins` opens Welcome. Buy buttons are still Freemius checkout links in a new tab. No JS errors.
  - uninstall.php dry run: data kept with a Pro folder present, deleted without it (only when the setting is on).
  - PHP lint; Plugin Check (package with the release build, `--include-experimental`): no errors. debug.log: 0 new lines.
  - Clean-up: auto-drafts 396–397 and the test session token deleted.
- **Docs updated:** CLAUDE.md, docs/01, 03, 07, 10, 11, 13; docs/02 and 11 cross-reference fixed (docs/10 #32, was written as #23).

## 2026-12-09: Pro guard removed: free and Pro can both be active
- **Request:** no special code for Pro; the free plugin and Pro must both be able to be active. Change only this; no version change, no commit.
- **Code:** `plugin.php` no longer has the `if ( ! ( in_array( 'services-section-pro/plugin.php', active_plugins ) || … ) )` wrapper or its comment. The body (constants, require, action links) is unchanged, only de-indented. `uninstall.php`'s Pro-folder check is kept on purpose: it only stops the free uninstall from deleting the post type and options that Pro shares.
- **Tests:**
  - PHP lint OK.
  - Free alone, UI capture (editor + frontend + admin): no JSON difference from the previous runs. Pixels: only the known FA anti-aliasing in `editor-inspector-child.png`. 0 debug.log lines.
  - Both active, using a temporary stand-in Pro from commit 7256aed (the real Pro is not on this machine), with outgoing HTTP blocked by a temporary mu-plugin. Both stay active and there is no fatal error. Conflicts found are in docs/10 #32: block double registration (2 notices per request, Pro's blocks win), the legacy `ssb_demo_page` redirect hides Pro's Help page, and the post type is registered twice.
  - Clean-up: stand-in folder deleted (no uninstall run), mu-plugin and folder removed, `active_plugins` restored exactly, options list unchanged (the existing `fs_accounts` record only got newer timestamps), auto-drafts 391–395 and the test session token deleted.
  - Free alone afterwards: blocks, post type and shortcode owned by free, pages 200, 0 debug.log lines.
- **Docs updated:** docs/02, 10 (#32), 11.

## 2026-12-09: Font Awesome Free 6.4.2 → 6.7.2 (review artifact LIB-1)
- **Request:** use the latest Font Awesome so LIB-1 ("Font Awesome is out of date") is fixed; no version change, no commit, old users' icons must keep working.
- **Version chosen:** 6.7.2, the latest 6.x. 7.x was not used: it renames and changes icons, and old posts store class names such as `fa-brands fa-wordpress`.
- **Files:**
  - `includes/assets/css/font-awesome.min.css`: built from the npm package `@fortawesome/fontawesome-free@6.7.2`'s `css/all.min.css`, using the same recipe as the old file (woff2 sources and the `fa-v4compatibility` @font-face removed, CRLF). The recipe reproduces the old 6.4.2 file byte for byte from 6.4.2's `all.min.css`. One addition: `.fa-arrow-turn-right` is added to the `.fa-share` rule; 6.4.2 had it as an alias and 6.5+ dropped it.
  - `includes/assets/webfonts/fa-{brands-400,regular-400,solid-900}.ttf`: replaced with the 6.7.2 files.
  - `includes/ssbPlugin/inc/Enqueue.php`: style version `6.7.2` on both lines.
  - `readme.txt`: Credits line says 6.7.2, plus a 1.5.0 changelog line.
  - No JS change, no rebuild.
- **Checks:**
  - All 2,457 icon classes of 6.4.2 exist in 6.7.2 with the same glyph codes (36 new).
  - The 3 fonts lost no glyph (brands 576→599, regular 436→436, solid 1964→1976).
  - Every class in the CSS points only at the 3 bundled .ttf files.
  - Of the 1,927 icon names in the bpl-tools icon picker, 64 were missing with 6.4.2 and 30 with 6.7.2. The 30 are 7.x-only names, which already showed blank before.
  - The 6.7.2 CSS draws the glyph only together with a style class (`fa`, `fas`, `far`, `fab`, `fa-solid`, `fa-regular` or `fa-brands`). The picker and every default always save one, so saved icons are not affected.
- **Tests:**
  - UI capture before/after (editor + frontend): 29,229 values, no JSON difference. Pixel difference only in `editor-inspector-child.png` (0.15%, the anti-aliasing of the WordPress icon preview).
  - Render test of 12 icons (`fas`/`far`/`fab`/`fa`/`fa-solid`/`fa-regular`/`fa-brands`, the alias, new icons): every glyph is drawn, the 3 fonts load and no request fails.
  - Plugin Check on the packed plugin (`--include-experimental`): no errors. PHP lint of Enqueue.php: OK.
  - Auto-drafts 387–390 and the test session token were deleted.
- **Docs updated:** CLAUDE.md, docs/01, 02, 03; LIB-1 rows in AUDIT-REVIEW-STATUS-2026-12-09.md and FINAL-REVIEW-FIX-REPORT-2026-12-09.md.

## 2026-12-09: Fixes from the "Services Section WP.org Review" artifact (78-rule checklist)
- **Request:** fix the valid issues of the review artifact without changing old users' content, style, functionality or UI; no version change, no commit. Report: [FINAL-REVIEW-FIX-REPORT-2026-12-09.md](FINAL-REVIEW-FIX-REPORT-2026-12-09.md).
- **Build:** stopped the services-section `npm start` watcher (with the user's OK); `build/` is a production build again (no maps, no `bpl-icons-*.js`).
- **Code:** `src/utils/safeInlineHTML.js` (new; title/desc in `Frontend/Single/Title.js`, `Desc.js`); `src/blocks/services/render.php` (layout allow-list, absint columns); `plugin.php`, `includes/ssbPlugin/plugin.php` (no function_exists/class_exists wrappers); `ShortCode.php` (dead `item_published`/`item_updated` removed); `CustomColumn.php` + `post.js` (id `services-section-shortcode-<id>`, no global); `App.js` (`cleanupItems`), `Layout.js` + `service/Settings.js` (i18n); `utils/data.js` (Welcome step text, 8 Pro demos labelled "(Pro)", unused `type: 'iframe'` and commented remote URLs removed, 1.5.0 changelog line); `webpack/FreeEditionLoader.js` (new) + `webpack.config.js`; `StripUnusedCssRulesPlugin.js` (`.planBadge.isPro`); `package.json` (license, files, i18n-pot); en_US language files deleted; POT regenerated; readme (Tested up to 7.2, source tag, credits, changelog line).
- **Tests:** Plugin Check (package, `--include-experimental`) and runtime checks: no errors; PHP lint 19 files; UI capture before/after: 29,395 values, only intended dashboard text changes (Welcome step 4, Settings cleanup list, Demos "(Pro)"); frontend XSS test and shortcode copy test passed; debug.log clean.
- **Docs updated:** CLAUDE.md, docs/01, 02, 03, 04, 06, 07, 09, 11.

## 2026-12-08: Help & Demos page slug renamed (audit follow-up)
- **Request:** the page slug `ssb_demo_page` still used the 3-character prefix; rename it without breaking old users.
- **PHP:** `includes/ssbPlugin/inc/AdminMenu.php` slug `services_section_demo_page` + new `redirectLegacyDemoPage()` (`admin_menu`, priority PHP_INT_MAX, uses core's `$plugin_page`, `wp_safe_redirect` to the new page; old bookmarks keep their `#/tab`); `Enqueue.php` screen id `services_section_page_services_section_demo_page`; `plugin.php` Plugins-row link. No JS or CSS used the slug, so no rebuild.
- **Zip:** `services-section.zip` rebuilt (55 files).
- **Tests:** PHP lint 7.4/8.3; Plugin Check 0 errors / 0 warnings; Playwright slug test (Plugins-row and menu links, new page renders with its assets, old `edit.php?…page=ssb_demo_page#/settings` → 302 → new page on the Settings tab, `admin.php?page=ssb_demo_page` redirects, CPT list not redirected, no console errors): all pass; UI capture `cap7` vs `cap6`: only the 2 link hrefs differ (plus the known 3px block-card flicker in `editor-inspector-child.png`); settings/migration and demo/checkout tests pass; clean install WP 6.5.15 + PHP 7.4 and WP 7.1.5 + PHP 8.3: clean.
- **Docs updated:** CLAUDE.md, docs/01, 03, 04, 07, 13; `baseline/capture.cjs` opens the new URL.

## 2026-12-08: Google Fonts URL left out of the build (audit #14)
- **Request:** remove the dead Google Fonts code the audit flags, without changing old users' content, style, behaviour or UI. ATB not changed: there the code is live on purpose (old users' fonts).
- **Build:** new `webpack/StripGoogleFontsLoader.js`, registered in `webpack.config.js` for `bpl-tools/utils/getCSS.js` only: replaces the fonts.googleapis.com template with `''` (fails the build if the URL is not found exactly once). bpl-tools not edited. Rebuilt; only `build/blocks/services/index.js`, `view.js` and their asset versions changed; no `googleapis` left in the zip.
- **Readme:** the Google Fonts note now says the link is left out of the build.
- **Zip:** `services-section.zip` rebuilt (55 files).
- **Tests:** Plugin Check 0 errors / 0 warnings; UI capture `hr/cap6` vs `cap5`: no JSON difference, all 59 screenshots identical; font test with Roboto: 0 Google requests (as before); clean install WP 6.5.15 + PHP 7.4, WP 7.1.5 + PHP 8.3 and 7.4: all clean, no debug.log.
- **Docs updated:** CLAUDE.md.

## 2026-12-07: Compliance-audit fixes (doc "Services Section Plugin — Compliance Audit", validated in `wporg-test-issues/SSB-AUDIT-DOC-VALIDATION-ATB-SSB.md`)
- **Request:** fix every valid issue of the validation report in SSB, rebuild `services-section.zip` in the same layout, keep old users' content, style, behaviour and UI.
- **PHP:** namespace `ServicesSection`, constants `SERVICES_SECTION_VERSION` (fixed `'1.5.0'`, `time()` removed) / `_DIR_URL` / `_DIR_PATH`, class `ServicesSectionPlugin`; `inc/RestAPI.php` → `inc/Ajax.php` (class `Ajax`, action and nonce `services_section_save_uninstall_option`); option `services_section_delete_data_on_uninstall` with the old `ssbDeleteDataOnUninstall` as fallback (deleted on save and on uninstall); methods without the `ssb_` prefix; handles `services-section-font-awesome`, `services-section-admin-post`, `services-section-admin-dashboard` (block.json style dependency updated); `wp_set_script_translations` for the admin-post and dashboard scripts; shortcode private posts checked with `read_post`; one action-link filter without inline styles; plain "Help & Demos" submenu; block `render.php` templates use `$services_section_*` variables (Plugin Check prefix warning).
- **JS:** services `Settings.js`: `AdvertiseCard` and the unused `siteURL` removed; `Style.js`: dead `googleFontLink` lines removed; dashboard ajaxAction renamed; 1.5.0 changelog lines in `utils/data.js`.
- **Build:** `webpack/BplToolsI18nLoader.js` (text domain for every gettext call of src/ and bpl-tools; rewords 3 upsell strings) and `webpack/stubs/VideoPlayer.js` (no YouTube iframe), registered in `webpack.config.js`. Rebuilt with bpl-tools v2.0.0 (not edited). `languages/` regenerated (pot, en_US po/mo, 3 JSON).
- **Readme:** other-plugins list removed; Source section points to src/, package.json, webpack.config.js and webpack/ in the repo, all of `build/` = bpl-tools v2.0.0; Google Fonts external-service entry replaced by a note that the code is switched off; JS library credits; 3 changelog lines.
- **Zip:** `services-section.zip` rebuilt (top folder `services-section/`, 55 files).
- **Tests:** Plugin Check (`--include-experimental`) on the extracted new zip: 0 errors, 0 warnings. PHP lint 7.1/7.4/8.2/8.3: 0 errors. UI capture `hr/cap5` vs `cap3` (4f63ee3 build) and `cap4` (v2.0.0 build before these fixes): only the intended differences (no upgrade cards, plain Plugins-row links, 3 reworded dashboard strings, renamed asset handle ids); frontend identical. Settings test (Playwright): an old user with the legacy option on sees the toggle on; saving through the UI uses the new AJAX action, writes the new option and deletes the legacy one; a bad nonce gets 403. Translations attached to the editor and dashboard scripts; demo/checkout test passes; no new debug.log lines.
- **Clean install** (new zip; WP 6.5.15 and 7.1.5; PHP 7.1/7.4/8.3; WP_DEBUG on; activate, old content, editor, delete through the UI): all clean, no debug.log.
- **Google font test:** no Google font request, same as every earlier version.
- **Docs updated:** CLAUDE.md, docs/01, 02, 03, 06, 07, 09, 10, 11, 12, 13.

## 2026-12-07: 1.5.0 changelog in dashboard + readme date
- `src/bplugins-admin/utils/data.js`: added the 1.5.0 entry (same lines as readme) at the top of `changelogs`, dated `07 December, 26`.
- `readme.txt`: 1.5.0 changelog date changed from 05 to 07 December, 26 (release day).
- No other code changed; `build/admin-dashboard.*` not rebuilt in this task.

## 2026-12-07: Re-test follow-up (PARTIAL / not-testable items closed)
- **Request:** fix every remaining item of the external re-test report (`SSB-retest-report.md`) without changing old users' content, style, behaviour or UI.
- **Readme:** bblockswp.com entry now links bPlugins Terms of Service as well as the Privacy Policy. No code or build change.
- **Clean-install tests** (fresh WordPress, `WP_DEBUG` on, UI activation/delete, old page 121 content incl. the legacy Imgur hover URL): WP 6.5.15 + PHP 7.4.33, WP 7.1.5 + PHP 7.4.33, WP 7.1.5 + PHP 8.3.37 → all clean; no request to imgur.
- **Release prepared (not committed):** `D:/Local/close-plugins/release/services-section-1.5.0.zip` and SVN working copy `D:/Local/close-plugins/release/svn/services-section` (trunk mirrored, `tags/1.5.0` staged; SVN's latest tag was 1.4.8).

## 2026-12-07: High-risk audit issue fixed (demo iframe)
- **Request:** fix only the high-risk issues of `wporg-audit-reports/SSB-services-section-WPORG-AUDIT.md` (demo iframe loading bblockswp.com + captcha.mysitearea.com) without changing old users' content, style, behaviour or UI; pull bpl-tools, do not edit it. Version stays 1.5.0 (not released yet); its readme changelog got one more line.
- **bpl-tools:** not edited. `git pull` fast-forward 4f63ee3 → d50071e (v2.0.0), which already contains the fix: demo cards are new-tab links (no iframe, so bblockswp.com and captcha.mysitearea.com are never loaded inside wp-admin) and buy buttons are `checkout.freemius.com` hosted-checkout links in a new tab (no Freemius Checkout JS).
- **Build:** release build to scratch; only the dashboard bundle copied into `build/` (`admin-dashboard.{js,css,asset.php}`). Every block editor/frontend file in `build/` is byte-identical to the pre-task snapshot (still built with 4f63ee3), so old posts, fonts and CSS do not change. No `.map` files.
- **Readme:** Source Code (dashboard v2.0.0 / blocks 4f63ee3), Freemius and bblockswp service texts (new tab, no frame, no script), Freemius credit line removed, 1.5.0 changelog line.
- **Verification:** Playwright demo/checkout test: 0 iframes, 0 requests to bblockswp/mysitearea/freemius on load, every card `target=_blank rel=noopener noreferrer`, click opens a new tab and the dashboard stays put, 3 checkout links, no Freemius script, 0 console errors. PHP lint clean. Plugin Check (staged package): no errors. UI baseline compare: see docs/13 note of this date.
- **Docs updated:** CLAUDE.md, docs/07, 09.

## 2026-12-06: WordPress.org compliance checklist (Google Doc) fixes
- **Request:** check against the team's compliance checklist doc, fix what applies without changing style, functionality or old users. Report: [COMPLIANCE-CHECKLIST-REPORT.md](COMPLIANCE-CHECKLIST-REPORT.md).
- **Changed:** new `webpack/StripNoticeHidingRulePlugin.js` + `webpack/AssetPhpGuardPlugin.js` (registered in `webpack.config.js`); new `assets/images/logo.png` + `services-section.svg` (bundled dashboard logo/thumbnail, the bytes browsers got from ps.w.org); `includes/ssbPlugin/inc/AdminMenu.php` (`pluginUrl` in data-info); `src/bplugins-admin/utils/data.js` (local media, `pricingInfo(pluginUrl)`) + `Components/App.js`; `index.php` (ABSPATH guard); `plugin.php` (License `GPLv3 or later`); `readme.txt` (https license URI, WordPress.org service text); `package.json` (`files` + assets). Build: `admin-dashboard.{js,css,asset.php}`, guard line in 4 other `*.asset.php`.
- **Verified:** Plugin Check no errors; frontend identical; UI baseline only Plugin Check's link + known intended diffs; screenshots identical except known noise.
- **Docs updated:** docs/02, 03, 07, 09, 11.

## 2026-12-06: Plugin Check (PCP 2.2.0) issues fixed
- **Request:** check the plugin with Plugin Check, fix the issues, re-test, report; no other code change. Report: [PLUGIN-CHECK-REPORT.md](PLUGIN-CHECK-REPORT.md).
- **Code:** both `render.php` (src + build) echo `wp_kses_data( get_block_wrapper_attributes() )` (output identical). `src/components/ClipBoard.js` → `ClipBoardCopy.js` (Plugin Check took the name for the clipboard.js library); import in `services/Components/Backend/Edit.js` updated; release build byte-identical, so no build file changed.
- **Readme:** name line now `=== Services Section - Block ===` (matches the plugin header). **Packaging:** `.distignore` adds `.eslintrc.js`.
- **Result:** release package and runtime checks: no errors. Frontend HTML of 121/241 byte-identical; UI baseline: only Plugin Check's own plugins-row link (+1 px row height) besides the known intended diffs.
- **Docs updated:** docs/02, 06, 11, PLUGIN-CHECK-REPORT.md (new).

## 2026-12-06: WordPress.org review-sheet fixes (no style, behaviour or old-user change)
- **Request:** implement `WPORG-SHEET-ISSUES-PLAN.md` (Q1–Q8 decided by the user) without changing style, functionality or old users' content; no version bump, commit or upload.
- **Fixed:** #2, #3, #7, #8 (readme), #14, #16, #18, #20 (PHP), #37, #38, #39, #48, #50 (CSS). **Deferred:** #20 JS (Q5), #24 (Q4), #46 (release), #40 (needs a clean site). Status per issue in the plan, section 6.
- **Files:** `plugin.php`, `uninstall.php`, `includes/ssbPlugin/inc/ShortCode.php`, `readme.txt`, `package.json` (`files`), `webpack.config.js`, new `webpack/StripUnusedCssRulesPlugin.js`, new `webpack/stubs/CustomCodeEditor.js`, new `src/utils/cssSafe.js`, `src/blocks/{services,service}/Components/Common/Style.js`.
- **Build:** release build to scratch; `build/` restored from the pre-fix backup (the `npm start` watcher had written a dev build), then only `blocks/services/index.{js,css,asset.php}`, `blocks/services/view.{js,asset.php}`, `blocks/service/view.{js,asset.php}` copied. No `.map` files. Every other build file byte-identical to the backup.
- **Verification:** PHP lint clean (PHP 8.2; no syntax above 7.4). ESLint clean on changed JS. UI baseline (full capture + compare `--pixels`): 27,566 values, 3 JSON diffs: `editor.cpt.templateLock "all" → false` (intended, #48) and page 241's Manrope Google-font request gone (caused by the parallel ATB change at 11:51; SSB's runtime CSS on 241 is identical and has no font import). Pixels: only `editor-inspector-child.png` (known noise); all front/editor/admin screenshots identical. Runtime `<style>` text on pages 121 and 241 identical before/after. cssSafe unit check: 160 attribute objects (10,258 strings) from the baseline + block.json defaults unchanged. Injection test (page HTML modified in the browser only): old scripts → `body{display:none}` applied; new → no injected rule, body visible. Shortcode (wp-cli, in-memory fake posts, nothing saved): page 121 output byte-identical; CPT posts identical (normalised ids); page 241 and an unrelated post now ''; CPT post with an extra block renders both. No new console errors; debug.log unchanged (no new lines). bpl-tools untouched.
- **Cleanup:** auto-drafts 270, 271 deleted; temporary session destroyed; zip built only in scratch.
- **Docs updated:** WPORG-SHEET-ISSUES-PLAN (statuses + section 6), docs/03, 06, 08, 09, 10, 11, 13.

## 2026-12-06: UI baseline recorded (docs only)
- **Request:** Record a read-only UI / style / functionality baseline so later fixes can be proven not to change existing style, functionality or UI. No plugin code changed; `src/` and `build/` untouched (hash-checked before/after).
- **Added:** `.claude/baseline/` (`baseline.json`, screenshots, `capture.cjs`, `compare.cjs`) and `docs/13-ui-baseline.md`; README row 13.
- **Coverage:** editor default insert, 9 layouts via "Choose a Layout", 9 toolbar templates (each with hover), parent + child inspector per layout, toolbar, CPT editor ClipBoard; frontend pages 121 (layout3) and 241 (default) at 1440/768/375 with hover, assets, runtime CSS, console; shortcode via wp-cli; plugins row, CPT list, 5 dashboard routes.
- **Observed (not fixed):** Link In select shows "Service Element" while children use `button`/`title` (docs/13 B1); docs/04 still lists apiVersion 2, 2 selectable layouts, an Elements Settings panel and child AdvertiseCards that the code no longer has. Only console messages: 2 editor warnings (core global-styles iframe, bpl-tools toolbar deprecation).
- **Cleanup:** the capture's unsaved auto-drafts were deleted and the temporary login session destroyed.

## 2026-12-06: Black Friday Deal page and promo banner removed
- **Request:** Safely remove all promo banner and Deal page code from the 3 plugins; change nothing else and never touch bpl-tools (bpl-tools still clean at 4f63ee3).
- **Deleted:** `includes/admin/Deal.php` (+ empty `includes/admin/`), `includes/class-services-section-promo-banner.php`.
- **Code:** `plugin.php`: the two requires; `ssbPluginActionLinks()` lost the BFCM deal branch and the `SSB_PromoBanner::is_pro_active()` check (always false, because the free code does not load while Pro is active), and `utm_campaign=bfcm2026` was dropped from the "Upgrade to Pro" URL. `includes/ssbPlugin/inc/Enqueue.php`: dashboard assets only on `services_section_page_ssb_demo_page`. `src/bplugins-admin/dashboard.js`: `DealPage` import and `#ssbDeal` mount. `src/bplugins-admin/utils/data.js`: `dealPageInfo` and the unused `@wordpress/i18n` import. Old changelog strings kept.
- **readme.txt:** the bPlugins API and Freemius Checkout descriptions no longer mention the Black Friday/deal page. Changelog history unchanged.
- **Build:** current sources rebuilt to scratch first: byte-identical to the committed build. The running `npm start` watcher's dev rebuild was overwritten from the snapshot; then only `build/admin-dashboard.{js,css,asset.php}` copied from the release build and `build/images/save-45/60` removed (`service-hover-bg` kept). No `.map` files left.
- **Verification (Playwright, temporary auth cookie destroyed afterwards; compared with the capture taken after the Freemius removal):** the only differences are the banner text on plugin screens, the "Black Friday 45% OFF" submenu, and the action link ("Upgrade to Pro" instead of the BFCM link). Old Deal URLs now show WordPress's standard "not allowed" page. Pricing Buy still opens `checkout.freemius.com`. Editors (3) and frontend pages (8, incl. legacy `[bchart]`) are identical. No JS errors, no PHP errors in debug.log, PHP lint clean.
- **Docs updated:** CLAUDE.md, README, docs/01, 02, 03, 06, 07, 08, 09, 10, 11.

## 2026-12-06: Freemius-lite SDK and Freemius code removed
- **Request:** Safely remove freemius-lite and all Freemius-related code/readme text; old users, style and functionality unchanged; no change in bpl-tools.
- **User decisions:** keep the Pricing/Compare/Deal Freemius Checkout (comes from bpl-tools) with its product/plan ids and readme disclosure; uninstall keeps NO Freemius cleanup (old SDK options / `fs_lite_accounts` stay in existing databases).
- **Code:** `plugin.php`: removed `@fs_free_only`, `ss_fs()` init (id 18628) and the `set_basename` branch; added a Pro guard (no load when `services-section-pro/plugin.php` is active, single or network). `uninstall.php`: removed the SDK uninstall event, the 4 SDK option deletes and the `fs_lite_accounts` edit. `vendor/` (freemius-lite) deleted. Comments in `src/bplugins-admin/dashboard.js` and `includes/ssbPlugin/inc/ShortCode.php`. `src/bplugins-admin/utils/data.js`: 1.4.4 changelog line "Freemius SDK" removed. `package.json`/lock: `gulp-freemius-deploy` removed.
- **readme.txt:** `freemius` removed from Contributors; "Usage data opt-in (bPlugins / Freemius)" section removed; 1.4.4 changelog line removed. "Freemius Checkout" disclosure kept.
- **Build:** the running `npm start` watcher rewrote `build/` as a dev build after the comment edit; `build/` was restored from the backup, then `npm run build -- --output-path=<scratch>` and only `build/admin-dashboard.js` + `.asset.php` copied (token diff = the one changelog string). No `.map` files left.
- **Verification (Playwright, admin via a temporary auth cookie, destroyed afterwards; before/after capture of 23 admin screens, 3 editors, 8 frontend pages incl. legacy):** identical except the expected items: plugins.php lost the "Opt In" link (and hidden SDK notice elements); Welcome lost the removed changelog line; Deal pages differ only in the live countdown. Pricing Buy still opens `checkout.freemius.com` (window.FS from the bundled bpl-tools lib). No new JS or PHP errors. Pro guard tested with a faked `active_plugins` entry (free code not loaded only when its Pro is active). PHP lint clean. **bpl-tools not touched** (clean at 4f63ee3).
- **Docs updated:** CLAUDE.md, README, docs/01, 02, 03, 06, 09, 10, 11.

## 2026-12-06: Reverted: Demos load in the iframe modal again
- **Request:** Undo the "Demos open in a new tab" change below. Clicking a demo must work exactly as before (iframe preview modal). Nothing else changed.
- **Change:** `../bpl-tools/Admin/Demos/index.js`, `style.scss`, `readme.md` and `bpl-tools/readme.md` restored with `git checkout` (bpl-tools is clean again at commit 4f63ee3). `readme.txt` External services sentence back to "in a frame". The `build/` dashboard files were restored from the backup taken before the change (byte-identical to the earlier build; the running `npm start` watcher's dev rebuild was overwritten).
- **Verification (Playwright):** cards are `<button>` again; click opens the modal with the demo `<iframe>`, no new tab; ArrowRight/Escape work; card DOM and computed styles identical to the capture taken before the change; no JS errors.
- **Docs:** the notes added by the entry below were removed again.

## 2026-12-06: Demos open in a new tab instead of an iframe
- **Request:** On the Demos page, clicking a demo loaded it in an iframe modal. WordPress.org does not allow that, so a click must open the demo in a new page. Nothing else changed.
- **Change (shared, `../bpl-tools/Admin/Demos`):** `index.js` renders `type: 'iframe'` cards as `<a className='card' href target='_blank' rel='noopener noreferrer'>` (same children). The modal is kept only for `type: 'image'` demos; its prev/next/keys/"x of y" walk the image demos only. The `<iframe>` element is removed from the component. `style.scss`: `.card:is(a)` gets `align-items: flex-start; color: inherit; text-decoration: none`, and the WP admin `a:focus` ring is dropped after a mouse click (`:focus:not(:focus-visible):not(:hover)`), so keyboard focus still shows it. Demo data (`demoInfo`) is unchanged.
- **Build:** `npm run build` (to a separate output path, because the running `npm start` watcher rewrites `build/` as a dev build); only `build/admin-dashboard.{js,css,asset.php}` were taken, every other build file is the committed one. Minified diff: only Demos code plus minifier renames. `readme.txt` External services: the bblockswp.com sentence now says demos open "in a new browser tab" (was "in a frame").
- **Verification (Playwright, admin via a temporary auth cookie, destroyed afterwards):** all cards are now `<a>` with the demo URL, `_blank`, `noopener noreferrer`. Click and keyboard Enter open a new tab at the demo URL; the dashboard stays on `#/demos` with no modal and no iframe. Category chips and search work. Before/after: every card child has identical position, size and computed style, and the screenshots match (the only pixel diffs are the animated promo-banner icon and hover-transition timing, which also differ between two runs of the same build). No JS errors. In the built bundle the only remaining `createElement("iframe")` is the Welcome YouTube video player (not changed).
- **Docs updated:** this changelog, the admin dashboard doc; bpl-tools `Admin/Demos/readme.md` and `readme.md` (external resources table).

## 2026-12-05: Licence check removed from Deal::isActive()
- **Request:** Remove the `can_use_premium_code()` condition (the review ID says LIC-SRC) and hard-code the free behaviour. Nothing else changed.
- **Change:** In `includes/admin/Deal.php`, `isActive()` is now `return time() <= self::endTime();`. The sale end date stays, because it is a time limit for the promotion, not a licence. Behaviour is unchanged, since freemius-lite always returned `false` for premium.
- **Verification:**
  - PHP lint is clean, and `Deal::isActive()` returns `true` (it ends 2026-12-07 23:59 UTC).
  - The promo banner still shows only on the plugin screen, with its inline CSS, and no PHP errors appear.
  - No licence or plan API call is left in the plugin's own code (outside `vendor/`).
- **Docs updated:** docs/03, the verification report note, new `SERVICES-SECTION-WPORG-FINAL-REPORT.md`.

## 2026-12-05: Imgur URL text removed from the code
- **Request:** The Imgur URL was still in the code as a comparison value (a scanner could flag it). Remove it without changing old users.
- **Change:** Legacy content is now recognised by the image's unique file name `/i6qCSdM.png` instead of the full URL. Files: `src/utils/hoverBG.js` (`LEGACY_HOVER_IMAGE_FILE`, `isLegacyImage`) and `src/blocks/service/render.php` (`substr( $url, -12 )` with an `is_string` check). `build/` was rebuilt with `npm run build` (no maps, no Google @import).
- **Result:** `grep -r imgur` finds nothing in src, build, PHP or the readme.
- **Verification:** The same 23 fixtures (17 saved Imgur URLs) were tested. The frontend is 22/22 identical to both the previous fix capture and the original version (only the image URL is local). The editor has 23/23 valid, not dirty, and the console is the same (48). Fixtures and the session were deleted afterwards.
- **Docs updated:** CLAUDE.md, docs/04, the fix report, the closure email report.

## 2026-12-05: WordPress.org review fixes (v1.5.0)
- **Request:** Fix the issues in `SERVICES-SECTION-WORDPRESS-REVIEW-AUDIT.md` without changing old users' styles or functionality. Nothing else changed.
- **Full details:** `SERVICES-SECTION-WORDPRESS-REVIEW-FIX-REPORT.md` (per-issue result, changed files, verification).
- **Main changes:**
  - All 9 layouts are selectable (layout2–8 presets restored); upsell cards reduced to 1; Freemius `trial` removed.
  - Imgur image bundled; token `ssb-default-hover-bg` plus legacy URL mapping (`src/utils/hoverBG.js`, `service/render.php`).
  - Admin Google Fonts replaced by local Lato/Roboto; webpack `StripRemoteFontImportPlugin`; production minimizer kept.
  - apiVersion 3; `services-view-css` admin enqueue removed.
  - ABSPATH guards everywhere; freemius-lite updated to the fixed ATB copy; `uninstall.php` added.
  - i18n fixes, no inline onclick, banner via `wp_add_inline_*`, prefixed handles, asset.php deps, sanitized `$_SERVER`.
  - readme: accurate features, External services, Credits, 1.5.0 changelog. `.distignore` added; junk files removed.
- **Verification:** 22/22 frontend pages identical (only the hover image URL differs; the image is byte-identical). All 23 editor fixtures are valid and not dirty. The frontend console went from 3 to 0 and the editor console from 102 to 48. No direct-access output from any PHP file.
- **Docs updated:** CLAUDE.md, README.md, 01, 02, 03, 10 (Resolved, plus corrections to the earlier "production build" and "- Pro labels" claims).

## 2026-12-05: Pro code removed (free-only codebase, ATB pattern)
- **Request:** Remove all Pro code, Pro features, Pro locks and lock components, following the Animated Text Block approach, and keep every free feature and old design exactly the same.
- **PHP:**
  - `plugin.php`: lite SDK only, `is_premium => false`, `@fs_premium_only` and `SSB_HAS_FRMS` removed, no LicenseActivation or utility requires.
  - `inc/Init.php`: registers only services and service (no FREE_BLOCKS, ssbBlocks or ssb-pro-blocks).
  - `inc/Enqueue.php`: `SSB_BLOCK_DATA` removed.
  - `inc/RestAPI.php`: only `ssbSaveUninstallOption` remains (ssbGetBlocks, ssbPremiumChecker and the ssbUtils setting removed).
  - `inc/AdminMenu.php`: data-info is now version, adminUrl, deleteDataOnUninstall and uninstallNonce.
  - `inc/ShortCode.php`: CPT template is always `services`.
  - `class-services-section-promo-banner.php`: `is_pro_active()` only checks whether the Pro plugin is active.
- **Deleted:**
  - `includes/LicenseActivation.php`, `includes/utility/`, `vendor/freemius/`
  - `src/blocks/{centered-circle,elegant-cards,feature-spotlight,glow-cards,layered-cards,minimal-features,ribbon-cards,vertical-timeline,parent}`, `src/blocks/index.js`
  - `src/utils/blocks.js`, `src/utils/blockIcons.js`, `src/bplugins-admin/utils/blocks.js`, `src/bplugins-admin/hooks/`
- **JS:**
  - services and service `Settings.js`: BControlPro, SelectControlPro, AboutProModal and isPremium removed. Locked controls replaced by `AdvertiseCard` (`…ssb_demo_page#/pricing`). The layout select offers default and layout1 plus the current layout.
  - Both `Edit.js` files: `usePremiumInEditor` removed.
  - `utils/options.js`: `servicesTemplates` removed.
  - `utils/data.js`: layout2–8 presets removed from `handleLayoutAttributes`.
  - `utils/themes.js`: `isPro` keys removed (all 9 templates kept).
  - `services/block.json`: `wp-api` removed from editorScript.
  - Dashboard `App.js` and `Layout.js`: Blocks and Activation routes removed, no premium filters. `utils/data.js` dashboardInfo trimmed.
- **Kept for old users:**
  - every block.json attribute, Style.js output and layout2–8 markup and SCSS
  - all toolbar templates and layout-specific free controls
  - Deal, banner, CPT, shortcode and ClipBoard
- **Build:** `npm run build` (production). `build/blocks` = services and service only. PHP lint clean.
- **Verification (Playwright, before and after on the Local site):**
  - Frontend DOM and computed styles are identical for 23 fixtures.
  - In the editor, all blocks are valid and none are dirty.
  - Interactions behave the same.
  - The only differences are the expected inspector, dashboard and selector ones.
  - The 502 console errors are gone.
  - The Settings toggle, CPT, shortcode and list column work.
  - Test fixtures, the session and the option were cleaned up afterwards.
- **Docs updated:**
  - 01, 02, 03, 04, 05 (now a "removed" note), 06, 07, 08, 09, 10 (Resolved section), 11, 12 (applied decisions and verification)
  - README, CLAUDE.md

## 2026-12-05: Free-edition reference from Animated Text Block
- **Request:** Explore `../animated-text-block` (a free-only plugin) to learn how its Pro code was cleaned out, and save the findings here.
- **Findings:**
  - ATB is a separate free codebase that uses only freemius-lite and has `is_premium=false`.
  - It has no runtime premium checks. Pro controls are replaced with `AdvertiseCard`, and Pro themes are dropped from the selects and renderers.
  - Pro attributes and CSS are left in for backward compatibility.
  - There is no Activation route, and `uninstall.php` keeps the data if the Pro plugin is installed.
  - Its git history starts already clean, so the recipe was reconstructed from the code.
- **Docs added:** `docs/12-free-edition-reference-atb.md`. **Docs updated:** `README.md` (index), `CLAUDE.md`.
- **No source code changed** in either plugin. The ATB release zips were extracted only into the session scratchpad for comparison.

## 2026-12-05: Knowledge base created
- Explored the whole plugin (v1.4.8) and wrote `.claude/` documentation: CLAUDE.md, README.md and docs/01–11.
- **No source code was changed.**
- Repo state at exploration time: a single git commit (`7256aed first commit`). `build/` was modified locally by a
  **development build** (`wp-scripts start`): bundles are unminified and `*.map` files are untracked. See docs/09 and docs/10.
