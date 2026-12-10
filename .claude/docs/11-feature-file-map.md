# 11 — Feature → file map

| Feature / question | Where |
|---|---|
| Plugin bootstrap, constants | `plugin.php` |
| Is the Pro plugin active? | Not checked since 2026-12-09: the free plugin always loads and both can be active (docs/10 #32). `uninstall.php` still keeps the data while the Pro folder exists. |
| Block registration (services + service) | `includes/ssbPlugin/inc/Init.php` → `registerBlocks()` |
| Block category "Services Section" | `Init.php` → `registerBlockCategory()` |
| Font Awesome loading | `includes/ssbPlugin/inc/Enqueue.php` (`fontAwesome` handle) + `services/block.json` style |
| Admin CSS and JS on CPT screens and dashboard | `Enqueue.php` → `adminEnqueueScripts()` |
| CPT `services_section`, template, lock | `includes/ssbPlugin/inc/ShortCode.php` → `onInit()` |
| `[services_section id]` rendering | `ShortCode.php` → `renderShortcode()`, `displayContent()` |
| ShortCode column in the posts list | `inc/CustomColumn.php` + `src/bplugins-admin/post.js` |
| Uninstall toggle AJAX | `inc/Ajax.php` → `saveUninstallOption()` |
| Pricing / Feature Comparison prices (bundled, no remote request) | `src/bplugins-admin/utils/product-18628.json` + `bundledProduct.js`, swapped in by `webpack/BundledProductLoader.js` |
| Uninstall: keep data while Pro is installed | `uninstall.php` → `file_exists( WP_PLUGIN_DIR . '/services-section-pro/plugin.php' )` |
| "Help & Demos" page container + data-info | `inc/AdminMenu.php` |
| Dashboard React app and routes | `src/bplugins-admin/dashboard.js`, `Components/App.js`, `Components/Layout.js` |
| Dashboard texts, demos, pricing | `src/bplugins-admin/utils/data.js` |
| Plugin row action links | `plugin.php` |
| Pro upsell card in the inspector | `bpl-tools/ProControls/AdvertiseCard` (used in both Settings.js files) |
| Shortcode copy box in the editor | `src/components/ClipBoardCopy.js` |
| Services grid: attributes | `src/blocks/services/block.json` |
| Services grid: inspector | `src/blocks/services/Components/Backend/Settings/Settings.js` |
| Selectable layouts in the select | same file → `selectableLayouts` |
| Services grid: runtime CSS | `src/blocks/services/Components/Common/Style.js` |
| Services grid: server markup | `src/blocks/services/render.php` |
| Services grid: frontend style mount | `src/blocks/services/view.js` |
| Layout presets on layout change | `src/utils/data.js` → `handleLayoutAttributes()` |
| Layout list / link positions / animation directions | `src/utils/options.js` |
| Toolbar templates | `src/utils/themes.js` (+ `BplBlockPreview` in services Settings) |
| Service item: attributes | `src/blocks/service/block.json` |
| Service item: inspector | `src/blocks/service/Components/Backend/Settings/Settings.js` |
| Service item: layout markup | `src/blocks/service/Components/Common/Layouts/*` + `Backend|Frontend/LayoutSwitch.js` |
| Service icon / link / title / desc | `service/Components/Common/Single/Icon.js`, `Common/ServiceLink/ServiceLink.js`, `Backend|Frontend/Single/*` |
| Service runtime CSS | `src/blocks/service/Components/Common/Style.js` |
| CSS-safe copy of attributes (both Style.js) | `src/utils/cssSafe.js` |
| Service frontend hydration | `src/blocks/service/view.js`, `render.php` |
| Layout 2–8 static CSS | `src/custom_css/_layoutN.scss` (imported by `services/style.scss`) |
| URL sanitising | `src/utils/sanitizeURL.js` |
| Build config | `webpack.config.js`, `package.json` (`files` = zip content), `.eslintrc.js`, `webpack/StripRemoteFontImportPlugin.js`, `webpack/StripUnusedCssRulesPlugin.js`, `webpack/StripNoticeHidingRulePlugin.js`, `webpack/AssetPhpGuardPlugin.js`, `webpack/FreeEditionLoader.js`, `webpack/BplToolsI18nLoader.js`, `webpack/StripGoogleFontsLoader.js`, `webpack/stubs/CustomCodeEditor.js`, `webpack/stubs/VideoPlayer.js` |
| Translations | `languages/` |
| WordPress.org readme and changelog | `readme.txt` |
| Removed Pro code (where it went) | docs/05, CHANGELOG 2026-12-05 entry |
