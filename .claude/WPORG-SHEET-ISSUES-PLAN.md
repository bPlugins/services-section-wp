# SSB: WordPress.org review-sheet issues, audit and fix plan

| | |
|---|---|
| Date | 2026-12-06 (read-only audit, no code changed) |
| Plugin | Services Section Block **1.5.0** (working copy on top of git `711f96f`), WP 7.1.5, PHP 8.2 (Local) |
| Source | Two Google Sheet tabs (gid **1350001** and gid **1869602010**), read 2026-12-06 and merged into 57 unique issues: `C:/Users/shiha/AppData/Local/Temp/claude/s/059460121661/scratchpad/ISSUES-UNIQUE.md`. The issues come from review emails for many bPlugins plugins, so each one was checked against SSB. |
| Method | Code and `build/` grep (bpl-tools code bundled into `build/` included), PHP lint (clean), Playwright network log (frontend pages 121 and 241 logged out; plugins.php, CPT list, all 6 dashboard routes, Demos click, editor of page 121 as admin) incl. the request headers, readme link check (curl), `debug.log` scan. `src/` and `build/` hashes are identical to `baseline-ssb-hash-after.txt` after the audit. |
| Rules | Never change `../bpl-tools`. Old users' content, styles and behaviour must stay the same, and [docs/13-ui-baseline.md](docs/13-ui-baseline.md) must still match. Keep the scope narrow. Release builds go to a scratch path. |

**Counts:** Applies **15** · Already fixed **15** · Needs verification **1** · Not applicable **26** · Blocked (bpl-tools) **0 whole issues**. Parts of #8, #20 and #50 are blocked; they are listed in section 4.

## 1. All 57 issues

