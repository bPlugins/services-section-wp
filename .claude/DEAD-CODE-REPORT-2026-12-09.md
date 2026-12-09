# Dead code report: Services Section Block

Date: 2026-12-09. Scope: `src/`, `includes/`, `plugin.php`, `uninstall.php`, `webpack/`, `webpack.config.js`, `assets/`. bpl-tools v2.0.1 is read only. Report only; no code changed.

## How it was checked

1. **Unimported files:** a script resolved every `import` / `require` / `@import` / `@use` in `src/` and listed files nobody imports. Entry points (block.json `editorScript` / `viewScript`, webpack `admin-dashboard` / `admin-post`) were excluded.
2. **Unused imports and variables:** ESLint `no-unused-vars` + `react/jsx-uses-vars` on all `src/**/*.js`. The config was first checked on a test file to make sure it reports problems.
3. **Unused exports:** every exported name in `src/` was grepped for use in another file.
4. **PHP:** every function, method, hook callback and property was traced to its caller.
5. **Assets and dashboard data:** `assets/images/*` usage, and each `src/bplugins-admin/utils/data.js` key traced to the bpl-tools component that reads it.
6. **webpack helpers:** a release build was made in a scratch copy with each strip plugin or stub turned off. Its output was compared with a normal release build.

## Dead code found

### A. Source code (not used anywhere)

| # | Where | What | Notes |
|---|---|---|---|
| 1 | [src/utils/functions.js](../src/utils/functions.js) (whole file, 6 lines) | `export const getBgCSS` | No file imports `utils/functions`. Not in any build. |
| 2 | [src/utils/icons.js:14-20](../src/utils/icons.js#L14-L20) | `export const titleIcon` (SVG) | Never imported. bpl-tools also has a `titleIcon`, but it is an unrelated prop name. |
| 3 | [src/utils/icons.js:1](../src/utils/icons.js#L1) | `const iconColor = '#4527a4'` | Used only by `titleIcon` (#2), so it is dead together with it. |
| 4 | [src/utils/options.js:15-20](../src/utils/options.js#L15-L20) | `export const animationDirectionOption` (Left/Right/Top/Bottom) | Never imported. Left over from the removed Pro "Animation Direction" control. |

Tree-shaking already leaves #1–#4 out of the release `build/`, so removing them does not change what users get. They only make the source harder to read.

### B. Build helpers that no longer do anything (with bpl-tools v2.0.1)

Turning each one off gives a **byte-identical** release build:

| # | Where | Why it is idle now |
|---|---|---|
| 5 | [webpack/StripRemoteFontImportPlugin.js](../webpack/StripRemoteFontImportPlugin.js) + its line in `webpack.config.js` | bpl-tools no longer has `@import url(https://fonts.googleapis.com/...)` in any SCSS. |
| 6 | [webpack/StripUnusedCssRulesPlugin.js](../webpack/StripUnusedCssRulesPlugin.js) + its line in `webpack.config.js` | `.labelPro` now lives only in bpl-tools `ProControls/BControlPro`, which this plugin does not import. |
| 7 | [webpack/stubs/CustomCodeEditor.js](../webpack/stubs/CustomCodeEditor.js) + its `NormalModuleReplacementPlugin` | The release build already tree-shakes the code editor out. |
| 8 | [webpack/StripNoticeHidingRulePlugin.js](../webpack/StripNoticeHidingRulePlugin.js) | bpl-tools 2.0.1 removed the notice-hiding rule. Its warning was turned off on 2026-12-09. |

Treat these as **guards, not garbage**: each one stops a WordPress.org problem from coming back if bpl-tools changes again (remote Google font, Pro badge CSS, remote URLs in the Ace editor snippets, hiding admin notices). The dev build (`npm start`, no tree-shaking) was not compared, and #7 may still matter there. Recommendation: keep them.

### C. Related leftovers (not code, but tied to #4)

- `languages/services-section.pot` / `.po` contain the strings "Left", "Right", "Top", "Bottom" taken from the old build. They disappear after the next `npm run i18n` from the release build.
- [.claude/docs/04-free-blocks-services.md:20](docs/04-free-blocks-services.md) lists `animationDirectionOption` and `getBgCSS` under `src/utils/options.js`. `getBgCSS` is actually in `functions.js`, and both are unused.

## Checked and in use (no dead code)

- **All other `src/` files** are imported, and ESLint finds **0 unused imports or variables**.
- **All other exports** in `src/utils/*` and `src/bplugins-admin/utils/data.js` are used: `prefix`, `childPrefix`, `pluginSlug`, `servicesDocs`, `handleLayoutAttributes`, `themes`, `DEFAULT_HOVER_IMAGE`, `resolveHoverBG`, `unresolveHoverBG`, `cssSafeAttributes`, `sanitizeURL`, `layouts`, `filteredLinkPosition`, `servicesIcon`, `longArrowToRightIcon`, `dashboardInfo`, `welcomeInfo`, `demoInfo`, `pricingInfo`.
- **Dashboard `data.js` keys:** every key (`keywords`, `gettingStarted`, `changelogs`, `changelogsLimit`, `proFeatures`, `demos`, `licenses`, `planId`, …) is read by a bpl-tools Admin component.
- **PHP:** every class, method, hook callback and function is used (`Init`, `AdminMenu`, `Enqueue`, `ShortCode`, `CustomColumn`, `Ajax`, `services_section_plugin_action_links`, `services_section_uninstall_delete_site_data`). `redirectLegacyDemoPage` and the old option fallback are kept on purpose for old users.
- **Assets:** `assets/images/logo.png` and `services-section.svg` are used by the dashboard. `src/images/service-hover-bg.png` is the bundled hover image. The Font Awesome webfonts are used by `font-awesome.min.css`.
- **Still active webpack helpers:** `BplToolsI18nLoader`, `StripGoogleFontsLoader` (fails the build if its target is missing), `stubs/VideoPlayer.js` (turning it off changes 2 build files) and `AssetPhpGuardPlugin`.
- **Layout code:** layouts 2–8 (components, `src/custom_css/_layout2..8.scss`) are used and must stay (CLAUDE.md: old posts and templates rely on them).

## Not covered

- Unused CSS selectors inside SCSS files (would need a rendered-DOM check of every layout).
- Unused attributes in `block.json`. These are intentionally never removed (old posts).
- bpl-tools itself (shared library, out of scope).
