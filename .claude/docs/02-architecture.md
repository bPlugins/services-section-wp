# 02 — Architecture

## Folder tree (excluding node_modules / vendor internals)
```
services-section/
├── plugin.php                 Bootstrap: constants, requires, plugin action links (no Pro guard since 2026-12-09)
├── index.php                  "Silence is golden" (ABSPATH guard since 2026-12-06)
├── assets/images/             logo.png + services-section.svg: dashboard logo/thumbnail, bundled 2026-12-06 (were loaded from ps.w.org)
├── package.json / package-lock.json / webpack.config.js / .eslintrc.js / .gitignore (node_modules only)
├── readme.txt                 WordPress.org readme (changelog lives here)
├── readme.md, todo.txt        Empty files
├── bash.exe.stackdump         Stray msys crash dump (junk, committed)
├── services-section-block.zip Stray 3.3 MB release zip (committed)
├── includes/
│   ├── ssbPlugin/plugin.php               ServicesSectionPlugin loader → instantiates the 6 classes below
│   ├── ssbPlugin/inc/Init.php             ServicesSection\Init: registers services + service, block category
│   ├── ssbPlugin/inc/Enqueue.php          ServicesSection\Enqueue: fontAwesome handle, admin assets
│   ├── ssbPlugin/inc/ShortCode.php        ServicesSection\Shortcode: CPT services_section + [services_section]
│   ├── ssbPlugin/inc/AdminMenu.php        ServicesSection\AdminMenu: "Help & Demos" submenu container
│   ├── ssbPlugin/inc/CustomColumn.php     ServicesSection\CustomColumn: ShortCode column in CPT list
│   ├── ssbPlugin/inc/Ajax.php          ServicesSection\Ajax: uninstall-option AJAX only
│   └── assets/css/font-awesome.min.css + webfonts/  Font Awesome 7.3.1 (brands/regular/solid .woff2; CSS made by .claude/tools/make-fa7-css.js)
├── languages/                 services-section.pot only (the empty en_US .po/.mo/.json copies were removed 2026-12-09)
├── src/
│   ├── blocks/services/       Parent block (editor bundle entry; also imports ../service)
│   ├── blocks/service/        Child block (8 layouts)
│   ├── bplugins-admin/        Admin dashboard React app (dashboard.js) + CPT list helper (post.js)
│   ├── components/ClipBoardCopy.js + ClipBoard.scss  Shortcode copier shown in the CPT editor
│   ├── custom_css/_layout2..8.scss     Service layout SCSS partials (imported in services/style.scss)
│   └── utils/                 data.js, options.js, themes.js, icons.js, sanitizeURL.js, safeInlineHTML.js, cssSafe.js, hoverBG.js (functions.js deleted 2026-12-10)
└── build/                     Compiled output (committed). PHP registers build/blocks/services + build/blocks/service
```

Removed on 2026-12-05: `includes/utility/functions.php`, `includes/LicenseActivation.php`, `vendor/freemius/`, `src/blocks/index.js`,
`src/blocks/parent/`, the 8 Pro block folders, `src/utils/blocks.js`, `src/utils/blockIcons.js`, `src/bplugins-admin/utils/blocks.js`,
`src/bplugins-admin/hooks/`. A full backup of the pre-cleanup plugin was kept outside the repo (session scratchpad tar).

Sibling dependency: `../bpl-tools/` (shared bPlugins component, utility and admin library). See docs/09.

## Boot sequence (PHP)
1. `plugin.php`
   - No Pro guard since 2026-12-09: the free code always loads, so the free plugin and Services Section Pro can both be active. The guard added on 2026-12-06 stopped everything from loading when `services-section-pro/plugin.php` was active; it was removed on request. Conflicts when both are active: docs/10 #32.
   - Defines `SERVICES_SECTION_VERSION` (`'1.5.1'`), `SERVICES_SECTION_DIR_URL`, `SERVICES_SECTION_DIR_PATH`.
   - Requires `ssbPlugin/plugin.php` (the Deal and promo-banner requires were removed on 2026-12-06).
   - Adds plugin action links: "Help & Demos", then "Upgrade to Pro" (always; the BFCM deal branch and the `SSB_PromoBanner::is_pro_active()` check went on 2026-12-06).
2. `ssbPlugin/plugin.php` instantiates `ServicesSection\Init`, `AdminMenu`, `Enqueue`, `ShortCode`, `CustomColumn` and `Ajax`.
3. On `init`, `Init` registers `build/blocks/services` and `build/blocks/service`, and `Shortcode::onInit()` registers the CPT.

## Editor data flow
There is no licence or premium data in the editor any more (no `SSB_BLOCK_DATA`, no `ssbUtils` setting, no `ssbPremiumChecker`,
no `usePremiumInEditor`, no `wp-api` dependency). The inspector is static. The only server value the editor reads is the site URL
(`select('core').getSite()`), which builds the AdvertiseCard pricing link.

## Render and hydration model
```
Editor:  Edit.js renders <Style/> (runtime <style>) + markup components (editable)
Save:    services → <InnerBlocks.Content/>   (children are serialised in post content)
         service  → null
Server:  render.php → <div {wrapper attrs, echoed through wp_kses_data} id="unique" data-attributes='{json}'>…</div>
Front:   view.js (DOMContentLoaded) → JSON.parse(data-attributes) → createRoot(el).render(<Style/>+markup)
         → removes data-attributes
```
- The service markup (`LayoutSwitch` + `Common/Layouts/*`) is shared between editor and frontend; Title/Desc have separate Backend and Frontend components.
- CSS values are generated at runtime by `Components/Common/Style.js` and scoped to `#<id>`. Only structural CSS lives in SCSS.
- Consequence: **frontend content requires JavaScript**. Without JS, service items render empty.

### services/service hydration specifics
- `services/render.php` outputs the wrapper, an empty `.ssbServicesStyle` div (the React style mount point), and `.ssbServices <layout> columns-*` containing `$content` (the rendered child blocks), passed through `wp_kses_post`.
- `service/render.php` outputs an empty wrapper with JSON attributes. Its `link` is passed through `esc_url` first.
- `service/view.js` reads the **parent's** `data-attributes` (`el.parentElement.parentElement`) to get `layout`. `services/view.js` removes that attribute after mounting its styles. This works only because the child view script registers its DOMContentLoaded listener first (see docs/10).

## Places that list layouts or templates (keep in sync)
- `src/utils/options.js` → `layouts` (all 9 values; labels still say "- Pro" for 2–8, but only shown if the block already uses that layout).
- `src/blocks/services/.../Settings.js` → `selectableLayouts = ['default','layout1']`.
- `src/utils/data.js` → `handleLayoutAttributes()` presets (only `default` and `layout1` remain, the only ones selectable).
- `src/utils/themes.js` → 9 toolbar templates.
- `src/blocks/service/Components/{Backend,Frontend}/LayoutSwitch.js` + `Common/Layouts/*` + `src/custom_css/_layoutN.scss` (all 8 kept).
- `src/bplugins-admin/utils/data.js` → `demoInfo` (demo links, still lists Pro block demos as marketing).
