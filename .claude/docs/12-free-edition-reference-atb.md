# 12 — Free-edition reference: how Animated Text Block (ATB) ships free-only code

Explored on 2026-12-05. Reference plugin: `../animated-text-block/` (v1.2.9, slug `animated-text-block`, Freemius id 17879).
ATB has its own knowledge base at `../animated-text-block/.claude/`. This doc only covers **how its code is "free-only"**, and what the same approach would mean for Services Section (SSB).
**Nothing in either plugin was changed** while writing this.

---

## 1. Key finding: two separate codebases, not one gated codebase
| | ATB (reference) | SSB (this plugin, today) |
|---|---|---|
| Model | **Separate free plugin.** Pro is another plugin, `animated-text-block-pro`. | **One codebase for both editions.** Runtime `ssbIsPremium()` checks, with Freemius `@fs_premium_only` / `@fs_free_only` stripping at deploy time. |
| Main-file Freemius tag | `@fs_free_only, /vendor/freemius-lite` only | `@fs_premium_only /vendor/freemius, /includes/LicenseActivation.php` **and** `@fs_free_only /vendor/freemius-lite` |
| SDK shipped | `vendor/freemius-lite/` only | both `vendor/freemius/` and `vendor/freemius-lite/` |
| `is_premium` in config | `false` | `true` |
| Trial | 7 days, `is_require_payment => false` | 7 days, `is_require_payment => true` |
| Premium check | none in the plugin's own code (only `Deal::isActive()` calls `atb_fs()->can_use_premium_code()`, which the lite SDK provides) | `ssbIsPremium()` used in PHP + `usePremiumInEditor` in JS |
| Both active at once | `atb_fs()->set_basename(true, __FILE__)` (the Freemius standard). If `atb_fs` exists, this copy stops loading. | same mechanism (`ss_fs()->set_basename`) |

**Git history:** ATB's very first commit (`1a707a9 first commit`) is already free-only, with no Pro code, so the actual removal happened **before** the repo was created and no diff exists.
The two release zips in ATB (`animated-text-block.zip`, `animated-text-block(old).zip`) are both free builds with no `src`, so they show no Pro removal either.
The cleaning "recipe" below is reconstructed from what is in the code and what is missing from it.

---

## 2. The cleaning recipe (what ATB did, layer by layer)

### 2.1 PHP bootstrap (`plugin.php`)
- Only the lite SDK: `require_once vendor/freemius-lite/start.php` → `fs_lite_dynamic_init($config)`. There is no `file_exists(vendor/freemius)` switch, no `HAS_FRMS` constant, and no licence-activation class.
- Config: `'is_premium' => false`, `'premium_slug' => 'animated-text-block-pro'`, `'has_premium_version' => true`, `'has_paid_plans' => true`.
- There is no premium helper function such as `atbIsPremium()`, no premium-checker AJAX action, and no REST setting holding a nonce for it.
- There is no anti-tamper "plugin editor restriction" (SSB has one in `utility/functions.php`).
- Dashboard container `data-info` = `version, licenseActiveNonce, adminUrl, deleteDataOnUninstall, uninstallNonce`. **No `isPremium` and no `hasPro`.** `licenseActiveNonce` is still passed, but no route uses it any more.
- Action links: a BFCM deal link while the sale is on, otherwise an "Upgrade to Pro" link. There is no "is Pro active" branch.
- Shortcode handler **checks the post type** (`'animated-text-block' !== $post->post_type` → '') and also honours `read_post` restrictions (`canReadPublishedPost`).

### 2.2 Block editor: Pro controls are replaced, not locked
- **Every Pro control was deleted** from `Settings.js` and replaced in place with a static upsell card:
  ```jsx
  import { AdvertiseCard } from '../../../../../bpl-tools/ProControls';
  <AdvertiseCard planLink="/wp-admin/edit.php?post_type=animated-text-block&page=atb_demo_page#/pricing" />
  ```
  There are about 22 occurrences. Where a Pro panel used to be, an empty `PanelBody` titled "Animation Control" now wraps only the card.
- `AdvertiseCard` (`bpl-tools/ProControls/AdvertiseCard`) renders a "Recommended / Go for Pro Plan / Get Pro Access" box. With `isPremium` it would show a support box instead, but ATB never passes that prop.
- **SSB contrast:** SSB keeps the real Pro controls and wraps them in `BControlPro` / `SelectControlPro`, which open `AboutProModal` when a free user clicks them. In the free editor, ATB does not import `BControlPro`, `SelectControlPro`, `AboutProModal` or `usePremiumInEditor`.
- The ProModal was archived: the import and JSX are commented out in `Settings.js`, and the component is zipped in `src/utils/proModal.zip`, which is never imported.

### 2.3 Pro themes and styles
- The theme select (`itemOption`) lists only the free themes: `default`, `type2`, `type3`, `type4`.
- Both renderers, `Backend/Edit.js` `SwitchTheme` and `Frontend/Themes/ThemeSwitch.js`, only have cases for the free themes. **Anything else returns `null`.** Content saved with a Pro theme therefore renders empty in the free plugin, with no fallback.
- The Pro theme components were removed from `src/`. There are no files for type1 or type5–type10.

