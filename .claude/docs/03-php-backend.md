# 03 — PHP Backend

## Constants (plugin.php)
| Constant | Value |
|---|---|
| `SERVICES_SECTION_VERSION` | `'1.5.1'` (the `localhost` → `time()` branch was removed on 2026-12-07) |
| `SERVICES_SECTION_DIR_URL` | `plugin_dir_url(__FILE__)` |
| `SERVICES_SECTION_DIR_PATH` | `plugin_dir_path(__FILE__)` |

`SSB_HAS_FRMS` was removed on 2026-12-05 (there is no full SDK any more).

## Global functions
| Function | File | Purpose |
|---|---|---|
| `ssbPluginActionLinks($links,$file)` | plugin.php | Adds `ssb-go-pro` "Upgrade to Pro" (`…/pricing/?utm_source=admin&utm_medium=plugins`). The `bfcm-deal` branch and the `utm_campaign=bfcm2026` parameter were removed on 2026-12-06. |
| (closure on `plugin_action_links_…`) | plugin.php | "Help & Demos" link. Since 2026-12-06 the URL goes through `esc_url()` and the text through `esc_html__( 'Help & Demos', 'services-section' )` (translatable; displays the same). |

Removed: `ssbIsPremium()` and the plugin-editor restriction (`includes/utility/functions.php` deleted). The plugin header has
no `@fs_*` deploy tags (both removed; `@fs_free_only` and the `ss_fs()` Freemius-lite init went on 2026-12-06).

## Classes

### `ServicesSection\Init` (inc/Init.php)
- `init` → `onInit()` → `registerBlocks()` + `wp_set_script_translations('services-section-services-editor-script', …)`.
- `registerBlocks()`: `register_block_type(build/blocks/services)`, `register_block_type(build/blocks/service)`, then
  `wp_deregister_script('services-section-service-editor-script')` (service/block.json points its editorScript at `../services/index.js`, which creates a duplicate handle).
- No `FREE_BLOCKS`, no `ssbBlocks` option, no `ssb-pro-blocks` handle, no folder scan.
- `block_categories_all` → `registerBlockCategory()` prepends `{slug:'services-section', title:'Services Section'}` if it is missing.

### `ServicesSection\Enqueue` (inc/Enqueue.php)
- `enqueue_block_assets`: registers the style `services-section-font-awesome` → `includes/assets/css/font-awesome.min.css` (Font Awesome Free 7.3.1 since 2026-12-10, 6.7.2 from 2026-12-09; version string `7.3.1`), loaded where `services/block.json` `style` lists it. (`SSB_BLOCK_DATA` localisation removed.)
- `admin_enqueue_scripts($screen)`: when `$typenow === 'services_section'`, it enqueues fontAwesome, `build/blocks/services/view.css`, `build/admin-post.js|css`. On `services_section_page_services_section_demo_page` it also enqueues `build/admin-dashboard.js|css` (deps react, react-dom, wp-util; the `.asset.php` is not used).

### `ServicesSection\Shortcode` (inc/ShortCode.php), see docs/06
- `init` → registers the CPT `services_section` with template `[['services-section/services']]` (always). No `template_lock` since 2026-12-06 (review #48).
- `displayContent()`: a CPT post renders all its top-level blocks; another post renders its first block only when that is `services-section/services` (review #38). Details in docs/06.
- `add_shortcode('services_section', 'renderShortcode')`.
- `use_block_editor_for_post` (priority 999) forces Gutenberg for this CPT.

### `ServicesSection\AdminMenu` (inc/AdminMenu.php)
- Submenu under `edit.php?post_type=services_section`: "Help & Demos" (orange), cap `manage_options`, slug `services_section_demo_page`.
- Renders `<div id="ssbCurrentBplDashboard" data-info='{json}'>` with: `version`, `adminUrl`, `pluginUrl` (`SERVICES_SECTION_DIR_URL`, since 2026-12-06, for the bundled dashboard images), `deleteDataOnUninstall`, `uninstallNonce` (`services_section_save_uninstall_option`).

### `ServicesSection\CustomColumn` (inc/CustomColumn.php)
- Adds a `shortcode` column before Date in the CPT list: `<div class="bPlAdminShortcode" id="services-section-shortcode-N">` with a readonly input `[services_section id=N]` (`data-ssb-shortcode-id`). A delegated click listener in `src/bplugins-admin/post.js` copies it. Since 2026-12-09 the id is plugin-prefixed (was `bPlAdminShortcode-N`) and there is no `window.copyBPlAdminShortcode` global.

### `ServicesSection\Ajax` (inc/Ajax.php): actually admin-ajax
| Action | Auth | Behaviour |
|---|---|---|
| `wp_ajax_services_section_save_uninstall_option` | nonce `services_section_save_uninstall_option` (`nonce`) + `manage_options` | Saves bool `services_section_delete_data_on_uninstall` (legacy fallback `ssbDeleteDataOnUninstall`) from `enabled` ('true'/'1'). |

Removed: `ssbGetBlocks`, `ssbPremiumChecker` (+ nopriv) and the `ssbUtils` REST setting.

### Deal page and promo banner — removed 2026-12-06
`includes/admin/Deal.php` (`ServicesSection\Deal`, submenu `services-section-deal`) and `includes/class-services-section-promo-banner.php` (`SSB_PromoBanner`, including `is_pro_active()`) were deleted, with the `#ssbDeal` mount and `dealPageInfo`. The localStorage key `ssb_promo_banner_dismissed_permanent` may remain in browsers; nothing reads it.

## Options (wp_options)
| Option | Type | Written by | Read by |
|---|---|---|---|
| `services_section_delete_data_on_uninstall` (legacy fallback `ssbDeleteDataOnUninstall`) | bool | `services_section_save_uninstall_option` AJAX | AdminMenu (dashboard prop) and `uninstall.php` (deletes CPT posts and `services_section_delete_data_on_uninstall` (legacy fallback `ssbDeleteDataOnUninstall`)/`ssbBlocks`/`ssbUtils` when on and Pro is not installed). Since 2026-12-06 uninstall has no SDK code: no event, no `services-section-opt_in`/… options, no `fs_lite_accounts` edit |
| old Freemius-lite options (`services-section-opt_in`, `-info-check`, `-marketing-allowed`, `-redirect`, `fs_lite_accounts`) | — | removed SDK | nothing (left in existing databases untouched) |

Orphaned (no longer read or written, left in the DB of existing sites, harmless): `ssbBlocks`, `ssbUtils`.

## Security notes (current behaviour)
- `services/render.php` uses `extract($attributes)` and echoes `$columns[...]`/`$layout` through `esc_attr`. `$content` goes through `wp_kses_post`.
- `service/render.php` sanitises `link` with `esc_url` before JSON-encoding it.
- No nopriv AJAX endpoints remain.
- Block CSS (built in JS by both `Components/Common/Style.js`) uses `src/utils/cssSafe.js` since 2026-12-06 (review #37): a copy of the attributes without control characters and `{ } < > ;` (URL keys keep `{ } ;`). Saved attributes are not changed. See docs/08.
- `uninstall.php` checks for the Pro plugin with `file_exists( WP_PLUGIN_DIR . '/services-section-pro/plugin.php' )`. History: review sheet #14 (2026-12-06) moved it to `dirname( __DIR__ )`, and the WordPress.org reviewer asked for `WP_PLUGIN_DIR` again on 2026-12-10, because a symlinked plugin can live outside the plugins folder. Keep `WP_PLUGIN_DIR`.
- Plugin header has `Requires at least: 6.5` and `Requires PHP: 7.4` (same as the readme) since 2026-12-06 (review #16/#39).
