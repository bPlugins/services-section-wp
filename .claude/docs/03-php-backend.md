# 03 — PHP Backend

## Constants (plugin.php)
| Constant | Value |
|---|---|
| `SSB_VERSION` | `time()` when `$_SERVER['HTTP_HOST'] === 'localhost'`, else `'1.4.8'` |
| `SSB_DIR_URL` | `plugin_dir_url(__FILE__)` |
| `SSB_DIR_PATH` | `plugin_dir_path(__FILE__)` |

`SSB_HAS_FRMS` was removed on 2026-12-05 (there is no full SDK any more).

## Global functions
| Function | File | Purpose |
|---|---|---|
| `ss_fs()` | plugin.php | Freemius singleton. Always requires `vendor/freemius-lite/start.php` and calls `fs_lite_dynamic_init()`. Config: id 18628, slug `services-section`, premium_slug `services-section-pro`, **`is_premium => false`**, trial 7 days (`is_require_payment` true), menu slug `edit.php?post_type=services_section`, first-path `…&page=ssb_demo_page#/welcome`, support false. In lite, `can_use_premium_code()` returns `lc->isPipe ?? false` (false on this free plugin). |
| `ssbPluginActionLinks($links,$file)` | plugin.php | Adds `bfcm-deal` (if `Deal::isActive()`), else `ssb-go-pro` "Upgrade to Pro" unless `SSB_PromoBanner::is_pro_active()`. |

Removed: `ssbIsPremium()` and the plugin-editor restriction (`includes/utility/functions.php` deleted). The plugin header has only
`@fs_free_only /vendor/freemius-lite` (the `@fs_premium_only` line was removed).

## Classes

### `SSB\Init` (inc/Init.php)
- `init` → `onInit()` → `ssb_register_blocks()` + `wp_set_script_translations('services-section-services-editor-script', …)`.
- `ssb_register_blocks()`: `register_block_type(build/blocks/services)`, `register_block_type(build/blocks/service)`, then
  `wp_deregister_script('services-section-service-editor-script')` (service/block.json points its editorScript at `../services/index.js`, which creates a duplicate handle).
- No `FREE_BLOCKS`, no `ssbBlocks` option, no `ssb-pro-blocks` handle, no folder scan.
- `block_categories_all` → `registerBlockCategory()` prepends `{slug:'services-section', title:'Services Section'}` if it is missing.

### `SSB\Enqueue` (inc/Enqueue.php)
- `enqueue_block_assets`: registers the style `fontAwesome` → `includes/assets/css/font-awesome.min.css` (v6.4.2), loaded where `services/block.json` `style` lists it. (`SSB_BLOCK_DATA` localisation removed.)
- `admin_enqueue_scripts($screen)`: when `$typenow === 'services_section'`, it enqueues fontAwesome, `build/blocks/services/view.css`, `build/admin-post.js|css`. On `services_section_page_ssb_demo_page` or `services_section_page_services-section-deal` it also enqueues `build/admin-dashboard.js|css` (deps react, react-dom, wp-util; the `.asset.php` is not used).

### `SSB\Shortcode` (inc/ShortCode.php), see docs/06
- `init` → registers the CPT `services_section` with template `[['services-section/services']]` (always), `template_lock => 'all'`.
- `add_shortcode('services_section', 'ssb_shortcode')`.
- `use_block_editor_for_post` (priority 999) forces Gutenberg for this CPT.

### `SSB\AdminMenu` (inc/AdminMenu.php)
- Submenu under `edit.php?post_type=services_section`: "Help & Demos" (orange), cap `manage_options`, slug `ssb_demo_page`.
- Renders `<div id="ssbCurrentBplDashboard" data-info='{json}'>` with: `version`, `adminUrl`, `deleteDataOnUninstall`, `uninstallNonce` (`ssb_save_uninstall_option`).

### `SSB\CustomColumn` (inc/CustomColumn.php)
- Adds a `shortcode` column before Date in the CPT list: readonly input `[services_section id=N]`, `onclick="copyBPlAdminShortcode('N')"` (defined in `src/bplugins-admin/post.js`).

### `SSB\RestAPI` (inc/RestAPI.php): actually admin-ajax
| Action | Auth | Behaviour |
|---|---|---|
| `wp_ajax_ssbSaveUninstallOption` | nonce `ssb_save_uninstall_option` (`nonce`) + `manage_options` | Saves bool `ssbDeleteDataOnUninstall` from `enabled` ('true'/'1'). |

Removed: `ssbGetBlocks`, `ssbPremiumChecker` (+ nopriv) and the `ssbUtils` REST setting.

### `SSB\Deal` (admin/Deal.php), unchanged
Constants: `SLUG='services-section-deal'`, `PARENT='edit.php?post_type=services_section'`, `END='2026-12-07 23:59:59 UTC'`,
`DISCOUNT=45`, `UP_TO=0`, `COUPON='BFCM2026'`.
Static helpers: `endTime()`, `isActive()` (not ended and `!ss_fs()->can_use_premium_code()`, which is always false with lite), `isUpTo()`, `offText()`, `url()`.
`admin_menu` (priority 20) adds the "Black Friday · 45% OFF" submenu. `renderPage()` prints `<div id="ssbDeal" data-info>` with
version, endTime (ms), discount, upTo, coupon, dashboardUrl. The page is rendered by `bpl-tools/Admin/DealPage`.

### `SSB_PromoBanner` (class-services-section-promo-banner.php)
- Hooks: `admin_notices` → `render()`, `admin_head` → inline CSS, `admin_footer` → inline JS.
- `should_skip()`: skips when the deal is inactive, when the screen is not a plugin screen, or on the deal page itself.
- `is_pro_active()`: true only if `services-section-pro/plugin.php` is active (single site or network). The former `ssbIsPremium()` and `SSB_HAS_FRMS` checks were removed.
- Dismissal is per browser (localStorage `ssb_promo_banner_dismissed_permanent`).

## Options (wp_options)
| Option | Type | Written by | Read by |
|---|---|---|---|
| `ssbDeleteDataOnUninstall` | bool | `ssbSaveUninstallOption` AJAX | AdminMenu (dashboard prop) only. **Nothing deletes data on uninstall.** See docs/10 |
| Freemius lite options | — | Freemius lite SDK | — |

Orphaned (no longer read or written, left in the DB of existing sites, harmless): `ssbBlocks`, `ssbUtils`.

## Security notes (current behaviour)
- `services/render.php` uses `extract($attributes)` and echoes `$columns[...]`/`$layout` through `esc_attr`. `$content` goes through `wp_kses_post`.
- `service/render.php` sanitises `link` with `esc_url` before JSON-encoding it.
- No nopriv AJAX endpoints remain.
