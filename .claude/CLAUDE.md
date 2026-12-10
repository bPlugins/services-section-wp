# Services Section Block — Claude working rules

This folder is the **long-term development memory** for the `services-section` plugin
(WordPress.org slug `services-section`, Freemius product ID 18628 (used only by the Pricing/Feature Comparison checkout), version 1.5.1 since 2026-12-10 (1.5.0 was the 2026-12-05 review release)).

## Before any task
1. Read [README.md](README.md) (index) and the `docs/*.md` file(s) relevant to the task.
2. Use [docs/11-feature-file-map.md](docs/11-feature-file-map.md) to jump straight to the code that owns a feature.
3. Check [docs/10-known-issues.md](docs/10-known-issues.md) — the bug you are asked about may already be analysed there.

## After any change to the project
1. Update every affected doc in `docs/` (attributes, controls, file paths, flows).
2. Add a dated entry to [CHANGELOG.md](CHANGELOG.md) (what changed, which files, which docs updated).
3. If a known issue was fixed, move it to the **Resolved** section of `docs/10-known-issues.md`.
4. If a layout or template is added, update the "keep in sync" list in `docs/02-architecture.md` and `docs/04`.

## Hard facts to remember
- Source in `src/`, compiled output in `build/` (**build/ is committed and is what WordPress loads**). PHP registers blocks from `build/blocks/*`.
- `../bpl-tools/` is a **sibling folder** (shared bPlugins library), imported by relative path. It is not inside this plugin and not an npm package. Changes there affect other plugins.
- **Free-only codebase since 2026-12-05.** Blocks: `services` + `service` (child). No Pro blocks, no selector, no licence checks, no `ssbIsPremium()`, no block toggles. Do not re-add Pro code; upsell with bpl-tools `AdvertiseCard` (`#/pricing` link).
- Never remove attributes from block.json or values from Style.js / layout components: old posts and the 9 toolbar templates rely on them (layouts 2–8 included).
- All blocks are dynamic: `render.php` prints an empty wrapper with `data-attributes` JSON, and `view.js` hydrates it with React on the frontend.
- Text domain: `services-section`. PHP namespace: `ServicesSection` (was `SSB` until 2026-12-07). Constants: `SERVICES_SECTION_VERSION` (fixed `'1.5.1'`, no `time()`), `SERVICES_SECTION_DIR_URL`, `SERVICES_SECTION_DIR_PATH`. Global functions/variables use `services_section_`; asset handles `services-section-*`. Help & Demos page slug `services_section_demo_page` since 2026-12-08 (`AdminMenu::redirectLegacyDemoPage()` sends the old `ssb_demo_page` URL there on `admin_menu`, before WordPress denies unknown pages; the `#/tab` fragment survives). Kept on purpose for old users: block names `services-section/*`, DOM id `ssbCurrentBplDashboard`, `data-ssb-shortcode-id`, the folder `includes/ssbPlugin`, the token `ssb-default-hover-bg` and the old options `services_section_delete_data_on_uninstall`/`ssbDeleteDataOnUninstall` stay unread in old databases. No upgrade card (`AdvertiseCard`) in the block settings since 2026-12-07. Google fonts stay off (bpl-tools v2.0.0 default; SSB never loaded them), and `webpack/StripGoogleFontsLoader.js` leaves the unused fonts.googleapis.com link of bpl-tools `utils/getCSS.js` out of the build (2026-12-08; the build fails if bpl-tools changes that line). `webpack/BplToolsI18nLoader.js` adds the `services-section` domain to bpl-tools gettext calls and rewords 3 upsell strings; `webpack/stubs/VideoPlayer.js` replaces the unused bpl-tools VideoPlayer. Block `render.php` templates use `$services_section_*` variables (Plugin Check prefix rule). No Freemius SDK (Freemius-lite removed 2026-12-06); the Pricing/Feature Comparison buy buttons are hosted-checkout links (new tab) from bpl-tools v2.0.0; the dashboard (`build/admin-dashboard.*`) is built with bpl-tools v2.0.0, the blocks with 4f63ee3 (2026-12-07). No Deal page or promo banner (removed 2026-12-06). Never edit bpl-tools for plugin-only tasks.
- **Review-artifact fixes (2026-12-09):** frontend title/desc go through `src/utils/safeInlineHTML.js` (keep it); `webpack/FreeEditionLoader.js` removes the bpl-tools dashboard `isPremium` branches at build time (fails loudly if bpl-tools changes); shortcode column id is `services-section-shortcode-<id>` (no `window.copyBPlAdminShortcode`); `services/render.php` allow-lists `layout` and `absint`s columns; no `function_exists`/`class_exists` wrappers around own code; no en_US translation files. Font Awesome Free is 7.3.1 since 2026-12-10 (6.7.2 before; the user asked for 7). `includes/assets/css/font-awesome.min.css` is made by `.claude/tools/make-fa7-css.js` from FA's `css/all.min.css`: no v4compatibility @font-face; `.fa-arrow-turn-right` added to the `.fa-share` rule (6.4.2 alias); the FA 7 base rule edited in place to `width:var(--fa-width,auto)` without `text-align:center` (keeps the FA 6 icon width; `.fa-fw` keeps 1.25em + centre); `Font Awesome 6 Free/Brands` @font-face aliases; `.fa-vector-square` (removed in 7, offered by the old picker) shows `object-group`. Only the 3 `.woff2` files are bundled (FA 7 has no .ttf). Keep these compat parts when updating FA. **Review email fixes (2026-12-10):**
- No request to api.bplugins.com: `webpack/BundledProductLoader.js` swaps the bpl-tools Pricing/FeatureCompare `fetch()` for `src/bplugins-admin/utils/bundledProduct.js` + `product-18628.json`. Keep it, and never add a remote call without opt-in.
- No Our Plugins page (it installed and activated plugins): route removed, `displayOurPlugins: false`.
- Dashboard feature lists follow readme.txt (RDM-1):
  - `product-18628.json` Free = the readme's "Free Features" list.
  - Pro = the Free rows + the readme's "Services Section Pro" list.
  - `data.js` `proFeatures` = that Pro list.
  - Never list a free control as Pro.
  - Change all three together (see docs/07).