### 2.4 What was intentionally (or lazily) left in
These Pro remnants are harmless, but they are dead weight:
| Remnant | Where | Why it was likely kept |
|---|---|---|
| Pro attributes (the `gsapAnimation` object: animationSpeed, perspectiveDepth, textShadow, typingSpeed, animateType …) | `src/block.json` | **Backward compatibility.** Posts saved by Pro keep valid attributes, so blocks are not reported as invalid. |
| Pro theme presets `type1`, `type5`… | `src/utils/config.js` `themeSwitch()` | not cleaned |
| Pro theme CSS `&.type1`, `type5`–`type10` | `src/style.scss`, `Components/Common/Style.js` | not cleaned (adds bundle size) |
| Conditions that mention `type5`…`type10` | `Settings.js` prefix/suffix/content blocks | not cleaned |
| `proFeatures`, `animateTypeOptions` lists | `src/utils/options.js` | not cleaned |
| Dead destructuring of Pro values and `alert*` states | `Settings.js` | not cleaned |
| Pro changelog lines | `readme.txt`, `dashboard/utils/data.js` | marketing (they show what Pro adds) |

### 2.5 Admin dashboard (`dashboard/App.js`, `Layout/Layout.js`)
- Routes: Welcome, Demos, **Pricing (always)**, **Feature Comparison (always)**, Our Plugins, Settings.
- **Removed:** the Activation route (licence key) and any `isPremium`/`hasPro` filtering of routes or nav. There is no Blocks toggle page, since ATB has one block.
- The nav array is a static list with no filters.

### 2.6 Uninstall (`uninstall.php`, added 2026-12-05)
- Sends the lite SDK uninstall event (opted-in sites only, wrapped in `try/catch`).
- Deletes data only when `atbDeleteDataOnUninstall` is on: CPT posts in every status, own options, and only this plugin's entries inside the shared `fs_lite_accounts`. It is multisite-aware.
- **It keeps all data when the Pro plugin folder exists** (`WP_PLUGIN_DIR . '/animated-text-block-pro/plugin.php'`), because Pro uses the same CPT and options.

### 2.7 Deal page and promo banner
- `ATB\Admin\Deal::isActive()` = sale not ended **and** `!atb_fs()->can_use_premium_code()`. The banner's `should_skip()` relies only on that check. There is no separate `is_pro_active()` that looks for installed Pro plugins (SSB has one).

### 2.8 Build and WordPress.org compliance extras (done in ATB on 2026-12-05)
- `webpack.config.js`: `TerserPlugin({ extractComments:false, comments:/@license|@preserve|^!/i })`, so no `*.LICENSE.txt` files are produced. A `pre` loader, `build-tools/strip-global-editor-css.js`, drops 3 unscoped editor-wide rules from `bpl-tools/Components/style.scss` for this build only.
- Production `npm run build` committed. Plugin Check: 0 errors and 0 warnings.
- readme: `== Source Code ==` (GitHub repos for the plugin, bpl-tools and freemius-lite, plus build steps) and `== Third-Party Libraries ==`.
- No external asset URLs: the banner icon is local (`assets/images/icon.svg`) and the font is local.
- `Requires at least: 6.5` and `Requires PHP: 7.1` appear in both the header and the readme. A PHP < 7.1 guard shows an admin notice. ABSPATH guards are in every PHP file, including `render.php` and the SDK.

---

## 3. What applying the ATB recipe to SSB would involve (checklist only, NOT done)
This assumes SSB is split into a free plugin plus a separate `services-section-pro`.
Several items are **product decisions for the user** (marked ❓).

### PHP
| File | ATB-style change |
|---|---|
| `plugin.php` | Keep only `@fs_free_only, /vendor/freemius-lite`. Always use `fs_lite_dynamic_init`. Set `is_premium => false`. Drop `SSB_HAS_FRMS` and the `LicenseActivation` require. ❓ trial `is_require_payment`. |
| `vendor/freemius/`, `includes/LicenseActivation.php` | delete (premium-only) |
| `includes/utility/functions.php` | remove `ssbIsPremium()` (or hard-return false) and the plugin-editor restriction |
| `inc/Init.php` | register only `services` + `service`. Drop the `ssb-pro-blocks` handle and the Pro branch. ❓ keep `ssbBlocks` disabling at all (ATB has no toggles) |
| `inc/ShortCode.php` | template always `services-section/services`. Add the post-type check (ATB does this). |
| `inc/Enqueue.php` | drop `isPremium` from `SSB_BLOCK_DATA` (or drop `SSB_BLOCK_DATA` if toggles go) |
| `inc/RestAPI.php` | remove `ssbPremiumChecker` and the `ssbUtils` setting. ❓ `ssbGetBlocks` |
| `inc/AdminMenu.php` | `data-info` without `isPremium`, `hasPro` (and `action`/`nonce` if Blocks goes) |
| `class-services-section-promo-banner.php` | could rely on `Deal::isActive()` only, as ATB does |
| new `uninstall.php` | ATB pattern; keep the data if `services-section-pro/plugin.php` exists. Fixes docs/10 #1. |

