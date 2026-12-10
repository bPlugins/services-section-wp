# 10 — Known issues, risks and tech debt

Found during exploration on 2026-12-05. Items that the Pro cleanup (same day) fixed or made obsolete were moved to **Resolved**; numbering is kept. Severity: 🔴 high · 🟠 medium · 🟡 low.
"Verify" means the finding comes from reading the code and should be confirmed in a running site.

## Functional
33. 🟡 **A raw control character (e.g. a tab) in a service title or description stops that card from rendering on the frontend** (found 2026-12-10). The `data-attributes` JSON then contains the raw character and the card stays empty, with no console error (cause not confirmed; most likely the JSON parse fails). Reproduced with a title saved through `wp_insert_post` with `&#x09;`, which kses turned into a real tab. Present in the 1.5.0 build too (tested by swapping `build/blocks/service/view.js` back), so it is not a 1.5.1 regression. Normal editor input is unlikely to contain it. Possible fix: escape control characters when printing `data-attributes`, or parse inside try/catch and strip them.
5. 🟡 **Fragile hydration order in service/view.js.** It `JSON.parse`s the parent's `data-attributes` *outside* the try/catch. services/view.js
   removes that attribute after mounting. This works only because the child script's DOMContentLoaded listener is registered first. If the order flips, all items crash.