| # | Short title | Status | Evidence |
|---|---|---|---|
| 1 | apiVersion 2 | Already fixed | `build/blocks/{services,service}/block.json:2` `"apiVersion": 3`. |
| 2 | Remote media / remote URL strings | **Fixed 2026-12-06** | The Imgur image is bundled (no `imgur` anywhere). But `build/blocks/services/index.js` (the editor bundle) contains Ace editor HTML snippets with `https://cdnjs.cloudflare.com/ajax/libs/html5shiv/3.7.3/html5shiv(.min\|-printshiv.min).js` and `http://www.apple.com/quicktime/download/`, `qtplugin.cab`. The same kind of string was flagged in another plugin. They come from bpl-tools `Components/CustomCodeEditor` (react-ace 1.45.2 + `ace-builds/.../snippets/html` + htmlhint). The barrel `bpl-tools/Components/index.js:14` pulls it in, and SSB imports that barrel in both `Settings.js`. SSB never uses the code editor. |
| 3 | Human-readable source for compiled JS/CSS | **Fixed 2026-12-06** | `.distignore` keeps `src/`, but the bundled bpl-tools code lives in `../bpl-tools`, outside the package. The readme has no source/repo/build section. `wp-scripts plugin-zip` (the `bundle` script) leaves `src/` out (see #7). bpl-tools `Admin/lib/fs.js` (Freemius Checkout, minified, 15 KB) is bundled into `build/admin-dashboard.js` without its source. |
| 4 | Google Fonts without consent | Already fixed (residual decision) | Admin Lato/Roboto are local (`build/fonts/*`); the webpack `StripRemoteFontImportPlugin` drops the `@import`. Frontend: `services/Components/Common/Style.js:51-52` emits a Google `@import` **only** when the saved `titleTypo`/`descTypo` has a `fontFamily` (block.json defaults have none; the free UI has no typography control; in 1.4.8 it was Pro-only). Disclosed in readme "Google Fonts". Network log: page 121 makes 0 external requests. Page 241's `fonts.googleapis.com/css2?family=Manrope` comes from the ATB block on that page, not SSB. |
| 5 | TikTok embed.js | Not applicable | No TikTok code. |
| 6 | Non-GPL libraries (GSAP, Fancybox) | Not applicable | None bundled. Bundled: Font Awesome Free 6.4.2 (CC BY/OFL/MIT), react-router 7.9.4 (MIT), immer (MIT), Ace 1.45.2 (BSD, removed by the #2 fix), htmlhint (MIT, removed by #2), Freemius Checkout JS (`@freemius/checkout`, MIT; see #3). |
| 7 | Files missing from the shipped package | **Fixed 2026-12-06** | `npm run bundle` → `wp-scripts plugin-zip`. Without a `files` field in `package.json`, it zips `${name}.php` = **`services-section.php`**, but the main file is **`plugin.php`** (`node_modules/@wordpress/scripts/scripts/plugin-zip.js:30-43`). It also drops `index.php`, `src/`, `webpack*`. A zip made this way would not activate. |
| 8 | Phoning home / readme says no data sent | **Fixed 2026-12-06** (readme; fetch itself blocked) | The Pricing and Feature Comparison routes fetch `https://api.bplugins.com/wp-json/bpl/v1/products/18628` on page open. Playwright header log: **`Referer: http://close-plugins.local/`** and **`Origin: http://close-plugins.local`** are sent, and the same Referer goes to `ps.w.org` and `bblockswp.com`. The readme says "No personal data or site data is sent". The fetch itself lives in bpl-tools `Admin/Pricing` (making it click-to-load is blocked). |
| 9 | Trialware / locked features | Already fixed | 1.5.0: all 9 layouts selectable, no licence/premium checks, no block toggles (`Init.php:23-24`, `utils/data.js` presets). The only upsell is one `AdvertiseCard` link (allowed). The template lock is tracked separately as #48. |
| 10 | Remote CDN files (FA, webfonts…) | Already fixed | `Enqueue.php:21,41` local `includes/assets/css/font-awesome.min.css` + local `webfonts/*.ttf`. No CDN URL in PHP or CSS. |
| 11 | bfields library path | Not applicable | No bfields. |
| 12 | Analytics / feed caps | Not applicable | No such features. |
| 13 | Review link filtered to 5 stars | Already fixed / OK | `build/admin-dashboard.js` and `build/blocks/services/index.js` link to `https://wordpress.org/support/plugin/${slug}/reviews/#new-post`. No `filter=5` anywhere (src, build, bpl-tools/Admin). |
| 14 | WP_PLUGIN_DIR / WP_PLUGIN_URL | **Fixed 2026-12-06** | `uninstall.php:49` `file_exists( WP_PLUGIN_DIR . '/services-section-pro/plugin.php' )`. Everything else uses `plugin_dir_url/path` (`plugin.php:18-19`). |
| 15 | Text domain ≠ slug | Already fixed (own code) | PHP: all 18 gettext calls use `'services-section'`. Own JS (src): 57 calls, all `services-section`. block.json `textdomain`: `services-section`. The bundled bpl-tools strings have **no** domain; that is tracked as #20. |
| 16 | Requires at least: readme vs header | **Fixed 2026-12-06** | readme `Requires at least: 6.5` (valid), but the `plugin.php` header has **no** `Requires at least`. Fixed together with #39. |
| 17 | Ajax dispatcher recursion | Not applicable | The only AJAX handler is `RestAPI::ssbSaveUninstallOption`; there is no dynamic dispatcher. |
| 18 | Unescaped output | **Fixed 2026-12-06** | Shortcode output is `render_block()` / `get_the_password_form()` (OK); `CustomColumn` is escaped. But `plugin.php:24` echoes `admin_url( … )` into an `href` without `esc_url()`. |
| 19 | Magnific Popup | Not applicable | Not used. |
| 20 | Missing/variable text domain in gettext | **Fixed 2026-12-06** (PHP); JS deferred (Q5) | PHP: `plugin.php:24` "Help & Demos" action link is a hard-coded, untranslatable string. JS: bundled bpl-tools calls without a domain: **182** in `build/admin-dashboard.js`, **218** in `build/blocks/services/index.js` (e.g. `__("Rate Plugin")`, `__("Palette")`). The JS part is a user decision (section 4). |
| 21 | Capability check on save/AJAX | Already fixed | `RestAPI.php:17-23`: nonce **and** `current_user_can('manage_options')`. There are no other write paths: no settings API, no import/reset, no promo dismiss since 2026-12-06. |
| 22 | Deactivates other plugins / YouTube iframe | Not applicable | The Pro guard (`plugin.php:12`) only skips loading the free code; nothing calls `deactivate_plugins`. The Welcome `video` is commented out (`src/bplugins-admin/utils/data.js:19`); the network log shows no YouTube request. |
| 23 | Cache key/expiry from request | Not applicable | No transients or cache. |
| 24 | Outdated third-party libraries | **Deferred** (Q4: keep FA 6.4.2) | Font Awesome Free **6.4.2** (2023) in `includes/assets/css/font-awesome.min.css` + `webfonts`, listed in readme Credits. Ace 1.45.2 disappears with the #2 fix. react-router 7.9.4 and immer are npm dependencies (current major). |
| 25 | Undocumented external services | Already fixed | Every external request seen at runtime is in readme `== External services ==`: api.bplugins.com (Pricing/Compare only), checkout.freemius.com (Buy click), fonts.googleapis.com (legacy typography only), bblockswp.com (Demo click, iframe only after the click), ps.w.org / api.wordpress.org (dashboard icon, Our Plugins). Gravatar and s.w.org emoji are core. The wording fix about Referer is #8. |
| 26 | Direct core file includes | Not applicable | No `require` of wp-admin/wp-includes files. |
| 27 | Public user registration | Not applicable | No forms. |
| 28 | register_setting sanitization | Not applicable | No `register_setting`; the one option is saved as a bool. |
| 29 | Unclosed ob_start | Not applicable | No `ob_start`. |
| 30 | Admin menu position | Not applicable | CPT registers without `menu_position` (runtime value `null`, so core default placement after Comments). |
| 31 | ABSPATH guard in every PHP file | Already fixed | Guard in all 9 code files incl. both `build/blocks/*/render.php` (`render.php:2`). Files without one: `index.php` (comment only) and the five wp-scripts `build/*.asset.php` (`<?php return array(...)`), which produce no output and run no code when opened directly. |
| 32 | HEREDOC | Not applicable | None. |
| 33 | Freemius SDK collision | Not applicable | SDK removed 2026-12-06 (`vendor/` gone). Only the Checkout JS remains (JS, bundled). |
| 34 | Editor-chosen option prefix | Not applicable | The option name is fixed (`ssbDeleteDataOnUninstall`). |
| 35 | Activation redirect / notices / admin assets everywhere | Already fixed | No redirect or `activated_plugin` hook. No CSS hides notices (checked `admin-dashboard.css`, `admin-post.css`). `Enqueue.php:40` loads assets only when `$typenow === 'services_section'`; the dashboard bundle only on `services_section_page_ssb_demo_page`. Network log: plugins.php and wp-admin/ load no SSB asset. The version is static (`time()` only on host `localhost`). |
| 36 | Shortcode shows draft/private/password posts | Already fixed | `ShortCode.php:66-90`: password form, then a status gate (`read_private_posts`, `edit_post`). |
| 37 | CSS injection from style attributes | **Fixed 2026-12-06** | The frontend and editor CSS is built in JS from block attributes. Many values are interpolated **raw**: `services/Components/Common/Style.js:44-45,65-66,75,78` (rowGap, columnGap, textAlign, itemHeight, itemBorder.radius, borderDivBg), `:69,72` (getShadowCSS output, which bpl-tools does not sanitize); `service/Components/Common/Style.js:101,110-111,114,117,123-124,128-129,133-142,145-150,153-154,157-171,174-182` (contentBox.bg, iconBgColor, cardData.*, iconWidth, colours, circle width/height/bg/opacity, background.color, hoverBG.color, link colours). `escapeHTML` only neutralises tags, so a value such as `red;}body{…` (any `edit_posts` user can save it) breaks out of the block selector. (bpl-tools `getBackgroundCSS/getBorderCSS/getSpaceCSS/getTypoCSS` already sanitise `{}<>`.) |
| 38 | Shortcode renders the first block of any post | **Fixed 2026-12-06** | `ShortCode.php:93-101` renders `$blocks[0]` of **any** post ID; no post-type or block-name check (docs/10 #11, kept on purpose in 1.5.0). The reviewer flagged exactly this pattern in other plugins. |
| 39 | Requires PHP missing in header | **Fixed 2026-12-06** | The `plugin.php` header has no `Requires PHP`; readme says `7.4`. The code needs PHP ≥ 7.0 (`??`, no typed properties, arrow functions or `str_contains`), so 7.4 is safe. |
| 40 | Clean activation with WP_DEBUG | Needs verification | No activation hook. `debug.log` has 36 SSB notices, all on 05-Dec 09:38 ("Block type names must not contain uppercase characters … build/blocks/service"): `register_block_type()` ran while the watcher had emptied `build/`. None since. A clean-install test is still owed (also in the earlier report's checklist). |
| 41 | SweetAlert2 tracking | Not applicable | Not bundled (the only `swal` match is the icon name "crosswalk"). |
| 42 | Unquoted uniqueId attribute | Not applicable | `render.php` quotes every attribute and uses `esc_attr()`; the ids come from `wp_unique_id()`. |
| 43 | Dashboard demo iframes not documented | Already fixed | readme "bBlocks demo site (bblockswp.com)". Verified: the iframe exists only after a card click. Referer wording → #8. |
| 44 | Readme links 404 | Already fixed / OK | All 22 readme URLs return 200, except `gnu.org` and `buymeacoffee.com`, which return 403 to curl (bot protection; they open in a browser). |
| 45 | xmlsoap schema string | Not applicable | Not present (only `w3.org` namespace and DTD strings). |
| 46 | Resubmission (new version + reply within 60 days) | **Deferred** (release step, not done) | After the fixes: bump to 1.5.1, package, upload, reply. |
| 47 | Analytics collector poisoning | Not applicable | No analytics. |
| 48 | CPT restricted to one block (`template_lock`) | **Fixed 2026-12-06** | `ShortCode.php:43` `'template_lock' => 'all'` on the `services_section` CPT. Core blocks cannot be added. This is the same pattern as the "Viewer/Radio post type" trialware finding. |
| 49 | Pro templates called "locked" | Not applicable | No template library. The readme only says "no feature is locked". |
| 50 | Unused Pro-lock code/CSS | **Fixed 2026-12-06** (CSS); JS labels blocked | `build/blocks/services/index.css` has 2 rules with 12 `.labelPro` selectors (bpl-tools `Components/style.scss`, `margin-left:auto`, never rendered in SSB). JS: `isPremium` props default `false` in bundled HelpPanel/Welcome/Demos and the "Free Plan/Pro Plan" badge. These are labels, not locks. (`lockIcon` hits were false positives from `bPlBlockIcon`.) |
| 51 | googleusercontent images vs readme | Not applicable | No such feature. |
| 52 | Readme "administrators" vs edit_posts | Already fixed | Help & Demos needs `manage_options` (`AdminMenu.php:17`), and the readme says "administrator". The pricing fetch happens only there. |
| 53 | Codestar free vs premium | Not applicable | No Codestar. |
| 54 | Readme near the 2,500-word cap | Not applicable | Whole readme 1,886 words (Description 583, External services 282, Changelog 507). |
| 55 | Fixes only in the free plugin | Not applicable here | Pro is a separate plugin (`services-section-pro`), outside this audit. See question Q6. |
| 56 | ps.w.org logo, Freemius pricing not in readme | Already fixed | Both are disclosed (WordPress.org and Freemius Checkout sections). The Freemius pricing data is not used; the pricing data comes from api.bplugins.com. |
| 57 | Open AJAX proxy / SSRF / sslverify | Not applicable | No nopriv AJAX, no `wp_remote_*`, no proxy. |

## 2. Fix plan for every "Applies" issue (priority order)

Shared notes:
- **Watcher:** any `src/` edit makes the running `npm start` watcher rewrite `build/` as a dev build (maps, no minify, Google `@import` back). Best: stop the watcher first. Otherwise, after all src edits, run `npm run build -- --output-path=C:/…/scratchpad/ssb-rel`, then copy **only** the files named in each fix into `build/`, delete any `*.map`, and make sure every other `build/` file is byte-identical to the current committed one.
- **Baseline check** (all fixes): log in (cookie as in docs/13), then `WP_SH=<wp.sh> node .claude/baseline/capture.cjs <scratch>/after <cookies.json>` and `node .claude/baseline/compare.cjs .claude/baseline <scratch>/after --pixels`. Delete the auto-drafts the capture prints, then destroy the session token.
- **Version:** the release that carries these fixes is 1.5.1 (header `Version`, `SSB_VERSION` fallback in `plugin.php:16`, readme `Stable tag`, readme changelog).

### P0: release blockers / closure reasons

**#7 Package would miss `plugin.php` (S, low risk, no rebuild)**
- Change: add a `"files"` field to `package.json` so `wp-scripts plugin-zip` ships the real plugin: `["plugin.php","uninstall.php","index.php","readme.txt","build","includes","languages","src","webpack","webpack.config.js","package-lock.json"]` (`package.json` is always included). Also document in docs/09 that the release zip is made with `npm run plugin-zip` **or** `wp dist-archive .` (which honours `.distignore`). Pick one and use it every time.
- Old users / UI: no runtime change.
- Verify: run `npm run plugin-zip` in a copy, `unzip -l services-section.zip` → `plugin.php`, `uninstall.php`, `build/blocks/*/render.php`, `includes/…`, `src/…` present; no `.map`, no `node_modules`, no `.claude`. Install the zip on a clean site and activate it (this also covers #40).
- Readme/changelog: none (CHANGELOG.md entry only).

**#3 Source code for compiled files (S, low risk, no rebuild)**
- Change: add a short readme section (before `== External services ==`):
  `== Source code and build ==` with these lines: the unminified source is in `src/` in this package. The shared UI library it imports is bPlugins **bpl-tools** (GPL-2.0-or-later), public at its GitHub repository (give the URL, plus a tag or commit that matches this release). Build: put `bpl-tools` next to this plugin folder, run `npm install` in both, then `npm run build`. The Freemius Checkout script in `build/admin-dashboard.js` is the MIT-licensed `@freemius/checkout` npm package.
- Prerequisite (user): the repos must be **public**, and the release must be **tagged** in both (the reviewer checks that the tag exists). Not verified here (see Q1).
- Also add `@freemius/checkout (MIT)` to `== Credits ==`.
- Words: about 90 more (readme stays under 2,000).

**#48 CPT template lock (S–M, medium risk, PHP only, no rebuild)**
- Change in `includes/ssbPlugin/inc/ShortCode.php`: remove `'template_lock' => 'all'` (keep `'template'`, so new posts still start with the Services block). Update the comment.
- So that blocks a user adds actually show: in `displayContent()`, when `$post->post_type === 'services_section'`, render **all** top-level blocks (`foreach parse_blocks(...)`; skip blocks with an empty `blockName` whose `innerHTML` is only whitespace; concatenate `render_block()`). For other post types, keep the #38 rule.
- Old users: every existing CPT post was created under the lock, so it holds exactly one root block. The new loop renders exactly that block → identical shortcode output. Prove it: before/after `do_shortcode('[services_section id=N]')` for every `services_section` post (wp-cli script, md5 compare), plus the baseline `shortcode` section. Editor: the CPT editor now shows the inserter and the mover/remove controls at root (intended UI change, only in the CPT editor; record it in docs/13 and docs/06).
- Readme changelog: "Saved Services Section posts can now contain other blocks too."

### P1: mandatory / required technical issues

**#37 CSS injection from style attributes (M, medium risk, rebuild: `blocks/services/index.{js,asset.php}`, `blocks/services/view.{js,asset.php}`, `blocks/service/view.{js,asset.php}`)**
- Change: new `src/utils/cssSafe.js` exporting `cssSafeAttributes(attributes)`: a deep copy in which every string value has control characters and `{ } < > ;` removed (`;` kept only for keys named `url`, which go through bpl-tools `safeCSSUrl` anyway). At the top of both `Components/Common/Style.js`: `const attributes = cssSafeAttributes(props.attributes)` (Style only builds CSS; title and desc are not used there). Also wrap the `getShadowCSS(...)` results in `services/Style.js:69,72` with bpl-tools `sanitizeCSSValue` (import from `bpl-tools/utils/common`; no bpl-tools change).
- Old users: legitimate values (colours, px/em/%, gradients, rgba, URLs) never contain these characters, so the generated CSS text stays the same. Before the change, run a read-only wp-cli scan of all posts with `services-section/*` blocks for attribute string values containing `{}<>;` outside `title`, `desc` and `link` (expect 0). Compare the runtime `<style>` text on pages 121 and 241 before/after (string equality), and run the full baseline compare (editor 9 layouts + 9 templates + frontend).
- Optional: a PHP mirror in both `render.php` so the JSON sent is already clean. Skip it unless the reviewer asks (it means another src→build copy).
- Readme changelog: "Security: style values are sanitised before they are written into the block's CSS."

**#38 Shortcode renders the first block of any post (S, low–medium risk, PHP only)** (decision Q3)
- Recommended change in `ShortCode::displayContent()`: if the post type is `services_section`, render as in #48. For any other post type, render `$blocks[0]` **only if** `$blocks[0]['blockName'] === 'services-section/services'`; otherwise return ''.
- Old users: every real use (a CPT post, or a post whose first block is a Services Section) behaves exactly as before. Only shortcodes pointing at unrelated content stop rendering (that content was never a services section). The stricter alternative (CPT only) could blank old shortcodes that point at pages.
- Verify: wp-cli `do_shortcode` for a CPT id, page 121 (first block `services-section/services` → must render exactly as today), page 241 (first block `atb/animated-text` → today it renders the ATB block, after the fix ''), and a non-existent id. Baseline `shortcode` section. Update docs/06 and docs/10 #11.

**#14 WP_PLUGIN_DIR in uninstall.php (S, low risk)**
- Change `uninstall.php:49` to `if ( ! array_key_exists( 'services-section-pro/plugin.php', get_plugins() ) )`. `get_plugins()` is already loaded during uninstall, because `uninstall_plugin()` lives in `wp-admin/includes/plugin.php`. Add a `function_exists('get_plugins')` fallback that requires that same file only if it is somehow missing; or simpler, `file_exists( dirname( __DIR__ ) . '/services-section-pro/plugin.php' )`.
- Old users: same decision ("Pro installed → keep data"). Verify with `php -l`, plus a dry run through `wp eval` that only evaluates the condition (do not run the uninstaller).

**#16 + #39 Plugin header requirements (S, no risk)**
- Add to the `plugin.php` header: `Requires at least: 6.5` and `Requires PHP: 7.4` (same as the readme; the code needs ≥ 7.0 and apiVersion 3 needs WP ≥ 6.3). Optionally align `License: GPLv3 or later` with the readme (now `GPLv3` in the header) and use `https://` for the readme License URI.
- Old users: WordPress.org already gates updates by the readme `Requires PHP: 7.4`, so nothing changes for installed sites.

**#8 Readme accuracy about what is sent (S, no risk, readme only)**
- In `== External services ==` replace "No personal data or site data is sent; like any web request, the request reveals the visitor's IP address and browser user agent." with: "No personal data is sent. Like any browser request, it reveals the administrator's IP address, browser user agent and, through the browser's Referer/Origin headers, your site's address." Add the same clause to the bblockswp.com and WordPress.org entries.
- Blocked part: making the pricing fetch click-to-load or consent-gated would need a change in bpl-tools `Admin/Pricing` and `FeatureCompare` (user decision).
- Optional plugin-side reduction (not recommended now): `<meta name="referrer" content="no-referrer">` printed only on the dashboard screen. It removes Referer but not the CORS `Origin` header, so the readme sentence is still needed.

**#2 Remote URL strings in the editor bundle (S, low risk, rebuild: `blocks/services/index.{js,asset.php}`)**
- Change (webpack, plugin-side, bpl-tools untouched): add a `new webpack.NormalModuleReplacementPlugin(/bpl-tools[\\/]Components[\\/]CustomCodeEditor[\\/]CustomCodeEditor(\.js)?$/, path.resolve(__dirname, 'webpack/stubs/CustomCodeEditor.js'))` in `webpack.config.js`, plus a stub that exports `() => null`. SSB never renders the code editor. `CustomCodeEditor.js` imports no SCSS, so the CSS output does not change.
- Expected: Ace, its snippets and htmlhint leave `index.js` (big size drop). `grep -c "cdnjs\|apple.com" build/blocks/services/index.js` → 0.
- Old users / UI: no rendered component changes. Run the baseline editor section compare and check that `index.css` is byte-identical.
- Alternative (more churn): import the components by file path instead of the barrel, plus explicitly `import 'bpl-tools/Components/style.scss'`.

### P2: smaller required items

**#18 + #20 (PHP part) Action link (S, no risk)**
- `plugin.php:24`: `'<a href="' . esc_url( admin_url( 'edit.php?post_type=services_section&page=ssb_demo_page' ) ) . '" style="color:#FF7A00;font-weight:bold;">' . esc_html__( 'Help & Demos', 'services-section' ) . '</a>'`. The rendered text stays "Help & Demos" (`&amp;` displays the same). Verify the plugins-row screenshot (baseline `admin-plugins-row`). Regenerate the POT (`npm run i18n-pot`) for the new string.

**#50 Pro-lock CSS in the editor bundle (S, no risk, rebuild: `blocks/services/index.css`)**
- Extend the existing `webpack/StripRemoteFontImportPlugin.js` pattern with a second tiny plugin (or option) that removes every CSS rule whose selectors **all** contain `.labelPro` from the emitted `.css` assets. That class is never rendered in SSB, so the UI is unchanged. Verify: `grep -c labelPro build/blocks/services/index.css` → 0, baseline editor compare.
- Blocked part: the `isPremium` props (default `false`) and the "Free Plan / Pro Plan" badge inside bundled bpl-tools Admin/HelpPanel code cannot be removed without changing bpl-tools. They lock nothing.

**#24 Font Awesome 6.4.2 (S–M, medium risk, no JS rebuild)** (decision Q4)
- Option A (recommended for now): keep 6.4.2. It is the version the icons were chosen and baselined with, and it is Free/OFL/MIT. Name the version in Credits (already done).
- Option B: replace `includes/assets/css/font-awesome.min.css` + `webfonts/*` with the latest 6.x Free release (same class names). Bump the version string in `Enqueue.php:21,41` and in readme Credits. Risk: glyph shapes and metrics may differ slightly → run the pixel compare on every layout's icon; Option B is acceptable only if it is identical or the user accepts the change.

**#20 (JS part) bpl-tools strings without a text domain (M, medium risk, rebuild: `index.js`, `admin-dashboard.js`)** (decision Q5)
- Plugin-side option: a small Babel plugin in `webpack/`, applied with an extra `babel-loader` rule (`enforce: 'pre'`, `@babel/plugin-syntax-jsx`) to files under `../bpl-tools/`, that appends `'services-section'` to `__/_x/_n/_nx` calls that have no domain.
- Risk for old users: today these strings use the `default` domain, so on non-English sites some of them ("Custom", "Palette", "Theme Colors"…) may already show **core's** translation. With the plugin's domain they show English until translate.wordpress.org has them. That is a visible UI change for non-English admins. Recommendation: do **not** do this unless a reviewer asks for it explicitly; the PHP part above covers what Plugin Check reports.

### P3: process

**#46 Resubmission**: after the P0–P2 fixes: bump to 1.5.1 (three places), readme changelog (short: security hardening of block CSS, CPT can hold other blocks, shortcode limited to Services Section content, header requirements, readme source/build and data disclosure), production build to scratch → copy the listed files, make the package (#7), clean-install + `WP_DEBUG` activation test (#40), Plugin Check if available, upload to SVN trunk + `tags/1.5.1`, reply to the review email listing the fixes.

## 3. Needs verification

**#40 Clean activation with WP_DEBUG:** install the #7 zip on a fresh Local or wp-env site (`WP_DEBUG`, `WP_DEBUG_LOG` on), activate, open the dashboard routes, the editor, a page with the block and the CPT list, then check that `debug.log` is empty. Optional hardening against the 05-Dec notice: in `Init::ssb_register_blocks()` register only `if ( file_exists( SSB_DIR_PATH . 'build/blocks/services/block.json' ) )`. A real release always has `build/`, so this is not required.

## 4. Blocked / decision items (bpl-tools must not change)
- #8: making the api.bplugins.com pricing fetch click-to-load or consent-based needs bpl-tools `Admin/Pricing` and `FeatureCompare`. The readme fix is plugin-side.
- #50: the `isPremium`/plan-badge code in bundled bpl-tools Admin components. Labels only; leave it.
- #20 (JS): a plugin-side Babel transform is possible, but it changes the translation source for non-English admins (Q5).
- #4: the legacy frontend Google font for saved typography stays disclosed (Q2).

## 5. Open questions for the user
1. **Q1 (#3):** Are `github.com/bPlugins/services-section-wp` and `github.com/bPlugins/bpl-tools` public, and will you tag both for the release? Which URL should the readme give? Not checked from here.
2. **Q2 (#4):** Keep the legacy Google-font `@import` for saved `fontFamily` values (current, disclosed, no visual change)? Or drop it, so old designs with a Google font fall back to the theme font?
3. **Q3 (#38):** Shortcode rule: "CPT, or a post whose first block is a Services Section" (recommended, no old-user change) or "CPT only" (strict)?
4. **Q4 (#24):** Keep Font Awesome 6.4.2 or update to the latest 6.x (needs pixel check of all icons)?
5. **Q5 (#20 JS):** Add the text domain to bundled bpl-tools strings via a build-time transform (translation source changes for non-English admins), or leave it?
6. **Q6 (#55):** Should the same audit be run for `services-section-pro`?
7. **Q7 (#7):** How is the SVN release really made (plugin-zip, `wp dist-archive`, manual copy)? The plan assumes one documented way.
8. **Q8 (#48):** Is it OK that the CPT editor shows the block inserter and the mover/remove controls once the lock is gone (frontend unchanged)?

## 6. Implementation status (2026-12-06)

Decisions used: Q1 readme gives only facts checked with curl (both GitHub repos answer 200 publicly; neither has tags, so none are claimed). Q2 keep the legacy Google-font import. Q3 recommended rule. Q4 keep FA 6.4.2. Q5 no text domain for bpl-tools strings. Q6 Pro out of scope. Q7 `package.json` `files`. Q8 lock removed, `template` kept. No version bump, no commit, no upload.

| # | Status | What was done |
|---|---|---|
| 2 | Fixed | `webpack.config.js` NormalModuleReplacementPlugin → `webpack/stubs/CustomCodeEditor.js`. `blocks/services/index.js` 1,125,686 → 219,549 bytes; 0 hits for cdnjs/apple.com/qtplugin/htmlhint/ace; asset deps unchanged. |
| 3 | Fixed | readme `== Source code and build ==` (src/ in package, both public repo URLs, build steps, `@freemius/checkout` MIT) + Credits line. |
| 7 | Fixed | `package.json` `files`. plugin-zip run in a scratch copy: 140 files incl. `plugin.php`, `uninstall.php`, both `render.php`, `includes/`, `src/`; no `.map`/`node_modules`/`.claude`. |
| 8 | Fixed (readme) | api.bplugins.com, bblockswp.com and WordPress.org entries now name the Referer/Origin site address. Click-to-load fetch stays blocked (bpl-tools). |
| 14 | Fixed | `uninstall.php`: `dirname( __DIR__ ) . '/services-section-pro/plugin.php'` (same folder as `WP_PLUGIN_DIR`, checked by wp eval dry run). |
| 16, 39 | Fixed | `plugin.php` header `Requires at least: 6.5`, `Requires PHP: 7.4`. License line left as is (not an issue). |
| 18, 20 (PHP) | Fixed | Help & Demos link: `esc_url()` + `esc_html__( 'Help & Demos', 'services-section' )`. POT not regenerated (release step: `npm run i18n-pot` also overwrites the en_US .po). |
| 20 (JS) | Deferred | Q5. |
| 24 | Deferred | Q4: keep Font Awesome 6.4.2. |
| 37 | Fixed | `src/utils/cssSafe.js` used by both Style.js. `getShadowCSS` NOT wrapped in `sanitizeCSSValue` (it trims, which would change CSS bytes; inputs are already clean). No PHP mirror (optional). |
| 38 | Fixed | `displayContent()`: CPT → all root blocks; other posts → first block only if `services-section/services`. |
| 48 | Fixed | `template_lock` removed, `template` kept. |
| 50 | Fixed (CSS) | `webpack/StripUnusedCssRulesPlugin.js`: index.css = previous file minus exactly the 2 `.labelPro` rules. JS `isPremium` labels stay (blocked). |
| 40 | Needs verification | Zip contents verified; a clean-site activation test with WP_DEBUG was not possible here. |
| 46 | Deferred | Release step: bump to 1.5.1 (header, `SSB_VERSION` fallback, Stable tag), readme changelog, `npm run i18n-pot`, zip, upload, reply. |

Verification: see CHANGELOG 2026-12-06 "WordPress.org review-sheet fixes".