### JS / blocks
| File | ATB-style change |
|---|---|
| `src/blocks/<8 pro blocks>/`, `src/blocks/index.js`, `src/blocks/parent/` | delete (the selector is only used as the Pro template) |
| `src/utils/blocks.js`, `blockIcons.js`, `options.js` `servicesTemplates` | trim to Services only |
| `services/.../Settings.js` | Replace every `BControlPro`/`SelectControlPro` Pro control with `<AdvertiseCard planLink=".../edit.php?post_type=services_section&page=ssb_demo_page#/pricing" />`. Limit the layout select to `default`/`layout1`. Remove `usePremiumInEditor`, `AboutProModal`, and the Pro templates in `themes.js` (or keep them as locked previews ❓). |
| `service/.../Settings.js` | same treatment (Open in New Tab, contentBox padding/border, cardData radius, circle border/opacity …) |
| `service` `LayoutSwitch` (Backend + Frontend) | ATB would keep only the free cases. ❓ For layout2–8 content, return `null` like ATB, or fall back to Default (safer for users who downgrade). |
| `block.json` (services/service) | **keep** all attributes, including Pro ones, as ATB does, so saved content stays valid |
| `custom_css/_layout2..8.scss`, Pro branches in Style.js | ATB left these in; removing them is optional cleanup |
| `bplugins-admin/Components/App.js`, `Layout.js` | Remove the Activation (and ❓ Blocks) routes. Pricing and Feature Comparison always shown. No `isPremium`/`hasPro` filters. |

### Build / release
- Copy ATB's `webpack.config.js` Terser setup and (optionally) the `strip-global-editor-css` pre-loader.
- `npm run build` (production), add readme `Source Code` / `Third-Party Libraries`, check that both header and readme have `Requires at least` / `Requires PHP`, then run Plugin Check.

### Main difference to keep in mind
In SSB, free users currently **see the Pro controls (locked)** and Pro layouts are **visible but gated**. ATB's free users see only upsell cards and no Pro code. Switching to the ATB model changes the free UX and is a product decision, not a refactor.

---

## Applied to SSB on 2026-12-05 (decisions taken)
The recipe above was applied. Decisions for the ❓ items:
| ❓ item | Decision | Why |
|---|---|---|
| Trial `is_require_payment` | Unchanged (config kept as is) | Not a code-cleanliness issue; Freemius side. |
| Keep `ssbBlocks` disabling | **Removed** (Init registers both blocks always; dashboard Blocks page, `ssbGetBlocks`, `useBlocksSettings` deleted) | Only 2 blocks remain and they depend on each other. |
| `ssbGetBlocks` | Removed | As above. |
| Pro templates in `themes.js` | **Kept all 9**, only the `isPro` keys removed | `BplBlockPreview` ignored `isPro`, so free users could already apply them. Removing would change free behaviour. |
| `service` LayoutSwitch layout2–8 | **Kept** (markup, SCSS, Style.js, layout-specific free controls) | Templates produce these layouts for free users; old designs must render identically. |
| Layout select | `default`, `layout1` + the block's current layout | Free selectable set unchanged; a template-applied layout still shows correctly. |
| `handleLayoutAttributes` | layout2–8 presets removed | Unreachable now (cannot be selected). |
| Activation / Blocks routes | Removed; `*` redirects old links to Welcome | ATB pattern. |
| `is_pro_active()` | Only checks whether the Pro plugin is active | No licence API in the free plugin. |
| Selector block (`parent`) | Removed | It was only used as the premium CPT template; it stored and rendered nothing. |
| Pro attributes in block.json + Style.js | **Kept** | Backward compatibility (ATB rule). |
| `immer` in package.json | Left (unused) | Avoid unrelated lockfile churn. |

### How it was verified
Playwright against the Local site, with 23 fixture posts (defaults, all 9 templates, custom free values, saved Pro values on every
layout, layout4 directions, layout8 border-div, layout3/5/6 Pro values, links, Pro blocks + selector, CPT, shortcode). Baseline captured
**before** with the real free setup (`vendor/freemius` absent), then **after**:
- Frontend DOM + computed styles at 400/1440px: **identical** for all fixtures (the only screenshot diff was the theme's auto page-list nav, caused by a new test page).
- Editor: every block valid, not dirty, same content; interactions (layout change, Min Height, Columns, Link In, Upload Icon, template apply, save + reload) identical.
  Expected differences only: inspector (Pro controls → AdvertiseCard, layout list), selector block now "unsupported", dashboard nav without Blocks.
- Console: the 27 `502` errors from the old premium check requests disappeared; other warnings unchanged.
- Dashboard routes, Settings uninstall toggle (AJAX 200, persists), CPT new post template + ClipBoard, admin list column, shortcode: OK.
