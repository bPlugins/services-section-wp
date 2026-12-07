# Services Section Block: WordPress.org Plugin Review Audit

| | |
|---|---|
| Audit date | 2026-12-05 |
| Plugin | `services-section` (header Version **1.4.8**, Stable tag 1.4.8) |
| Type | **Audit only.** No plugin file was modified, created or deleted, except this report. |
| Method | Source read (PHP, JS, SCSS, block.json, readme.txt), compiled `build/` grep, git HEAD comparison, live HTTP direct-access requests to the Local site (`http://close-plugins.local`), editor console capture (Playwright run from earlier the same day) |

## 0. Read this first: which code was audited

The plugin folder currently contains **two different states** of the code:

1. **Working copy (audited here).** It contains the uncommitted "Pro code removal" changes made earlier on 2026-12-05.
   `git status` shows **449 changed or deleted paths**. For example, `includes/utility/functions.php`, `includes/LicenseActivation.php`,
   `vendor/freemius/` and the 8 Pro block folders are deleted, and `Init.php`, `plugin.php` and others are modified.
2. **Committed git HEAD (`7256aed first commit`) and the file `services-section-block.zip` in the plugin root.** These still contain the
   code that the closure email describes (`ssbIsPremium()`, licence-based block registration, the plugin-editor restriction, the full Freemius SDK and the Pro blocks).

All statuses below describe the **working copy**. Where an issue is absent from the working copy but still present in HEAD or the zip, the report says so.
**Nothing in this report claims an issue is "fixed".** The working-copy changes are uncommitted, unreleased, and still carry the same version number (1.4.8) as the reviewed release.

---

## 1. Summary

| # | Issue | Status | Severity | Type |
|---|---|---|---|---|
| 1 | Trialware and Pro feature restrictions | **PARTIALLY FOUND** | High | Guideline 5 |
| 2 | `SSB\Init::ssb_register_blocks()` licence-based registration | **NOT FOUND** (working copy); present in HEAD and the zip | — | Guideline 5 |
| 3 | `includes/utility/functions.php` file-editing restriction | **NOT FOUND** (working copy); present in HEAD and the zip | — | Guideline 5 |
| 4 | Pro locks, licence checks, upgrade restrictions, disabled functionality | **PARTIALLY FOUND** | High | Guideline 5 |
| 5 | External images from Imgur | **FOUND** | High | Guideline (offloading assets) |
| 6 | Remote CSS, JS, images and other file dependencies | **FOUND** | High | Guideline 8 / offloading |
| 7 | External API calls to `api.bplugins.com` | **FOUND** | High | Guideline 7 + disclosure |
| 8 | Undocumented third-party services / missing readme disclosure | **FOUND** | High | Guideline (readme "External services") |
| 9 | Direct file access in `build/blocks/service(s)/render.php` | **FOUND** | High | Review requirement (security) |
| 10 | Missing `ABSPATH` protection in other PHP files | **FOUND** | Medium–High | Review requirement (security) |
| 11 | Outdated `apiVersion: 2` in both block.json files | **FOUND** | Medium | Technical (WP 6.9+ deprecation) |
| 12 | WordPress 7.x compatibility and iframe editor integration | **PARTIALLY FOUND** | Medium | Technical |
| 13 | WordPress security and coding standards | **PARTIALLY FOUND** | Low–Medium | Mixed |
| 14 | Additional Trialware, Serviceware, remote dependency or direct-access issues | **FOUND** (A1–A14 below) | Mixed | Mixed |

**Totals**