7. 🟡 **`circleBefore` default is malformed** in `service/block.json`: `bg`, `opacity`, `hovOpacity` and `border` sit outside `default`, so the stored default is only `{width,height}`. JS fallbacks hide this only while the attribute is undefined.
8. 🟡 **CSS "false" output.** Template literals such as `${showBorderDiv && \`background…\`}` and `${layout==='layout6' && …}` print the text `false` into the CSS. Browsers drop the invalid declaration, but the output is noisy. Files: services and service `Components/Common/Style.js`.
12. 🟡 **Changing a layout overwrites custom styling** of the parent and all children (`handleLayoutAttributes`). This is documented in the help text, but the loss cannot be undone apart from Ctrl+Z.
14. 🟡 **The frontend depends on JS.** All content is client-rendered from JSON, so there is no content without JS and SEO relies on crawler JS rendering.
32. 🟠 **Free + Pro both active (allowed since 2026-12-09, Pro guard removed).** Tested with a stand-in Pro built from commit 7256aed (1.4.8 premium code with Freemius), because the real Pro plugin was not available. Check again with the real Pro. Findings:
    - `services-section-pro` loads first (alphabetical order), so Pro's `services-section/services` and `services-section/service` blocks win. The free plugin's registration of the same names is refused: 2 PHP notices ("Block type … is already registered") on every request while WP_DEBUG is on. The frontend and editor then run Pro's code and assets, not the free fixes (bundled hover image, `safeInlineHTML`, the bundled Font Awesome 7.3.1).
    - `AdminMenu::redirectLegacyDemoPage()` (free) redirects `page=ssb_demo_page` to `services_section_demo_page`. If Pro still uses `ssb_demo_page`, Pro's Help & Demos page cannot be opened (302 to the free page). The menu shows two "Help & Demos" items.
    - The `services_section` post type is registered twice (the free plugin's runs last and wins). The `[services_section]` shortcode is the free plugin's (`ServicesSection\Shortcode`).
    - No fatal error and no function, class or constant name clash: Pro uses `SSB_*`, `ss_fs` and the `SSB` namespace, while free uses `SERVICES_SECTION_*` and `ServicesSection`.

## Security and hardening

## i18n / text
20. 🟡 Script translations are registered only for the editor script. The views and the dashboard are not translatable through JSON.
21. 🟡 Some hard-coded English strings remain (ClipBoard text, the "Upload Icon?" label). The CustomColumn strings were fixed in 1.5.0.
22. 🟡 Demo URL typo: `services-sectio-vertical-timeline-block` in `bplugins-admin/utils/data.js`.

## Build / repo
26. 🟡 `gulp` is a devDependency, but there is no gulpfile. (`gulp-freemius-deploy` was removed 2026-12-06.)
28. ✅ (fixed 2026-12-07: the version is always `'1.5.0'`) `SERVICES_SECTION_VERSION = time()` only when the host is exactly `localhost`; other local domains (e.g. `*.local`) get the static version.
30. 🟡 `service/block.json` `title`/`desc` have a `selector` but no `source` (the selectors are inert; the values are stored in the comment delimiter).

## Time-bound
31. ℹ️ (Gone: the BFCM deal page, promo banner and deal action link were removed on 2026-12-06.)

## Resolved
- **2026-12-06 — WordPress.org review-sheet fixes** (plan: `WPORG-SHEET-ISSUES-PLAN.md`, see CHANGELOG 2026-12-06):
  - **#11** (Shortcode renders any post ID) — fixed: a `services_section` post renders all its top-level blocks; any other post renders its first block only when that is `services-section/services`, else ''. Real uses give the same output as before.
  - Block CSS values are sanitised (`src/utils/cssSafe.js`): a saved value can no longer close the block's CSS rule. Valid values give byte-identical CSS.
  - The CPT has no `template_lock` any more; the editor allows other root blocks and the shortcode shows them.
  - The editor bundle no longer contains the unused Ace code editor (remote URL strings) or the `.labelPro` CSS rules.
  - `uninstall.php` without `WP_PLUGIN_DIR`; plugin header `Requires at least`/`Requires PHP`; the "Help & Demos" action link escaped and translatable; readme source/build section and Referer/Origin disclosure; `package.json` `files` so the zip includes `plugin.php`.
- **2026-12-06 — Black Friday Deal page and promo banner removed:** `includes/admin/Deal.php`, `includes/class-services-section-promo-banner.php`, the `#ssbDeal` mount and `dealPageInfo`; the action link is always "Upgrade to Pro". See CHANGELOG 2026-12-06.
- **2026-12-06 — Freemius-lite SDK removed:** `vendor/freemius-lite`, `ss_fs()`, the opt-in screen/notice/telemetry, the SDK parts of `uninstall.php`, the readme opt-in section, the `freemius` contributor and `gulp-freemius-deploy`. See CHANGELOG 2026-12-06.
- **#2** (Pro controls stay locked…) — 2026-12-05. Obsolete: `usePremiumInEditor` and all Pro-locked controls were removed.
- **#3** (Services/Service may be registered twice…) — 2026-12-05. Fixed: `src/blocks/index.js` and the `ssb-pro-blocks` bundle were deleted.
- **#4** (Disabling a block breaks existing content.…) — 2026-12-05. Obsolete: block enable/disable (`ssbBlocks`, dashboard Blocks page) was removed.
- **#6** (Enable Link always shows as on…) — 2026-12-05. Obsolete: the Enable Link control was removed.
- **#9** (`options.hideOn` has no UI…) — 2026-12-05. Obsolete: the Pro blocks were removed.
- **#10** (About Pro modal link…) — 2026-12-05. Fixed: the AboutProModal was removed; AdvertiseCard links use `#/pricing`.
- **#13** (Responsive breakpoint mismatch.…) — 2026-12-05. Obsolete: only the 768/576px blocks remain.
- **#15** (Raw SVG icon injection.…) — 2026-12-05. Obsolete: the Pro blocks were removed from this plugin (the issue may still exist in the Pro plugin).
- **#16** (`minimal-features` uses…) — 2026-12-05. Obsolete: Pro block removed (check the Pro plugin).
- **#17** (`ssbPremiumChecker` is registered…) — 2026-12-05. Fixed: the endpoint was removed.
- **#23** (Section heading typo in Feature Spotlight…) — 2026-12-05. Obsolete: Pro block removed.
- **#24** (`build/` contains a development build…) — 2026-12-05. Fixed in 1.5.0: the webpack config now keeps the production minimizer, and `build/` was rebuilt with `npm run build` (no maps). The earlier "fixed" note was wrong: a running `npm start` watcher had rewritten build/.
- **#1** (Uninstall setting has no effect) — 2026-12-05. Fixed: `uninstall.php` (ATB pattern).
- **#18** (`extract()` in services/render.php) — 2026-12-05. Fixed.
- **#19** (post.js text domain) — 2026-12-05. Fixed.
- **#25** (Committed junk) — 2026-12-05. Fixed: files removed, `.gitignore` extended, `.distignore` added.
- **#27** (dashboard hard-coded deps) — 2026-12-05. Fixed: uses `admin-dashboard.asset.php`.
- **#29** (The `ssb_restrict_free_user_access` guard…) — 2026-12-05. Obsolete: `includes/utility/functions.php` was deleted.

## Introduced / accepted by the Pro cleanup (2026-12-05)
- ℹ️ Attributes that lost their control (gaps, paddings, borders, shadows, typography, show/hide, isLink, isOpenInNewTab, animationDirection,
  showBorderDiv, contentBox padding/border, cardData radius, circle border/opacity) keep their saved values and render, but cannot be edited any more.
- ℹ️ (Corrected) The layout labels in `src/utils/options.js` never had "- Pro". Since 1.5.0 all 9 layouts are selectable, with their original presets.

## Not fixed in the 1.5.0 review pass (see the fix report)
- Toolbar deprecation from bpl-tools `BplBlockPreview` (shared library).
- `__experimentalUnitControl` (no stable replacement).
- ~~bpl-tools api.bplugins.com pricing fetch~~: fixed on 2026-12-10, the plan data is bundled (docs/07).
- Legacy frontend Google font for old typography (kept for old designs, disclosed).
- ℹ️ Orphaned options `ssbBlocks`, `ssbUtils` may stay in existing databases (unused, harmless).
- ℹ️ `immer` is still in package.json although unused.
