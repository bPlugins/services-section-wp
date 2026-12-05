# 09 — Build system, dependencies and workflow

## npm scripts (package.json)
| Script | Command |
|---|---|
| `start` | `wp-scripts start --webpack-copy-php` (watch, **unminified, with source maps**) |
| `build` | `wp-scripts build --webpack-copy-php` (production) |
| `lint` | `eslint src` |
| `lint:css` / `lint:js` / `format` | wp-scripts equivalents |
| `i18n-pot` | `wp i18n make-pot . languages/services-section.pot --exclude="src"` then copies it to `services-section-en_US.po` |
| `i18n-json` / `i18n-mo` / `i18n` | make-json (`--no-purge`), make-mo, all three |
| `plugin-zip` | `wp-scripts plugin-zip` |
| `bundle` | lint → build → i18n → plugin-zip |
| `packages-update` | wp-scripts packages-update |

The `i18n` scripts need **WP-CLI** on PATH.

## webpack.config.js
- Extends `@wordpress/scripts/config/webpack.config`.
- Removes the RTL CSS plugin (the instance whose filename is `[name]-rtl.css`).
- Entries: `defaultConfig.entry()` (auto-discovers `src/blocks/services|service/block.json` and their `file:` scripts) plus
  `admin-dashboard: ./src/bplugins-admin/dashboard.js` and `admin-post: ./src/bplugins-admin/post.js`.
- Adds `ESLintPlugin` (lint errors appear during the build).
- `optimization: {}` replaces the default optimization object. Check whether minification still happens in production before relying on it.
- `--webpack-copy-php` copies `render.php` files into `build/`.

## Build outputs (build/)
`admin-dashboard.{js,css,asset.php}`, `admin-post.{…}`, `bpl-icons-{bootstrap,fontawesome,lucid}.js` (icon library chunks from bpl-tools),
`images/save-45|60.*.png` (deal page images), and per block `block.json`, `render.php`, `view.{js,css}`.
`blocks/services/index.{js,css}` is the free editor bundle (services + service).

**State:** rebuilt with `npm run build` (production) on 2026-12-05 after the Pro cleanup. `build/blocks/` contains only `services/` and `service/`
(wp-scripts cleans the output folder, so the old Pro folders and `blocks/index.*` are gone).

## ESLint (.eslintrc.js)
eslint:recommended + plugin:react/recommended. Globals: wp, jQuery, Swiper, LottieInteractivity, Plyr, Chart. `no-unused-vars` is a warning
(args starting with `__` are ignored). prop-types, react-in-jsx-scope and display-name are off.

## Dependencies
- runtime: `react-router-dom` ^7 (dashboard). `immer` ^10 is still listed but **unused** since the Pro blocks were removed (left in package.json to avoid an unrelated lockfile change).
- dev: `@wordpress/scripts` ^27.9, block-editor ^14, blocks ^13.5, components ^28.5, compose, data, i18n, `eslint-webpack-plugin`,
  `gulp` + `gulp-freemius-deploy`. There is no gulpfile in the repo, so the Freemius deploy step lives elsewhere or is unused.
- **bpl-tools** (`../bpl-tools`, its own package.json v1.0.1 with deps such as @dnd-kit, dompurify, immer 11, react-ace). It is imported
  by relative path (`../../../../bpl-tools/...`), so it **must sit next to this plugin folder** at build time. Modules used:
  `Components` (Label, Background, Device, Typography, HelpPanel, ColorControl, BplBlockPreview, IconControl, IconLibrary,
  InlineDetailMediaUpload …), `Components/Deprecated` (BorderControl, SpaceControl, ShadowControl), `ProControls/AdvertiseCard`
  (imported directly by file path), `utils/{getCSS,common,options,functions,data}`, `Admin/*` (Welcome, Demos, Pricing,
  FeatureCompare, OurPlugins, Settings, Header, DealPage + styles). No longer used: BControlPro, SelectControlPro, AboutProModal,
  usePremiumInEditor, useWPAjax, Admin/Activation, Admin/Blocks.
  bpl-tools is shared with other bPlugins products, so treat changes there as cross-plugin changes.

## Freemius
- Only `vendor/freemius-lite` (plugin header `@fs_free_only /vendor/freemius-lite`). `vendor/freemius` (full SDK) was deleted on 2026-12-05,
  together with the `@fs_premium_only` header line. `ss_fs()` always uses `fs_lite_dynamic_init` with `is_premium => false`.

## i18n
- `languages/services-section.pot` (~900 lines), `services-section-en_US.po/.mo`, 11 `services-section-en_US-<md5>.json` script translation files.
- PHP calls `wp_set_script_translations` only for the `services-section-services-editor-script` handle. The views and the dashboard have no script translations wired.

## Repo hygiene
- Git: one commit (`7256aed first commit`). `.gitignore` ignores only `node_modules`.
- Committed junk: `bash.exe.stackdump`, `services-section-block.zip` (3.3 MB), and empty `readme.md` and `todo.txt`.

## Release checklist (inferred)
1. Bump the version in the `plugin.php` header, the `SSB_VERSION` fallback, and readme `Stable tag`. Add a readme changelog entry.
2. `npm run bundle` (or `build` + `i18n` + `plugin-zip`).
3. Confirm `build/` is a production build.
4. Deploy through Freemius (this is the free edition only; the Pro plugin ships separately).
