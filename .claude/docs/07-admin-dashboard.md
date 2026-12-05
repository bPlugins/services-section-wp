# 07 — Admin dashboard, Deal page, promo banner

## Entry and mounting (src/bplugins-admin/dashboard.js → build/admin-dashboard.js)
Enqueued only on `services_section_page_ssb_demo_page` and `services_section_page_services-section-deal` (SSB\Enqueue).
`mount(id, render)` reads `data-info` JSON from the container, renders with `createRoot`, then removes the attribute. It skips a missing container.
- `#ssbCurrentBplDashboard` → `<App {...dashboardInfo(info)} />`
- `#ssbDeal` → `<DealPage {...dealPageInfo(info)} />` (bpl-tools/Admin/DealPage)

## App routes (Components/App.js, react-router HashRouter)
| Route | Component (bpl-tools/Admin/*) |
|---|---|
| `/`, `/welcome` | Welcome (+ `welcomeInfo(adminUrl)`) |
| `/demos` | Demos (`demoInfo`) |
| `/pricing` | Pricing (`pricingInfo`) |
| `/feature-comparison` | FeatureCompare (plans free/pro) |
| `/our-plugins` | OurPlugins (not in the nav) |
| `/settings` | Settings with `ajaxAction='ssbSaveUninstallOption'` |
| `*` | redirect to `/welcome` (old `#/blocks` and `#/activation` links land here) |

`Layout.js` renders bpl-tools `Header` and a static nav: Welcome, Demos, Pricing, Feature Comparison, Settings. No `isPremium`/`hasPro` filtering.

Removed on 2026-12-05: the Blocks route (enable/disable grid, `utils/blocks.js`, `hooks/useBlocksSettings.js`, `ssbGetBlocks` AJAX)
and the Activation route (licence key UI, `LicenseActivation.php`). The free plugin has only 2 blocks, which belong together, so there is nothing to toggle.

## Data (src/bplugins-admin/utils/data.js)
- `dashboardInfo(info)` destructures `{ version, adminUrl, deleteDataOnUninstall, uninstallNonce }`. name `'Services Section'`,
  displayName `'Services Section Block - Showcase Service Details in Grid or Columns'` (no " Pro" suffix), slug, media, links, freemius config, uninstall props.
- `welcomeInfo(adminUrl)`, `demoInfo` (demo cards, still listing Pro block demos as marketing), `pricingInfo`, `dealPageInfo(info)`.
- The release-notes text inside data.js still mentions LicenseActivation (history, left as is).

## CPT list helper (src/bplugins-admin/post.js → build/admin-post.js)
Defines `window.copyBPlAdminShortcode`. post.scss styles the ShortCode column input and tooltip.

## Settings page
bpl-tools `Admin/Settings`: the "delete data on uninstall" toggle opens a confirm dialog (type `DELETE`), then posts
`ssbSaveUninstallOption`. Verified working after the cleanup (on, persists after reload, off again).

## Deal page and promo banner
See docs/03 (`SSB\Deal`, `SSB_PromoBanner`). Both turn off automatically after **2026-12-07 23:59:59 UTC**. The banner and the
"Upgrade to Pro" link hide when the Pro plugin is active. To run a future sale, edit the constants in `includes/admin/Deal.php` and the copy in `dealPageInfo` and the banner.