| Metric | Count |
|---|---|
| Issues checked | 14 |
| Found | 8 (#5, #6, #7, #8, #9, #10, #11, #14) |
| Partially found | 4 (#1, #4, #12, #13) |
| Not found | 2 (#2, #3; both still exist in git HEAD and in `services-section-block.zip`) |
| Additional issues discovered | 14 (A1–A14) |

**Critical issues requiring immediate attention** (likely to block re-approval):
1. **#9 / #10:** directly requesting PHP files executes them and leaks the server path (verified live).
2. **#5:** Imgur image hard-coded as a default attribute and in 9 templates (loaded on the frontend).
3. **#7 / #8:** `api.bplugins.com` calls (dashboard on page load, and the Freemius-lite opt-in in PHP) with **no readme disclosure**.
4. **#6:** Google Fonts `@import` in the admin dashboard CSS (loads automatically).
5. **A1:** `services-section-block.zip` in the plugin root still contains the full trialware code that was rejected.
6. **A2:** All changes are uncommitted and the version is still 1.4.8. A resubmission needs a new version.
7. **#1 / #4:** Layouts 2–8 ship in the free code but are excluded from the layout select, while readme and dashboard call them "Pro". A reviewer can read this as locked bundled functionality.
8. **#11:** `apiVersion: 2` (the reviewers explicitly named it).

---

## 2. Detailed findings

### Issue 1: Trialware and Pro feature restrictions. **PARTIALLY FOUND**
**No licence check exists in the working copy.** A grep for `ssbIsPremium|isPremium|usePremium|BControlPro|SelectControlPro|AboutProModal` in `src/`, `includes/` and `plugin.php` returns no matches. However, bundled functionality is still restricted:

**1a. Layouts 2–8 are bundled but cannot be chosen from the layout select.**
- File: `src/blocks/services/Components/Backend/Settings/Settings.js` (compiled into `build/blocks/services/index.js`, verified: `selectableLayouts = ["default", "layout1"]`)
```js
// Layouts that can be chosen from the "Choose a Layout" select.
const selectableLayouts = ["default", "layout1"];
...
const layoutOptions = layouts.filter(({ value }) => selectableLayouts.includes(value) || value === layout);
```
- The full markup, CSS and runtime styles for layouts 2–8 ship in the free plugin: `src/blocks/service/Components/Common/Layouts/Layout2..8`, `src/custom_css/_layout2..8.scss`, and both `Style.js` files.
- Mitigation that exists: the toolbar template picker (`BplBlockPreview` with `src/utils/themes.js`) applies all 9 layouts, including 2–8, without restriction. So the code is reachable for free users.
- **Why it is an issue:** Guideline 5 forbids shipping functionality that is restricted or locked behind payment. The code is present and partly reachable, but the readme says "**Unlock** exclusive layouts (Layout 2 to Layout 8)" (readme.txt, "Pro Version" section), and the dashboard Feature Comparison lists "Layouts 2–8 with Pro Styles" (`src/bplugins-admin/utils/data.js:484`). A reviewer comparing the readme with the code will see bundled layouts presented as paid and hidden from the main selector.
- **Recommended fix:** choose one.
  - (a) Make all 9 layouts selectable in the free plugin and remove the "Pro" claims about layouts 2–8 from the readme, dashboard and banner.
  - (b) Move layouts 2–8 out of the free plugin into the Pro plugin.
  - In either case, keep rendering support for existing content, which only requires the frontend markup and CSS.

**1b. Rendering code for removed "Pro" attributes ships without a UI.** Style.js still outputs column/row gap, padding, border, shadows, typography, `isOpenInNewTab`, `animationDirection`, `contentBox.padding`/`border`, `cardData.radius`, and `circleBefore.opacity`/`border`, but there is no control to set them. This is intentional for backward compatibility. It is not a lock, but it is "functionality present, not usable". **Type:** technical / risk. **Fix:** document it in a code comment as backward-compatibility rendering, and/or provide free controls.

**1c. Freemius configuration still declares a trial.**
- File: `plugin.php`, `ss_fs()` config:
```php
'is_premium'          => false,
'has_premium_version' => true,
'has_paid_plans'      => true,
'trial'               => array( 'days' => 7, 'is_require_payment' => true ),
```
- **Why:** this is declarative upsell configuration. No code path in the plugin reads `trial`. It is low risk, but it signals "trial" to reviewers. **Fix:** remove the `trial` block from the free plugin's config. **Type:** technical recommendation.

### Issue 2: `SSB\Init::ssb_register_blocks()` licence-based registration. **NOT FOUND** in the working copy
- File: `includes/ssbPlugin/inc/Init.php`, `ssb_register_blocks()` (working copy):
```php
function ssb_register_blocks() {
    register_block_type( SSB_DIR_PATH . 'build/blocks/services' );
    register_block_type( SSB_DIR_PATH . 'build/blocks/service' );
    wp_deregister_script( 'services-section-service-editor-script' );
}
```
No licence condition and no option-based disabling.
- **Still present in git HEAD:** `git show HEAD:includes/ssbPlugin/inc/Init.php` contains `const FREE_BLOCKS = [ 'services', 'service', 'parent' ];`, `$disabled_blocks = get_option( 'ssbBlocks', [] );` and `$is_premium = ssbIsPremium();`. The same applies to `services-section-block.zip`.
- **Recommended action:** commit the working copy and release it under a new version (see A2). Delete the stale zip (A1).

### Issue 3: `includes/utility/functions.php` file-editing restriction. **NOT FOUND** in the working copy
- The file does not exist in the working copy (`git status`: ` D includes/utility/functions.php`). Nothing in `includes/` or `plugin.php` references `load-plugin-editor.php` or `ssb_restrict_free_user_access`.
- **Still present in git HEAD and the zip:**
```php
add_action( 'load-plugin-editor.php', function() {
    if ( ! ssbIsPremium() && isset( $_GET['file'] ) ) { ...
        wp_die( __( 'Access to this file is restricted in the free version.', 'services-section' ), ... 403 );
```
- **Why it was an issue:** it restricts GPL code editing based on licence (Guideline 5 and the GPL spirit).
- **Action:** same as Issue 2.

### Issue 4: Pro locks, licence checks, upgrade restrictions, disabled functionality. **PARTIALLY FOUND**
- **Not found:** licence checks (`can_use_premium_code` appears only in `includes/admin/Deal.php:72`, where it hides the sale page, not a feature), and lock components (BControlPro, SelectControlPro, AboutProModal, ProModal, PremiumPanel). No `isPro`, `isPremium` or `- Pro` labels remain in `src/` (`src/utils/options.js` labels are plain `Layout 2` … `Layout 8`, and the build matches with 0 matches for `Layout 2 - Pro`).
- **Found:**
  1. Layout select restriction (see 1a).
  2. Upsell cards in place of removed controls: `<AdvertiseCard planLink={pricingLink} />` in
     - `src/blocks/services/Components/Backend/Settings/Settings.js` lines 114, 150, 158
     - `src/blocks/service/Components/Backend/Settings/Settings.js` lines 238, 321, 362

     The card text (from `../bpl-tools/ProControls/AdvertiseCard/index.js`) is "Go for Pro Plan / Remove barriers and unlock premium features."
     Upsells are **allowed** by the guidelines as long as they are not deceptive or nagging. Six cards across the inspector are borderline heavy, and the wording "remove barriers" implies locked features.
  3. The readme "Pro Version" section lists features that are **already free or present in the free code**: "Flexible Linking Options … choose where they apply – button, title, or entire box" (Link In is a free control in the current code) and "Advanced Layout Variations (Layout 2 to 8)" (bundled, see 1a).
- **Recommended fix:**
  - Reduce to one AdvertiseCard per block (for example, in the first panel).
  - Change the wording to neutral ("More layouts and controls are available in Pro").
  - Rewrite the readme Pro list so it names only features that are **not** in the free code.
- **Type:** Guideline 5 risk (items 1 and 3); technical/UX recommendation (item 2).

### Issue 5: External image loading from Imgur. **FOUND**
| File | Location | Snippet |
|---|---|---|
| `src/blocks/service/block.json:26` (→ `build/blocks/service/block.json`) | `hoverBG` attribute **default** | `"url": "https://i.imgur.com/i6qCSdM.png"` |
| `src/blocks/service/Components/Backend/Settings/Settings.js:118` | Hover Background control default | `image: { url: "https://i.imgur.com/i6qCSdM.png" }` |
| `src/utils/data.js:29` | `handleLayoutAttributes()` default-layout preset | `image: { url: 'https://i.imgur.com/i6qCSdM.png' }` |
| `src/utils/themes.js` | 27 occurrences in all 9 template strings | `"hoverBG":{"type":"image","image":{"url":"https://i.imgur.com/i6qCSdM.png"} …` |
| Build | `build/blocks/services/index.js` (30), `build/blocks/services/view.js` (1), `build/blocks/service/view.js` (1) | compiled copies |

- **Why it is an issue:** every new Service item gets a third-party image URL by default, and it is requested from Imgur on the visitor's frontend (on hover). The earlier Playwright frontend run logged external `net::ERR_TIMED_OUT` loads on these pages. WordPress.org does not allow offloading plugin assets to third-party hosts. It is also a privacy leak (visitor IP sent to Imgur).
- **Recommended fix:**
  - Ship the image inside the plugin (for example `assets/images/hover-bg.png`) and reference it with a plugin URL. For block.json defaults, which cannot contain a dynamic URL, use an empty default and resolve the URL at render time, or keep the default empty and let the templates use a localized URL (`wp_localize_script`/`wp_add_inline_script` with `plugins_url()`).
  - **Backward compatibility:** existing posts have the Imgur URL saved in their content. Optionally map that exact URL to the local file in Style.js or render.php.
- **Type:** WordPress.org guideline violation.

### Issue 6: Remote CSS, JS, images and other file dependencies. **FOUND**
| # | File / code | Loads | When | Status |
|---|---|---|---|---|
| 6a | `build/admin-dashboard.css`: `@import url(https://fonts.googleapis.com/css2?family=Lato:wght@700;900&family=Roboto:wght@100..900&display=swap);` (comes from `../bpl-tools` Admin styles) | Google Fonts CSS and fonts | **Automatically** on Help & Demos and Black Friday admin pages | **FOUND** (violation) |
| 6b | `build/blocks/services/view.js` and `index.js` (bpl-tools `getTypoCSS`): `https://fonts.googleapis.com/css2?family=${fontFamily…}&display=swap`, used by `src/blocks/services/Components/Common/Style.js:51-52` (`googleFontLink`) | Google Fonts on the **frontend** | Only when a saved `titleTypo`/`descTypo` has a `fontFamily` (there is no UI now; legacy values) | **PARTIALLY FOUND** |
| 6c | `includes/class-services-section-promo-banner.php:407`: `https://ps.w.org/services-section/assets/icon.svg`; `build/admin-dashboard.js`: `https://ps.w.org/${slug}/assets/icon-128x128.png`, `banner-772x250.png` | Images from WordPress.org's CDN | Admin pages | Low risk (w.org-hosted), but bundling is safer |
| 6d | `build/admin-dashboard.js` Demos page: iframes `https://bblockswp.com/demo/...` | Vendor site in an iframe | On user click | Disclose (#8) |
| 6e | `build/admin-dashboard.js`: YouTube embed helper `https://www.youtube.com/embed/${id}` | YouTube | Only if a video is configured (currently commented out) | Informational |
| 6f | `build/admin-dashboard.js`: bundled Freemius checkout (`"https://checkout.freemius.com"`) | Checkout window | On "Buy" click | Disclose (#8) |
| 6g | `build/blocks/services/index.js`: `https://cdnjs.cloudflare.com/ajax/libs/html5shiv/...` | none (text inside the bundled Ace-editor snippet library from bpl-tools) | Never executed | Not an issue (string data) |

- Font Awesome is bundled locally (`includes/assets/css/font-awesome.min.css` and `webfonts/`). That is correct.
- **Recommended fix:**
  - 6a: bundle the Lato and Roboto font files locally, or use system fonts, in the bpl-tools Admin styles used by this plugin.
  - 6b: either bundle fonts, or drop Google-font output from Style.js (no UI sets it), or disclose Google Fonts.
  - 6c: optionally bundle the icon.
  - 6d–6f: disclose in the readme (#8).
- **Type:** WordPress.org guideline violation (6a, 6b); disclosure requirement (6d, 6f).

### Issue 7: External API calls to `api.bplugins.com`. **FOUND**
**7a. Dashboard JS calls it automatically on page load** (bundled from `../bpl-tools` into `build/admin-dashboard.js`, 3 occurrences):
```js
// bpl-tools/Admin/Pricing/index.js:63  (route #/pricing)
fetch(`https://api.bplugins.com/wp-json/bpl/v1/products/${pluginId}`)
// bpl-tools/Admin/FeatureCompare/index.js:34  (route #/feature-comparison)
fetch(`https://api.bplugins.com/wp-json/bpl/v1/products/${product_id}`)
// bpl-tools/Admin/DealPage/index.js:119  (Black Friday page)
fetch(`https://api.bplugins.com/wp-json/bpl/v1/products/${product_id}`)
```
In addition, `bpl-tools/Admin/OurPlugins/index.js:188` calls `https://api.wordpress.org/plugins/info/1.2/...` (WordPress.org API, generally acceptable).

**7b. Freemius-lite SDK (PHP, server-side):**
- `vendor/freemius-lite/inc/Base/Freemius_Lite.php:7`: `private const API_ENDPOINT = 'https://api.bplugins.com/wp-json/freemius/v1/middleware/';`
- `Api()` calls `wp_remote_request($this->api_endpoint, …)`.
- `plugin_activated()` sends `site_url()`, `get_bloginfo('name')`, WordPress and PHP versions, plugin version and an anonymous uid.
- `FSActivate.php:123-146` calls this on activation, deactivation and uninstall, **only if** `plugin_data->is_site_tracking_allowed` (the user opted in).
- `FSActivate.php:6`: `$url = 'https://api.bplugins.com/wp-json/data/v1/accept-data'`; `:7`: `https://wp.freemius.com/action/service/user/install/`.
- `extend_config()` (`FSActivate.php:216-234`) passes `user_email`, first and last name, `site_url`, `admin_url` and versions to the opt-in form.

- **Why it is an issue:**
  - 7a runs without any user action or consent whenever an admin opens those dashboard tabs, and sends the request (IP, referrer) to the vendor.
  - 7b is opt-in gated, which is acceptable under Guideline 7, but it **must be disclosed** in the readme.
- **Recommended fix:**
  - 7a: hard-code the pricing data in the plugin, or fetch only after an explicit user action. Either way, disclose it.
  - 7b: keep the opt-in, and disclose bplugins.com and Freemius (what is sent, when, links to terms and privacy).
- **Type:** WordPress.org guideline violation (7a without disclosure); disclosure requirement (7b).

### Issue 8: Undocumented third-party services / missing readme disclosure. **FOUND**
- File: `readme.txt`. Sections present: Description, Installation, Frequently Asked Questions, Screenshots, Changelog.
- A grep for `External|third|Third|imgur|api.bplugins|Google Fonts|googleapis|Privacy|Freemius` in readme.txt matches only the changelog line "Updated: Freemius SDK to latest version."
- **Services used but not disclosed:** Imgur (#5), Google Fonts (#6a, 6b), api.bplugins.com (#7a, 7b), Freemius / wp.freemius.com / checkout.freemius.com (#7b, 6f), bblockswp.com demo iframes (6d), WordPress.org CDN and plugins API (6c, 7a).
- **Recommended fix:** add an `== External services ==` section that, for each service, states what it is used for, what data is sent, when it is sent, and links to its Terms and Privacy Policy. Remove the services you can bundle instead (Imgur, Google Fonts).
- **Type:** WordPress.org guideline violation.

### Issue 9: Direct PHP file access in `build/blocks/service(s)/render.php`. **FOUND**
- `build/blocks/services/render.php` (identical to `src/blocks/services/render.php`):
```php
<?php
$prefix = 'ssbServices';
$id = wp_unique_id( "$prefix-" );
extract( $attributes );
```
- `build/blocks/service/render.php` (identical to `src/blocks/service/render.php`):
```php
<?php
$id = wp_unique_id('ssbService-');
```
- Neither file has `defined( 'ABSPATH' ) || exit;`.
- **Live verification** (HTTP GET, read-only):
```
GET /wp-content/plugins/services-section/build/blocks/services/render.php → HTTP 200
Fatal error: Uncaught Error: Call to undefined function wp_unique_id() in D:\Local\...\build\blocks\services\render.php:3
GET /wp-content/plugins/services-section/build/blocks/service/render.php → same fatal error (line 2)
GET /wp-content/plugins/services-section/src/blocks/services/render.php → same fatal error
```
- **Why it is an issue:** the code executes outside WordPress. With `display_errors` on, it leaks the full server path. Reviewers require every executable PHP file to stop on direct access.
- **Recommended fix:** add `if ( ! defined( 'ABSPATH' ) ) { exit; }` as the first statement in both `src/blocks/*/render.php` files. `--webpack-copy-php` copies them into `build/`, so rebuild afterwards.
- **Type:** WordPress.org review requirement (security).

### Issue 10: Missing `ABSPATH` protection in other executable PHP files. **FOUND**
| File | Has ABSPATH guard? | Direct-request result |
|---|---|---|
| `plugin.php` | Yes (line 15) | — |
| `includes/ssbPlugin/plugin.php` | Yes (line 3) | — |
| `includes/admin/Deal.php` | Yes (line 4) | — |
| `includes/class-services-section-promo-banner.php` | Yes (line 3) | — |
| `includes/ssbPlugin/inc/Init.php` | **No** | HTTP 200, empty (class definition only) |
| `includes/ssbPlugin/inc/AdminMenu.php` | **No** | class only |
| `includes/ssbPlugin/inc/Enqueue.php` | **No** | class only |
| `includes/ssbPlugin/inc/ShortCode.php` | **No** | class only |
| `includes/ssbPlugin/inc/CustomColumn.php` | **No** | class only |
| `includes/ssbPlugin/inc/RestAPI.php` | **No** | class only |
| `src/blocks/services/render.php`, `src/blocks/service/render.php` | **No** | fatal error + path disclosure (see #9) |
| `vendor/freemius-lite/start.php` | **No** | executes `require_once` |
| `vendor/freemius-lite/inc/Base/FSActivate.php` | **No** | **Fatal error: Class "FS_Lite" not found … FSActivate.php:3** (verified) |
| `vendor/freemius-lite/inc/Base/FS_Lite.php`, `Freemius_Lite.php` | **No** | class only |
| `vendor/freemius-lite/config.php`, `require.php` | Yes | — |
| `index.php`, `vendor/freemius-lite/index.php` | No ("Silence is golden" only) | harmless |
| `build/*.asset.php` (5 files) | No | `return array(...)` only (generated by wp-scripts; harmless, usually accepted) |

- **Why:** reviewers ask for the guard in **every** PHP file that is not purely a silent index. The class-only files do nothing when requested directly, but they are still flagged. FSActivate.php demonstrably leaks the path.
- **Recommended fix:** add `if ( ! defined( 'ABSPATH' ) ) { exit; }` to the six `inc/*.php` files, both render.php files and the four freemius-lite files. Remember that this is vendor code: coordinate with the SDK source so the guard is not lost on the next SDK update.
- **Type:** WordPress.org review requirement.

### Issue 11: Outdated `apiVersion: 2`. **FOUND**
- `src/blocks/services/block.json:2` and `src/blocks/service/block.json:2` both contain `"apiVersion": 2`, and so do the compiled `build/blocks/services/block.json:2` and `build/blocks/service/block.json:2`.
- **Evidence (editor console, WP 7.1.5):**
```
Block with API version 2 or lower is deprecated since version 6.9 ... The block "services-section/services" is registered with API version 2.
(same message for "services-section/service")
```
- **Why:** API v3 is required for full iframe-editor compatibility. With v2 blocks present, the editor falls back to non-iframe mode.
- **Recommended fix:** set `"apiVersion": 3` in both block.json files and test in the iframed editor. Things to check:
  - Styles must reach the iframe: block.json `style`/`editorStyle` already does this. The `fontAwesome` handle is in the `style` array, which is fine.
  - Code that uses `document` or `window` must use the block's `ownerDocument`. Example: `service/view.js` parent lookup is frontend only, which is fine. Check the editor `Style.js` mounts and `ClipBoard` (it already uses `ownerDocument`).
- Bumping the apiVersion does **not** change saved markup (`save` output is unchanged), so existing content stays valid.
- **Type:** technical (explicitly requested by reviewers).

### Issue 12: WordPress 7.x compatibility and iframe editor integration. **PARTIALLY FOUND**
The blocks work on WP 7.1.5: the earlier Playwright run showed all blocks valid, no page errors, and frontend output OK. The following problems were observed:
| # | Evidence | Source | Fix |
|---|---|---|---|
| 12a | Console warning: `services-view-css-css was added to the iframe incorrectly. Please use block.json or enqueue_block_assets to add styles to the iframe.` | `includes/ssbPlugin/inc/Enqueue.php`, `ssb_admin_enqueue_script()`: `wp_enqueue_style( 'services-view-css', SSB_DIR_URL . 'build/blocks/services/view.css', … )` on every `services_section` admin screen | Remove this enqueue. block.json `style` already loads view.css in the editor iframe. If it is needed on list screens only, limit it to those screens. |
| 12b | Console warning: `Using custom components as toolbar controls is deprecated since version 5.6. Please use ToolbarItem, ToolbarButton or ToolbarDropdownMenu` | `src/blocks/services/Components/Backend/Settings/Settings.js`: `<BlockControls>` contains `<BplBlockPreview …/>` directly | Wrap it in `<ToolbarGroup><ToolbarItem>{(props) => <BplBlockPreview {...props} …/>}</ToolbarItem></ToolbarGroup>`. |
| 12c | apiVersion 2 deprecation | see #11 | see #11 |
| 12d | Experimental API: `__experimentalUnitControl as UnitControl` | `src/blocks/services/.../Settings.js:14`, `src/blocks/service/.../Settings.js:8` | Experimental APIs can change without notice. Use the bpl-tools unit control or check for `UnitControl` stability in the WP version you target. |
| 12e | Console warning `global-styles-css-custom-properties-inline-css was added to the iframe incorrectly` | Core/theme (Twenty Twenty-Five), **not this plugin** | none |

- **Type:** technical recommendations (not guideline violations).

### Issue 13: WordPress security and coding standards. **PARTIALLY FOUND**
**Good practices verified:**
- The single AJAX handler `ssbSaveUninstallOption` (`includes/ssbPlugin/inc/RestAPI.php`) checks the nonce (`ssb_save_uninstall_option`) and `manage_options`, and sanitizes with `sanitize_text_field( wp_unslash() )`.
- `$_GET['page']` in the banner is read with `sanitize_key( wp_unslash() )`.
- Output is escaped: `esc_attr( wp_json_encode() )` in render.php, AdminMenu and Deal; `esc_url`/`esc_html_e` in the banner; `wp_kses_post( $content )`.
- `service/render.php` sanitizes `link` with `esc_url( …, wp_allowed_protocols() )`.
- Frontend `href` values go through `src/utils/sanitizeURL.js` (allow-list of http, https, mailto, tel, `#` and relative URLs).
- Title and description go through bpl-tools `escapeHTML` (tag allow-list) before `dangerouslySetInnerHTML`.
- No nopriv AJAX endpoints; no `eval` or `new Function` in plugin source.

**Found:**
| # | File / location | Snippet | Why | Fix | Type |
|---|---|---|---|---|---|
| 13a | `src|build/blocks/services/render.php:5` | `extract( $attributes );` | Discouraged by WPCS (unclear variable origin) | Use `$layout = $attributes['layout'] ?? 'default';` etc. | Coding standard |
| 13b | `includes/ssbPlugin/inc/ShortCode.php`, `ssb_shortcode()` / `displayContent()` | `$post = get_post( $post_id ); … render_block( $blocks[0] );` with no post-type check | `[services_section id=N]` renders the first block of **any** published post | Add `if ( 'services_section' !== $post->post_type ) return '';` | Security hardening |
| 13c | `includes/ssbPlugin/inc/CustomColumn.php` | `$defaults['shortcode'] = 'ShortCode';`, `<span class="tooltip">Copy To Clipboard</span>`, inline `onclick=` | Untranslated strings; inline JS handler | Wrap in `__()`/`esc_html__()`. Attach the handler in `admin-post.js` | Coding standard / i18n |
| 13d | `includes/ssbPlugin/inc/AdminMenu.php` | `'Help & Demos'` page/menu titles | Not translatable | `__( 'Help & Demos', 'services-section' )` | i18n |
| 13e | `src/bplugins-admin/post.js:9,11` | `wp.i18n.__('Copied Successfully!', 'advanced-post-block')` | Wrong text domain (copy-paste) | `'services-section'` | i18n (Plugin Check flags it) |
| 13f | `plugin.php:20` | `isset( $_SERVER['HTTP_HOST'] ) && 'localhost' === $_SERVER['HTTP_HOST'] ? time() : '1.4.8'` | Unsanitized superglobal (only compared, low risk). Plugin Check flags `$_SERVER` without sanitization | `sanitize_text_field( wp_unslash( $_SERVER['HTTP_HOST'] ) )`, or use `wp_get_environment_type()` | Coding standard |
| 13g | `includes/class-services-section-promo-banner.php:115-391` | `<style id="ssb-promo-banner-css">` printed in `admin_head`, `<script id="ssb-promo-banner-js">` printed in `admin_footer` | Reviewers ask for `wp_add_inline_style`/`wp_add_inline_script` (or files) instead of printed tags | Register a handle and use `wp_add_inline_*` | Review practice |
| 13h | `vendor/freemius-lite/inc/Base/FSActivate.php:127` | `register_uninstall_hook($this->__FILE__, ['FSActivate', '_uninstall_plugin']);` inside the deactivation hook | WP requires a static method or function. `_uninstall_plugin` is an instance method (uses `$this`), so it fatals on uninstall when opted in | Use a static callback (vendor fix) | Technical bug |
| 13i | Handle names `fontAwesome`, `admin-post-js`, `admin-post-css`, `services-view-css`, `bpl-admin-dashboard-js` (`Enqueue.php`) | Generic, unprefixed handles | Collision risk with other plugins (for example, another plugin registering `fontAwesome` with a different version) | Prefix them, e.g. `ssb-font-awesome`. Keep the block.json `style` reference in sync | Coding standard |

### Issue 14: Additional Trialware, Serviceware, remote dependency and direct-access issues. **FOUND**
See section 3.

---

## 3. Additional issues discovered (A1–A14)

| # | Title | Evidence | Why | Recommended fix | Type |
|---|---|---|---|---|---|
| **A1** | Stale release zip with the rejected code inside the plugin folder | `services-section-block.zip` (3.3 MB, plugin root). `unzip -l` lists `includes/utility/`, `vendor/freemius/`, `build/blocks/{centered-circle,elegant-cards,feature-spotlight,glow-cards,layered-cards,minimal-features,ribbon-cards,vertical-timeline,parent}` | If the folder is packaged as is, the submission still contains the trialware, licence and file-restriction code | Delete it from the folder and the repo; add `*.zip` to `.gitignore`/`.distignore` | **Critical** (guideline exposure) |
| **A2** | Changes uncommitted; version not bumped | `git status --short`: 449 entries; `plugin.php` header `Version: 1.4.8`, `SSB_VERSION` fallback `'1.4.8'`, readme `Stable tag: 1.4.8` (same as the reviewed release) | A resubmission must be identifiable as a new version, with a changelog entry | Commit, bump to e.g. 1.5.0 in all three places, add a readme changelog entry | Process (critical for resubmission) |
| **A3** | Readme describes features inaccurately | `readme.txt` "Free Features": "Customizable Elements: Apply custom typography to the title and description" (no typography control exists in the free code now). Quick Start: "add the Services Section block from the **Widgets** block category" (the block is in the "Services Section" category). "Pro Version" lists Link In and Layouts 2–8 (present in free, see #4) | Misleading listings conflict with Guideline 9 (honesty) and with the review | Rewrite the feature lists to match the code | Guideline risk |
| **A4** | "Delete data on uninstall" setting does nothing | `RestAPI.php` saves `ssbDeleteDataOnUninstall`. There is no `uninstall.php` and no `register_uninstall_hook` in plugin code (grep) | The UI promises behaviour that does not exist | Add `uninstall.php` honouring the option (delete `ssbDeleteDataOnUninstall`, the orphaned `ssbBlocks` and `ssbUtils` options, and optionally the CPT posts), or remove the setting | Technical / honesty |
| **A5** | `build/` is not minified and ships source maps | `build/blocks/services/index.js` starts with `/******/ (() => { // webpackBootstrap`, 72,537 lines, 2.8 MB. `.map` files: `index.js.map` 3.4 MB, `view.js.map`, `admin-dashboard.js.map` and others. `sourceMappingURL` present in `view.js` and `admin-dashboard.js`. `webpack.config.js` overrides `optimization: {}` | Larger downloads; maps are unnecessary in a release. Root cause not fully determined: `wp-scripts build` sets `NODE_ENV=production`, but the output is development-style. The `optimization: {}` override is the first suspect. **Note:** the CHANGELOG and docs/10 entry from earlier today describe this build as "production"; that statement is not supported by this evidence | Remove the `optimization: {}` override (or set `minimize: true`), rebuild, and exclude `*.map` from the release | Technical |
| **A6** | Dashboard script dependencies hard-coded and incomplete | `Enqueue.php`: `wp_enqueue_script( 'bpl-admin-dashboard-js', …, [ 'react', 'react-dom', 'wp-util' ], … )`, while `build/admin-dashboard.asset.php` declares `react, react-dom, wp-api-fetch, wp-data, wp-element, wp-i18n` | It works today only because other scripts on the page load those dependencies. It can break if that changes | Load `admin-dashboard.asset.php` and use its `dependencies` and `version` | Technical |
| **A7** | Admin upsell surface | Promo banner (plugin screens only, dismissible via localStorage); "Black Friday" submenu; plugin action links "Get Pro Now and Save 45%…" / "Upgrade to Pro"; 6 AdvertiseCards (#4) | Allowed (Guideline 11) while limited to the plugin's own screens and dismissible. Listed so the volume can be weighed | Keep it limited to plugin screens; consider fewer inspector cards | Informational |
| **A8** | Freemius-lite collects personal data on opt-in | `FSActivate.php` `extend_config()`: `user_email`, `user_first_name`, `user_last_name`, `site_url`, `admin_url` → `wp.freemius.com` form and `api.bplugins.com` | Allowed only with explicit opt-in **and** disclosure | Keep opt-in; disclose in the readme (#8) | Disclosure requirement |
| **A9** | Freemius-lite SDK files executable directly | see #10 (FSActivate.php fatal error and path disclosure verified) | Same as #9 | Add guards (coordinate with the SDK) | Review requirement |
| **A10** | Pricing data depends on a remote service | #7a: Pricing and Feature Comparison render from `api.bplugins.com` | When the service is down, the page shows a loading or error state. This is serviceware-like behaviour in the admin | Ship static pricing data | Technical / disclosure |
| **A11** | Remote Google font loaded for legacy typography values | #6b | Privacy (frontend visitors) | Bundle fonts or drop the output | Guideline risk |
| **A12** | Committed junk files | `bash.exe.stackdump`, empty `readme.md`, empty `todo.txt` in the plugin root (tracked in git) | Unprofessional package content; the stackdump contains local machine data | Delete them; add a `.distignore` (none exists) | Technical |
| **A13** | No packaging exclusion rules | No `.distignore`; `package.json` has no `files` field. `src/`, `node_modules/`, `.claude/`, `.git/` and the zip sit in the plugin folder | Risk of shipping dev files. Keeping `src/` **is good** (human-readable source for compiled JS is required), but `node_modules/`, `.claude/` and the zip must not ship | Add a `.distignore` and build the release with it | Technical |
| **A14** | Orphaned options left in user databases | `ssbBlocks`, `ssbUtils` (no longer read or written in the working copy) | Clutter only | Delete them in an upgrade routine or in `uninstall.php` | Technical |

---

## 4. Suggested fix order (for the resubmission)
1. Remove `services-section-block.zip` and the junk files; add `.distignore` (A1, A12, A13).
2. Add `ABSPATH` guards to every executable PHP file, including both render.php files and the freemius-lite files (#9, #10, A9).
3. Bundle the Imgur image locally and map the legacy URL (#5).
4. Bundle or remove Google Fonts (dashboard CSS and frontend typography) (#6a, 6b).
5. Replace the automatic `api.bplugins.com` fetches with static data, or make them user-initiated (#7a, A10).
6. Add `== External services ==` to readme.txt covering every remaining service, and correct the feature lists (#8, A3, A8).
7. Decide the layouts 2–8 policy (make them selectable, or move them to Pro) and remove the trial config (#1, #4).
8. Set `apiVersion: 3`; fix the iframe stylesheet enqueue and the toolbar component (#11, #12).
9. Apply the coding-standard items (#13) and fix uninstall (A4), minification (A5) and dependencies (A6).
10. Bump the version, write the changelog, commit, run Plugin Check, and resubmit (A2).

## 5. Limitations
- The Plugin Check (PCP) plugin and WP-CLI are not installed in this environment, so the PCP report was not run. Run it before resubmitting.
- `../bpl-tools` (the shared library) was reviewed only where its code is bundled into this plugin's build.
- Direct-access tests ran against the Local site with `display_errors` enabled. On production with errors hidden, the file still executes but shows no path.
