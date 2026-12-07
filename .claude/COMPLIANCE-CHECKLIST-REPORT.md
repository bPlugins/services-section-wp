# WordPress.org Plugin Compliance Checklist report: Services Section Block

Date: 2026-12-06. Source: the team's "WordPress.org Plugin Compliance Checklist" (Google Doc, parts 1–7). Parts 5–6 (Code of Conduct, forum rules) and the SVN/release-process items are about people and releases, not code, so they are not checked here.

## Found and fixed

| Checklist item | Problem | Fix |
|---|---|---|
| 11 Do not hijack the dashboard ("never hides other plugins' notices") | The dashboard CSS (from bpl-tools) had `.notice, .fs-notice, … { display: none !important }`, hiding every other plugin's and WordPress's notices on the plugin's dashboard page | New `webpack/StripNoticeHidingRulePlugin.js` removes that rule from `build/admin-dashboard.css` at build time (bpl-tools untouched) |
| 8 Dashboard logos bundled, not from ps.w.org | Dashboard logo, pricing logo and thumbnail loaded from `ps.w.org` | Bundled in `assets/images/logo.png` and `assets/images/services-section.svg` (exactly the bytes the browser received), `pluginUrl` passed in `data-info` (`AdminMenu.php`), `utils/data.js` + `App.js` use it; unused remote `banner` removed; `package.json` `files` includes `assets` |
| Part 3 ABSPATH guard in every PHP file | 5 generated `build/**/*.asset.php` and `index.php` had no guard | New `webpack/AssetPhpGuardPlugin.js` (array unchanged); `index.php` guarded |
| 1 GPL licensing / Part 4 header | Header `License: GPLv3`, readme `GPLv3 or later` | Header `GPLv3 or later`, License URI `https://www.gnu.org/licenses/gpl-3.0.html` (readme URI also https) |
| 6 External services matches code | Readme said the admin pages show this plugin's icon/banner from WordPress.org | Text updated: only the *Our Plugins* page uses WordPress.org (exempt); the plugin's own icon is bundled |

## Checked and already compliant
No eval/extract/curl/HEREDOC/sessions/ini_set/WP_PLUGIN_DIR; no custom updater; no remote enqueues; no `time()` versions; admin assets only on the plugin's screens; one submenu; no activation redirect; shortcode respects passwords and post status and renders only the plugin's block; AJAX handler nonce + capability; text domain literal; blocks `services-section/*` apiVersion 3, no template lock; handles prefixed `ssb-`; uninstall.php with opt-in deletion; no Pro locks (AdvertiseCard upsells only); readme name = header name, 5 tags, short description 149 chars, ~1,050 words, External services + Source sections; Plugin Check on the package: no errors; `.distignore` + `package.json files` control the zip.

## Left as is (reason)
- `ssb` prefix (options `ssbDeleteDataOnUninstall`, AJAX action, handles) is 3 characters; renaming the option would lose existing users' setting.
- Google Fonts: only for blocks whose saved typography uses a Google font (older/Pro content); documented in the readme.
- Font Awesome 6.4.2 not the latest (earlier decision); release items (version, SVN, clean-site test) are for the release.

## Tests (no style, functionality or old-user change)
- PHP lint clean; Plugin Check (package): no errors; scan: every PHP file guarded, no ps.w.org, no notice-hiding rule.
- Release build: block `index.js`/`view.js`/CSS byte-identical; only `admin-dashboard.{js,css,asset.php}` and the guard line in the other `*.asset.php`.
- Frontend HTML of pages 121 and 241: identical.
- UI baseline (27,566 values + 59 screenshots): only Plugin Check's own plugins-row link (+1 px row height) and the known intended diffs from earlier today (template lock, page 241 Manrope); screenshots: all identical except that row and the known-noise `editor-inspector-child.png`. The dashboard logo first differed (curl had fetched a newer icon than browsers get from the ps.w.org CDN); replaced with the browser's file, then pixel-identical.
- Other plugins' notices: none exist on this site, so the dashboard looks the same; on sites with notices they are now visible there.
- debug.log: no new plugin lines. bpl-tools untouched. No version bump or commit.