- **No uninstall feature since 2026-12-10 (user's request):** no `uninstall.php`, no `inc/Ajax.php`, no dashboard Settings page/route/nav item (old `#/settings` → Welcome), no `deleteDataOnUninstall`/`uninstallNonce` in the dashboard data, no `SettingsDefaultsLoader`. Deleting the plugin leaves posts and options. Do not re-add it unless asked.

**1.5.1 (2026-12-10):**
- `safeInlineHTML` checks `href` after decoding entities.
- The CPT has `exclude_from_search: true`.
- `StripUnusedCssRulesPlugin` also drops `.bPlVideoModal`.
- `package-lock.json` is in `.distignore`.
- Dead `src/utils/functions.js`, `titleIcon` and `animationDirectionOption` were deleted.
- Git tag `1.5.1` is the release source (the readme links it).

Kept on purpose: the demo URL `services-sectio-vertical-timeline-block` (unverified, demo site is behind a captcha). See FINAL-REVIEW-FIX-REPORT-2026-12-09.md.
- When the request is exploration or documentation only, do not edit source code.
- **WordPress.org review fixes (1.5.0):** all 9 layouts are free and selectable; the default hover image is the token `ssb-default-hover-bg` (`src/utils/hoverBG.js`, old content saved with the Imgur URL is recognised by the file name `/i6qCSdM.png` and maps to the bundled image; do not put the Imgur URL back in the code); admin fonts are local; apiVersion 3; `uninstall.php` exists. See [SERVICES-SECTION-WORDPRESS-REVIEW-FIX-REPORT.md](SERVICES-SECTION-WORDPRESS-REVIEW-FIX-REPORT.md).
- **Review-sheet fixes (2026-12-06):** both Style.js use `src/utils/cssSafe.js` (keep it when adding CSS values); webpack stubs the bpl-tools CustomCodeEditor and strips `.labelPro` rules; CPT has no template lock and the shortcode renders CPT posts fully, other posts only when their first block is `services-section/services`; `package.json` `files` decides the zip. See WPORG-SHEET-ISSUES-PLAN.md section 6.
- Release builds: `npm run build` only. `npm start` writes a dev build (maps, no minify). A watcher started before the 1.5.0 webpack change also brings back the Google @import, so restart it.
- The Pro removal followed [docs/12-free-edition-reference-atb.md](docs/12-free-edition-reference-atb.md); its last section records the decisions and the Playwright verification method (reuse it for regression checks).
