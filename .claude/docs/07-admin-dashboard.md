# 07 — Admin dashboard

## Entry and mounting (src/bplugins-admin/dashboard.js → build/admin-dashboard.js)
Enqueued only on `services_section_page_services_section_demo_page` (ServicesSection\Enqueue).
`mount(id, render)` reads `data-info` JSON from the container, renders with `createRoot`, then removes the attribute. It skips a missing container.
- `#ssbCurrentBplDashboard` → `<App {...dashboardInfo(info)} />`

## App routes (Components/App.js, react-router HashRouter)
| Route | Component (bpl-tools/Admin/*) |
|---|---|
| `/`, `/welcome` | Welcome (+ `welcomeInfo(adminUrl)`) |
| `/demos` | Demos (`demoInfo`); since 2026-12-07 each card is a new-tab link to bblockswp.com, no iframe |
| `/pricing` | Pricing (`pricingInfo`) |
| `/feature-comparison` | FeatureCompare (plans free/pro) |
| `*` | redirect to `/welcome` (old `#/blocks`, `#/activation`, `#/our-plugins` and, since 2026-12-10, `#/settings` links land here) |

**WordPress.org review fixes (2026-12-10):**
- **No request to api.bplugins.com.** bpl-tools Pricing and FeatureCompare fetch the product data when they mount. `webpack/BundledProductLoader.js` (pre-loader for `bpl-tools/Admin/(Pricing|FeatureCompare)/index.js`) replaces that one `fetch()` with `src/bplugins-admin/utils/bundledProduct.js`. The helper returns `src/bplugins-admin/utils/product-18628.json` in the shape of a fetch Response; the JSON holds only `id`, `slug`, `title` and `plans` from the API response of 2026-12-10. The pages look the same. The build fails if a component no longer has exactly one such fetch. To update the prices, replace the plans in the JSON and rebuild. The buy buttons are still plain links to checkout.freemius.com (new tab).
- **Feature lists follow readme.txt (2026-12-10, RDM-1).** Pricing, Feature Comparison and the Welcome "Pro" box all show feature lists, and each one must match the readme.
  - `product-18628.json` Free plan = the readme's "Free Features" list (9 rows).
  - The Pro plan = those 9 rows plus the readme's "Services Section Pro" list (5 Pro-only rows: 8 extra blocks; advanced styling for the Services Section block: spacing, borders, shadows, typography; show/hide icon, title, description; open links in a new tab; Layout 4 sliding direction).
  - `data.js` `proFeatures` = the same 5 Pro items.
  - Never mark as Pro something the free block already has (for example the Layout 8 border layer and its colour, the icon border, layouts, linking).
  - When the readme lists change, change all three places and run `npm run build`.
- **No "Our Plugins" page.** It installed and activated other plugins through `/wp/v2/plugins`, which WordPress.org does not allow. The route and import are removed from `App.js`, and `displayOurPlugins: false` in `utils/data.js` hides the header button. The OurPlugins code and CSS are no longer in the build.

`Layout.js` renders bpl-tools `Header` and a static nav: Welcome, Demos, Pricing, Feature Comparison (names translatable since 2026-12-09; Settings removed 2026-12-10). No `isPremium`/`hasPro` filtering; `webpack/FreeEditionLoader.js` turns the never-passed `isPremium` prop of bpl-tools Header, Demos, Overview, Welcome and Welcome/Overview into `false` at build time, so the Pro-edition branches are not in the build (same UI). Demos: the 8 Pro-only block demos are titled "… (Pro)"; the unused `type: 'iframe'` keys and the commented remote media URLs were removed from `utils/data.js` (2026-12-09).

Removed on 2026-12-05: the Blocks route (enable/disable grid, `utils/blocks.js`, `hooks/useBlocksSettings.js`, `ssbGetBlocks` AJAX)
and the Activation route (licence key UI, `LicenseActivation.php`). The free plugin has only 2 blocks, which belong together, so there is nothing to toggle.

## Data (src/bplugins-admin/utils/data.js)
- `dashboardInfo(info)` destructures `{ version, adminUrl, pluginUrl }` (`pluginUrl` = `SERVICES_SECTION_DIR_URL`, added 2026-12-06). `media.logo` = `${pluginUrl}assets/images/logo.png`, `media.thumbnail` = `${pluginUrl}assets/images/services-section.svg` (bundled copies of exactly what Chromium received from ps.w.org: icon-128x128.png is the 2021 "Our Services" 256×256 PNG, 19,087 bytes (curl gets a newer file from the CDN, so do not re-download it with curl), and icon.svg rev 3623350; the unused remote `banner` was dropped). name `'Services Section'`,
  displayName `'Services Section Block - Showcase Service Details in Grid or Columns'` (no " Pro" suffix), slug, media, links, freemius config.
- `welcomeInfo(adminUrl)`, `demoInfo` (demo cards, still listing Pro block demos as marketing), `pricingInfo(pluginUrl)` (a function since 2026-12-06; its `logo` is the bundled `assets/images/logo.png`; `App.js` passes `pluginUrl`).
- The release-notes text inside data.js still mentions LicenseActivation (history, left as is).

## CPT list helper (src/bplugins-admin/post.js → build/admin-post.js)
Delegated click listener that copies the shortcode of `#services-section-shortcode-<id>` (no global function since 2026-12-09). post.scss styles the ShortCode column input and tooltip.

## Settings page — removed 2026-12-10
The bpl-tools `Admin/Settings` page ("Delete data on uninstall" toggle) is no longer imported, together with `uninstall.php` and `inc/Ajax.php` (user's request). Its code and CSS are not in the build.

## Deal page and promo banner
Removed on 2026-12-06 (see docs/03 and CHANGELOG).
