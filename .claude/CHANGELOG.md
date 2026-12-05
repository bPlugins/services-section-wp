# Changelog (project and knowledge base)

Newest first. Each entry: date, what changed, files touched, docs updated.

## 2026-12-05: Pro code removed (free-only codebase, ATB pattern)
- **Request:** Remove all Pro code, Pro features, Pro locks and lock components, following the Animated Text Block approach, and keep every free feature and old design exactly the same.
- **PHP:**
  - `plugin.php`: lite SDK only, `is_premium => false`, `@fs_premium_only` and `SSB_HAS_FRMS` removed, no LicenseActivation or utility requires.
  - `inc/Init.php`: registers only services and service (no FREE_BLOCKS, ssbBlocks or ssb-pro-blocks).
  - `inc/Enqueue.php`: `SSB_BLOCK_DATA` removed.
  - `inc/RestAPI.php`: only `ssbSaveUninstallOption` remains (ssbGetBlocks, ssbPremiumChecker and the ssbUtils setting removed).
  - `inc/AdminMenu.php`: data-info is now version, adminUrl, deleteDataOnUninstall and uninstallNonce.
  - `inc/ShortCode.php`: CPT template is always `services`.
  - `class-services-section-promo-banner.php`: `is_pro_active()` only checks whether the Pro plugin is active.
- **Deleted:**
  - `includes/LicenseActivation.php`, `includes/utility/`, `vendor/freemius/`
  - `src/blocks/{centered-circle,elegant-cards,feature-spotlight,glow-cards,layered-cards,minimal-features,ribbon-cards,vertical-timeline,parent}`, `src/blocks/index.js`
  - `src/utils/blocks.js`, `src/utils/blockIcons.js`, `src/bplugins-admin/utils/blocks.js`, `src/bplugins-admin/hooks/`
- **JS:**
  - services and service `Settings.js`: BControlPro, SelectControlPro, AboutProModal and isPremium removed. Locked controls replaced by `AdvertiseCard` (`…ssb_demo_page#/pricing`). The layout select offers default and layout1 plus the current layout.
  - Both `Edit.js` files: `usePremiumInEditor` removed.
  - `utils/options.js`: `servicesTemplates` removed.
  - `utils/data.js`: layout2–8 presets removed from `handleLayoutAttributes`.
  - `utils/themes.js`: `isPro` keys removed (all 9 templates kept).
  - `services/block.json`: `wp-api` removed from editorScript.
  - Dashboard `App.js` and `Layout.js`: Blocks and Activation routes removed, no premium filters. `utils/data.js` dashboardInfo trimmed.
- **Kept for old users:**
  - every block.json attribute, Style.js output and layout2–8 markup and SCSS
  - all toolbar templates and layout-specific free controls
  - Deal, banner, CPT, shortcode and ClipBoard
- **Build:** `npm run build` (production). `build/blocks` = services and service only. PHP lint clean.
- **Verification (Playwright, before and after on the Local site):**
  - Frontend DOM and computed styles are identical for 23 fixtures.
  - In the editor, all blocks are valid and none are dirty.
  - Interactions behave the same.
  - The only differences are the expected inspector, dashboard and selector ones.
  - The 502 console errors are gone.
  - The Settings toggle, CPT, shortcode and list column work.
  - Test fixtures, the session and the option were cleaned up afterwards.
- **Docs updated:**
  - 01, 02, 03, 04, 05 (now a "removed" note), 06, 07, 08, 09, 10 (Resolved section), 11, 12 (applied decisions and verification)
  - README, CLAUDE.md

## 2026-12-05: Free-edition reference from Animated Text Block
- **Request:** Explore `../animated-text-block` (a free-only plugin) to learn how its Pro code was cleaned out, and save the findings here.
- **Findings:**
  - ATB is a separate free codebase that uses only freemius-lite and has `is_premium=false`.
  - It has no runtime premium checks. Pro controls are replaced with `AdvertiseCard`, and Pro themes are dropped from the selects and renderers.
  - Pro attributes and CSS are left in for backward compatibility.
  - There is no Activation route, and `uninstall.php` keeps the data if the Pro plugin is installed.
  - Its git history starts already clean, so the recipe was reconstructed from the code.
- **Docs added:** `docs/12-free-edition-reference-atb.md`. **Docs updated:** `README.md` (index), `CLAUDE.md`.
- **No source code changed** in either plugin. The ATB release zips were extracted only into the session scratchpad for comparison.

## 2026-12-05: Knowledge base created
- Explored the whole plugin (v1.4.8) and wrote `.claude/` documentation: CLAUDE.md, README.md and docs/01–11.
- **No source code was changed.**
- Repo state at exploration time: a single git commit (`7256aed first commit`). `build/` was modified locally by a
  **development build** (`wp-scripts start`): bundles are unminified and `*.map` files are untracked. See docs/09 and docs/10.
