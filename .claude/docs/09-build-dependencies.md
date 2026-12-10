# 09 — Build system, dependencies and workflow

## npm scripts (package.json)
| Script | Command |
|---|---|
| `start` | `wp-scripts start --webpack-copy-php` (watch, **unminified, with source maps**) |
| `build` | `wp-scripts build --webpack-copy-php` (production) |
| `lint` | `eslint src` |
| `lint:css` / `lint:js` / `format` | wp-scripts equivalents |
| `i18n-pot` | `wp i18n make-pot . languages/services-section.pot --exclude="src"` (the copy to an empty `services-section-en_US.po` was dropped 2026-12-09) |
| `i18n-json` / `i18n-mo` / `i18n` | make-json (`--no-purge`), make-mo, all three |
| `plugin-zip` | `wp-scripts plugin-zip`. Since 2026-12-06 `package.json` has a `files` list (plugin.php, uninstall.php, index.php, readme.txt, assets (since 2026-12-06), build, includes, languages, src, webpack, webpack.config.js, package-lock.json; package.json is always added). Without it, plugin-zip looked for `services-section.php` and the zip had no `plugin.php` (review #7). `.gitignore` keeps `*.map` and `*.zip` out. Tested 2026-12-06 in a scratch copy: 140 files, `plugin.php`, `uninstall.php`, both `render.php`, `includes/`, `src/` present; no `.map`, `node_modules` or `.claude`. The zip is written to the current folder: make it in a copy, not in the plugin folder. |
| `bundle` | lint → build → i18n → plugin-zip |
| `packages-update` | wp-scripts packages-update |

The `i18n` scripts need **WP-CLI** on PATH.

## webpack.config.js
- Extends `@wordpress/scripts/config/webpack.config`.
- Removes the RTL CSS plugin (the instance whose filename is `[name]-rtl.css`).
- Entries: `defaultConfig.entry()` (auto-discovers `src/blocks/services|service/block.json` and their `file:` scripts) plus
  `admin-dashboard: ./src/bplugins-admin/dashboard.js` and `admin-post: ./src/bplugins-admin/post.js`.
- Adds `ESLintPlugin` (lint errors appear during the build).
- `StripRemoteFontImportPlugin` (`webpack/`): drops the bpl-tools Google Fonts `@import` from emitted CSS (admin fonts are local).
- Since 2026-12-06 (WordPress.org review):
  - `webpack.NormalModuleReplacementPlugin` swaps `bpl-tools/Components/CustomCodeEditor/CustomCodeEditor.js` for `webpack/stubs/CustomCodeEditor.js` (`() => null`). The Components barrel exported it, so Ace + its HTML snippets + htmlhint (remote URL strings such as cdnjs html5shiv and apple.com QuickTime) were in `blocks/services/index.js`. SSB never renders the code editor. `index.js` went from 1,125,686 to 219,549 bytes; the asset dependencies are unchanged (review #2).
  - `StripUnusedCssRulesPlugin` (`webpack/`): removes CSS rules whose selectors **all** contain `.labelPro` (bpl-tools Pro badge, never rendered here) or `.planBadge.isPro` (Pro-edition dashboard badge, added 2026-12-09). With bpl-tools 2.0.1 `.labelPro` is no longer in the build anyway (guard). Runs after minification.
  - `FreeEditionLoader` (`webpack/`, 2026-12-09, review TRL-4): pre-loader for bpl-tools `Admin/{Header,Demos,Overview,Welcome,Welcome/Overview}/index.js`; removes `isPremium` from the props destructuring and replaces the other uses with `false`, so the minifier drops the Pro-edition branches. Fails the build if `isPremium` is not destructured exactly once.
  - `StripNoticeHidingRulePlugin` (`webpack/`, 2026-12-06, compliance checklist): removes the bpl-tools rule `.notice, .fs-notice, … { display: none !important }` from `admin-dashboard.css`, so other plugins' admin notices are no longer hidden on the dashboard page. Since 2026-12-09 it no longer warns when the rule is missing (bpl-tools 2.0.1 removed it); it stays as a guard.
  - `BundledProductLoader` (`webpack/`, 2026-12-10, review email "phoning home"): pre-loader for bpl-tools `Admin/{Pricing,FeatureCompare}/index.js`; replaces the one api.bplugins.com `fetch()` with `src/bplugins-admin/utils/bundledProduct.js` (bundled `product-18628.json`). Fails the build if the fetch is not found exactly once.
  - `SettingsDefaultsLoader` (`webpack/`, 2026-12-10, 1.5.1): pre-loader for bpl-tools `Admin/Settings/index.js`; empties the unused `defaultCleanupItems` list (it named "tracking and analytics data"; the plugin always passes its own `cleanupItems`). Fails the build if the list is not found exactly once.
  - `StripUnusedCssRulesPlugin` also strips `.bPlVideoModal` since 2026-12-10 (the dashboard sets no `video`, so the bpl-tools video modal never renders).
  - `AssetPhpGuardPlugin` (`webpack/`, 2026-12-06): every generated `*.asset.php` starts with `<?php if ( ! defined( 'ABSPATH' ) ) { exit; } return …` (array unchanged).
- `optimization: {}` replaces the default optimization object. Check whether minification still happens in production before relying on it.
- `--webpack-copy-php` copies `render.php` files into `build/`.

## Build outputs (build/)
`admin-dashboard.{js,css,asset.php}`, `admin-post.{…}`, `bpl-icons-{bootstrap,fontawesome,lucid}.js` (icon library chunks from bpl-tools),
`images/service-hover-bg.*.png`, and per block `block.json`, `render.php`, `view.{js,css}`. (The DealPage images `save-45|60` went on 2026-12-06.)
`blocks/services/index.{js,css}` is the free editor bundle (services + service).

**State:** rebuilt with `npm run build` (production) on 2026-12-05 after the Pro cleanup. `build/blocks/` contains only `services/` and `service/`
(wp-scripts cleans the output folder, so the old Pro folders and `blocks/index.*` are gone).

## ESLint (.eslintrc.js)
eslint:recommended + plugin:react/recommended. Globals: wp, jQuery, Swiper, LottieInteractivity, Plyr, Chart. `no-unused-vars` is a warning
(args starting with `__` are ignored). prop-types, react-in-jsx-scope and display-name are off.

## Dependencies
- runtime: `react-router-dom` ^7 (dashboard). `immer` ^10 is still listed but **unused** since the Pro blocks were removed (left in package.json to avoid an unrelated lockfile change).
- dev: `@wordpress/scripts` ^27.9, block-editor ^14, blocks ^13.5, components ^28.5, compose, data, i18n, `eslint-webpack-plugin`,
  `gulp` (no gulpfile in the repo). `gulp-freemius-deploy` was removed from package.json/package-lock.json on 2026-12-06.
- **bpl-tools** (`../bpl-tools`, its own package.json v1.0.1 with deps such as @dnd-kit, dompurify, immer 11, react-ace). It is imported
  by relative path (`../../../../bpl-tools/...`), so it **must sit next to this plugin folder** at build time. Modules used:
  `Components` (Label, Background, Device, Typography, HelpPanel, ColorControl, BplBlockPreview, IconControl, IconLibrary,
  InlineDetailMediaUpload …), `Components/Deprecated` (BorderControl, SpaceControl, ShadowControl), `ProControls/AdvertiseCard`
  (imported directly by file path), `utils/{getCSS,common,options,functions,data}`, `Admin/*` (Welcome, Demos, Pricing,
  FeatureCompare, OurPlugins, Settings, Header + styles; DealPage no longer since 2026-12-06). No longer used: BControlPro, SelectControlPro, AboutProModal,
  usePremiumInEditor, useWPAjax, Admin/Activation, Admin/Blocks.
  bpl-tools is shared with other bPlugins products, so treat changes there as cross-plugin changes.

## Freemius
- **2026-12-07:** dashboard rebuilt with bpl-tools v2.0.0 (pulled, not edited). The Checkout JS is gone: buy buttons are `checkout.freemius.com` links in a new tab; demo cards open bblockswp.com in a new tab (no iframe). Only `build/admin-dashboard.{js,css,asset.php}` changed; `build/blocks/` is still the 4f63ee3 build. The line below is history.
- No SDK since 2026-12-06: `vendor/freemius-lite` and the `ss_fs()` init were deleted (`vendor/freemius` went on 2026-12-05). Only the Freemius Checkout JS remains, bundled into `build/admin-dashboard.js` from `bpl-tools/Admin/lib/fs` for the Pricing/Compare/Deal buy buttons.

## i18n
- `languages/services-section.pot` only. The en_US .po/.mo/.json files (copies of the POT with every string empty) were removed 2026-12-09. `package.json` `files` no longer lists `package-lock.json`; `license` is `GPL-3.0-or-later`.
- PHP calls `wp_set_script_translations` only for the `services-section-services-editor-script` handle. The views and the dashboard have no script translations wired.

## Repo hygiene
- Git: one commit (`7256aed first commit`). `.gitignore` ignores only `node_modules`.
- Committed junk: `bash.exe.stackdump`, `services-section-block.zip` (3.3 MB), and empty `readme.md` and `todo.txt`.

## Release checklist (inferred)
1. Bump the version in the `plugin.php` header, the `SERVICES_SECTION_VERSION` fallback, and readme `Stable tag`. Add a readme changelog entry.
2. `npm run bundle` (or `build` + `i18n` + `plugin-zip`). Use this one way for every release (the `files` list decides the zip content; `wp dist-archive .` would use `.distignore` instead). Check that the zip contains `plugin.php`.
3. Confirm `build/` is a production build.
4. Deploy to WordPress.org SVN (free edition only; the Pro plugin ships separately).
