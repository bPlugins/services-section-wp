# 01 — Overview

> **Free-only codebase since 2026-12-05.** All Pro code (8 Pro blocks, selector block, licence checks, Pro-locked controls,
> licence activation and the dashboard Blocks page) was removed, following the Animated Text Block pattern (docs/12).
> Old content keeps rendering exactly as before. See CHANGELOG.

## Identity
| Field | Value |
|---|---|
| Plugin name | Services Section - Block |
| Folder | `services-section/` (main file `plugin.php`) |
| Version | 1.5.1 (`plugin.php` header, `SERVICES_SECTION_VERSION`, readme Stable tag) |
| Author | bPlugins (package.json author: Wasek Bellah) |
| Text domain | `services-section` |
| Requires | WP 6.5+, PHP 7.4+; tested up to 7.2 |
| Licensing | None. Freemius-lite SDK removed 2026-12-06. The Pricing/Feature Comparison buy buttons open the Freemius Checkout for product `18628` (ids in `src/bplugins-admin/utils/data.js`) |
| Docs URL | https://bblockswp.com/docs/services-section-block |
| Product URL | https://bplugins.com/products/services-section/ |

## What it does
Adds a Gutenberg block that presents a business's services as a grid of cards, plus a reusable-shortcode system and an admin dashboard.

## Blocks
| Block name | Title | Type |
|---|---|---|
| `services-section/services` | Services Section | Parent grid (InnerBlocks) |
| `services-section/service` | Service | Child of `services` only |

Both blocks live in the custom inserter category **"Services Section"** (`services-section`), placed at the top of the list.

Removed blocks (no longer registered): `services-section/services-selector` and the 8 Pro blocks (centered-circle, elegant-cards,
feature-spotlight, glow-cards, layered-cards, minimal-features, ribbon-cards, vertical-timeline). They belong to the separate
Pro plugin now. In the editor, a saved instance shows the core "doesn't include support" notice; on the frontend it outputs nothing.
On a free site this output is the same as before the cleanup, because these blocks were never registered for free users.

## Free features
- Services Section block. The "Choose a Layout" select offers `default` and `layout1` (plus the current layout if it is another one).
- **All 9 toolbar templates** (BplBlockPreview: Default, Layout-1 … Layout-8) are available. They applied for free users before the cleanup too,
  because `BplBlockPreview` ignored `isPro`. So layouts 2–8 remain fully supported: markup, CSS and layout-specific free controls.
- Columns per device, background, item min-height, alignment, Link In, icon library (Font Awesome 6.7.2) or uploaded image icon,
  colours, link URL, layout-specific free controls (layout3 circle size and bg, layout4 after-background, layout5/6 content-box bg, layout8 border-div colour).
- Shortcode CPT.

## Pro upsell (no locked controls any more)
Every former Pro control was removed from the inspector and replaced by bpl-tools `<AdvertiseCard planLink="…services_section_demo_page#/pricing" />`
at the end of the affected panel. **Attributes that Pro controls used to set are still in block.json and still rendered by Style.js**,
so any value already saved (for example by a former Pro user, or a template) keeps working. It just cannot be edited in the inspector.

## User-facing surfaces
1. **Block editor:** the two blocks, their inspector panels and toolbar controls.
2. **Frontend:** server-rendered wrappers hydrated by React.
3. **Admin menu "Services Section"** (CPT `services_section`, dashicons-portfolio):
   - All posts list with a **ShortCode** column (click to copy).
   - **Help & Demos** (`services_section_demo_page`): React dashboard with Welcome, Demos, Pricing, Feature Comparison and Settings. Pricing and Feature Comparison use bundled plan data. There has been no Our Plugins page since 2026-12-10.
4. **Plugins screen:** "Help & Demos" and "Upgrade to Pro" action links.
