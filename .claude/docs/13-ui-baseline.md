# 13 — UI / style / functionality baseline (recorded 2026-12-06)

**Rule this file serves:** a future fix must not change any existing style, behaviour or UI. Before you call a change
"no visual change", re-run the capture and compare it with this baseline (commands at the end).

Recorded read-only on http://close-plugins.local: WordPress 7.1.5, theme Twenty Twenty-Five, SSB **1.5.0** (the build in
`build/` at that time, untouched), logged-in admin via a temporary auth cookie for the editor/admin, logged out for the frontend.
Nothing was saved: the editor states come from unsaved auto-drafts (deleted afterwards).

## Files (`.claude/baseline/`)
| File | What |
|---|---|
| `baseline.json` | Machine-readable baseline: `editor` (default insert, 9 layouts, 9 templates, CPT editor), `frontend` (pages 121, 241 at 1440/768/375), `shortcode` (wp-cli `do_shortcode` output), `admin` (plugins row, CPT list, 5 dashboard routes). Per state: block attributes, DOM tree of the first card with ~60 computed properties per element (+ `::before/::after`), card rects, hover delta, inspector panels/controls, toolbar, console messages. |
| `capture.cjs` | Re-runnable capture: `node capture.cjs <outDir> <cookies.json>` (env `WP_SH`, `SECTIONS`, `SSB_BASE`, `PW`; see the header). |
| `compare.cjs` | `node compare.cjs <baselineDir> <newDir> [--pixels] [--tol=1]`: JSON diff (volatile ids normalised, rect tolerance) and optional pixel diff of every PNG. Exit 1 when something differs. |
| `*.png` | Screenshots: `editor-default(-hover)`, `editor-layout-<layout>(-hover)` ×9, `editor-template-<name>(-hover)` ×9, `editor-toolbar`, `editor-inspector-parent/child`, `editor-cpt-clipboard`, `front-<page>-<width>`, `front-<page>-1440-full/-hover`, `admin-plugins-row`, `admin-cpt-list`, `admin-dashboard-<route>`. |

## 1. Editor

### Inserting the block
`services-section/services` inserts with **3** `services-section/service` children (InnerBlocks template). Block card text:
"Services Section — Display your business services in a clean, responsive, and customizable section." Child card: "Service — Service item for services."

Default look (`editor-default.png`): 3 columns, white cards, radius 15px, shadow `0 0 20px rgba(0,0,0,.1)`, padding 50px, min-height 375px,
left aligned. Icon `fa-brands fa-wordpress` 70px black. Title "Service title" 23px / 400 / #222 (theme font Manrope). Description 16px / #333 / line-height 22.4px.
Round grey (#d2d2d2) arrow button `.link a` at the bottom-left edge (white svg). Children default `linkIn: "button"`, `link: "#"`.

### Block toolbar (parent)
`Services Section` (block switcher) · `Align` (wide/full) · `Align text` (textAlign) · 9 template buttons **Default, Layout-1 … Layout-8**
(`.bPl-previewBtn`, the current layout has `bPl-activeBtn`; hovering shows a BlockPreview popover; click replaces the whole block) · `Options`.

### Parent inspector (`services`)
| Panel | Control | Type | Default |
|---|---|---|---|
| Help | 4 tiles: Read Documentation, Contact Support, Rate Plugin, Other Plugins | links | — |
| Layout Settings (open) | Choose a Layout: | select, 9 options `default`=Default, `layout1`…`layout8`="Layout N" | `default`; help "Some settings will be change when you will change the layout." |
| | Columns: | Device buttons Desktop/Tablet/Mobile + range 1–6 + number | 3 (tablet 2, mobile 1) |
| | Background: | bpl Background popover | `#0000` |
| | AdvertiseCard | upsell card: "RECOMMENDED / Go for Pro Plan / Remove barriers and unlock premium features. / Get Pro Access" → `#/pricing` | — |
| Item Settings (closed) | Min Height: | UnitControl px/em | 375px |
| | Border Div Background | color, **only layout8** | `#21759b` |
| | Link In: | select. Options: Service Element/Title/Button for default+layout1, Service Element/Title for layout2–8 | see bug B1 |
| Advanced | Additional CSS class(es), Additional CSS | core | empty |

There is **no** "Elements Settings" panel and only **one** AdvertiseCard (Layout Settings). No column gap/padding/border/shadow/typography controls (values still render).

### Child inspector (`service`), panels per layout
| Panel / control | default | l1 | l2 | l3 | l4 | l5 | l6 | l7 | l8 |
|---|---|---|---|---|---|---|---|---|---|
| Service Settings: Background | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Service Settings: Hover Background | ✓ | ✓ | ✓ | – | – | – | ✓ | ✓ | ✓ |
| Service Settings: After Background | – | – | – | – | ✓ | – | – | – | – |
| Icon Settings: Upload Icon? (toggle, off), Select Icon (IconControl: search, size range 70 + Reset, Color Type Solid/Gradient, Icon Color), Icon Hover Color, Border | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Icon Settings: Icon Background, Icon Hover Background | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | – | ✓ | ✓ |
| Content Box Settings: Background | – | – | – | – | – | ✓ (contentBox) | ✓ (cardData) | – | – |
| Colors Settings: Title Color, Description Color | ✓ | ✓ | – | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Colors Settings: Title Hover Color, Description Hover Color | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Circle Before Settings: Width, Height (px/%/em), Background | – | – | – | ✓ | – | – | – | – | – |
| Link Settings: Link (text, `#`) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Link Settings: Icon Color, Background Color, Background Hover Color (only when the child `linkIn` = button) | ✓ | – | – | – | – | – | – | – | – |

With "Upload Icon?" on, Select Icon is replaced by a media upload + Icon Width (70px). No AdvertiseCard in the child inspector. Title and description are edited inline (RichText).

### Layouts (9) — editor preview after "Choose a Layout" (same look as the matching template)
Values from `baseline.json → editor.layouts.<layout>` (first card at 1440 wide editor, 3 columns, card ≈333px wide, 30px gap).
| Layout | DOM inside `.ssbService` | Look | Hover (after 1.1 s) |
|---|---|---|---|
| default | bgLayer, .icon>i, h3.title, p.description, .link>a>svg | white card, r15, shadow 0 0 20px .1, WP icon 70px #000, title 23/400 #222, grey round arrow button | lift −15px, bgLayer fades in (bundled `service-hover-bg.*.png` bottom-left), arrow button #d2d2d2 → #4527a4; frontend also shadow → `0 12px 20px -7px rgba(0,0,0,.2)` |
| layout1 | bgLayer, icon, title, desc (no button) | dark section bg #121212, transparent cards, gradient icon (#7f246b→#c70d2b, text-clip), 1px #777 bottom border under icon, title #fff, desc #777; children linkIn = title | no lift (transform stays none), icon colour → #7f246b; practically no visible change |
| layout2 | bgLayer, .icon (fills the card), .content(title, desc) | card #191229, centred, coins icon 70px #ffd800, title/desc transparent (hidden) | bg → transparent/#212824 layer, lift −15, icon shrinks to 80×80 at top, colour → #76c410, `.content` scales 0→1, title/desc → #fff |
| layout3 | .content(icon, title, desc), span.circle-before | card rgba(247,242,242,.59), icon box #ff4500 r5 70×70 with white laptop-code 30px, title 700, orange circle 150px (opacity .5, 6px #504f93 border) top-right | circle grows to fill card (opacity 1), lift −15, icon box → white with #ff4500 icon, title/desc → #fff |
| layout4 | icon, title, desc + `::after` overlay | white card, 5px #37473a left border, radius 0, shadow 0 0 10px #ccc, round #37473a icon 80px with white cubes 40px, title 600 | `::after` (#37473a) slides in from the left, lift −15, icon → white with #37473a glyph, text → #fff |
| layout5 | .contentBox(icon, title, desc) | centred, radius 150px, card bg `linear-gradient(transparent 65%, #fa5b0f 65%)`, content box #6a3434 with 15px #fa5b0f top border, java icon 50px white on #fa5b0f tab | scale 1.05, card gradient removed, shadow → `0 12px 20px -7px` |
| layout6 | bgLayer, .cardData(icon), .cardContent(title, desc) | card #249eff r20, inner dark (#282828) card, icon 140×140 #249eff corner tab with charging-station 60px, title 700 #fff, desc #f6f6f6 | lift −15, icon glyph → #fff on #249eff |
| layout7 | bgLayer, icon, title, desc | hexagon clip shape, bg rgba(156,214,166,.38), icon box rgba(93,187,109,.65) r10, white WP icon 50px, text #555, shadow 0 4px 8px .1 | scale 1.05, shadow → 0 8px 16px .2, icon bg → rgba(126,163,132,.95) |
| layout8 | bgLayer, .border, icon, title, desc | bg rgba(183,192,180,.45) r8, round #f0f9ff icon with #21759b bag 50px, title 600 #23282d, desc #646970 (lh 25.6px), `.border` top bar #21759b at scaleX(.3) | lift −5, `.border` scaleX .3→1, icon bg → #21759b (glyph white, scale 1.1), title → #21759b, shadow → 0 15px 30px .1 |

### Templates (toolbar) vs "Choose a Layout"
All 9 templates replace the block with 3 children and the matching layout; the editor look equals the select result.
Attribute differences only (they do not change the look): templates also store `icon.gradient` and `hoverBG.color`;
layout3/4/5 templates store `hoverBG.type: "solid"` (select stores `image`, hover background is hidden for those layouts anyway);
layout5 template child `background.color` `#ffffff` vs select `#0000` (gradient wins); layouts 6–8 templates also store an unused `background.gradient`.
Changing the layout through the select **overwrites** parent and child styling with the preset (known issue #12).

### CPT editor (`post-new.php?post_type=services_section`)
Template = one `services/services` block with 3 children, `templateLock: "all"` on the post (children still editable).
**Intended change 2026-12-06 (review #48):** the lock was removed, so a new capture records `editor.cpt.templateLock: false` (the CPT editor shows the inserter and root mover/remove controls). This is the one expected JSON difference in `editor.cpt`; the stored baseline was not re-recorded.
ClipBoard at the top: "Copy this shortcode and paste it into your post, page, or text widget content" + button `[services_section id=N]`.

### Editor console (pre-existing, not SSB errors)
- warning: `global-styles-css-custom-properties-inline-css was added to the iframe incorrectly…` (core/theme).
- warning: `Using custom components as toolbar controls is deprecated since version 5.6…` (bpl-tools `BplBlockPreview` in `BlockControls`; listed in docs/10 "not fixed").
- No JS errors.

## 2. Frontend
Each block prints `<div class="alignwide wp-block-services-section-services" id="ssbServices-N" data-attributes='{…}'>`
→ `<div class="ssbServicesStyle">` (React mounts the runtime `<style>` here) → `<div class="ssbServices <layout> columns-3 columns-tablet-2 columns-mobile-1">`
→ children `<div class="wp-block-services-section-service" id="ssbService-N" data-attributes='{…}'>` (empty until `view.js` hydrates;
it adds the layout class, renders `<style>` + `.ssbService` markup and removes `data-attributes`). Old Imgur hover URLs are sent as `ssb-default-hover-bg`.

| Page | Block | Server attrs | Notes |
|---|---|---|---|
| 121 | layout3 (from the Layout-3 template, saved with the old `https://i.imgur.com/i6qCSdM.png`, rendered as the token) | 22 parent keys (block.json defaults are filled in), children linkIn `service` | whole card is `a.serviceLink href="#" target="_self"` |
| 241 ("three plugins") | default, no saved attributes | defaults | arrow button `a` (no class, no text/aria-label) `href="#" target="_self"`; bgLayer uses `build/images/service-hover-bg.a15049e5.png` |

Columns (both pages): **1440 → 3 per row** (cards 426.7px, gap 30px, height 375), **768 → 2 per row** (330.6px; third card wraps, row gap 30px),
**375 → 1 per row** (315px). Column classes use 768px / 576px breakpoints; title font sizes from the runtime CSS use 1024px / 640px (23 → 20 → 18px).

Hover (1440): page 121 = layout3 hover above (lift −15, card orange, circle fills, icon inverts, text white);
page 241 = default hover (lift −15, bundled hover image fades in, shadow change, button → #4527a4).

Assets loaded on these pages (from SSB): `services-section-font-awesome-css` (`includes/assets/css/font-awesome.min.css` + `webfonts/fa-*.woff2`; `.ttf` until 2026-12-10),
inline `services-section-services-style-inline-css` (view.css), scripts `react`, `react-dom`, `services-section-service-view-script`,
`services-section-services-view-script`. No external requests. Frontend console: **no errors or warnings**.

Runtime CSS still contains the known noise (#8): `false`, `undefined` and `;;` in declarations, duplicate `background-repeat`. Keep it as is unless asked.

### Shortcode
No `services_section` posts exist on the test site, so there is no published shortcode page. `wp eval do_shortcode()` was recorded instead:
`[services_section id="121"]` renders page 121's first block (same wrapper as above: post type is not checked, known issue #11);
missing id and unknown id return an empty string.
**Since 2026-12-06 (review #38):** id 121 still renders the same (its first block is `services-section/services`); a post whose first block is something else (e.g. page 241, first block ATB) now returns ''. The baseline only records id 121, missing and unknown ids, so the stored `shortcode` section still matches.

## 3. Admin
- **plugins.php** row "Services Section - Block" (slug `services-section-block`), Version 1.5.0 | By bPlugins. Action links: Deactivate ·
  **Help & Demos** (orange `#FF7A00`, bold, `edit.php?post_type=services_section&page=services_section_demo_page`) · **Upgrade to Pro** (red `#d63638`, bold,
  `https://bplugins.com/products/services-section/pricing/?utm_source=admin&utm_medium=plugins`, `_blank`).
- **CPT list** "Services Section" (menu icon dashicons-portfolio). Columns: Title, **ShortCode**, Date. Empty state "There was no Service please add one".
  Submenu: Services Section, Add New Service, Help & Demos. (No rows, so the copy input could not be captured; see docs/06.)
- **Help & Demos** (`#ssbCurrentBplDashboard`), header "Services Section v1.5.0", "Upgrade Pro" (the "Our Plugins" button was removed on 2026-12-10); nav Welcome · Demos · Pricing · Feature Comparison (Settings removed 2026-12-10).
  - `#/welcome`: "Welcome to Services Section", features 8+ Layouts / Shortcode / Grid / Columns, buttons Start Now, Read Documentation, View Demos, Upgrade to Pro; Getting Started tabs Gutenberg / Shortcode / Elementor / PHP; Release Notes; "Go Services Section Pro & Unlock More!".
  - `#/demos`: "See the Services Section in action", 18 filter chips (All, Default, Layout 1–8, Centered Circle, Elegant Cards, Feature Spotlight, Glow Cards, Layered Cards, Minimal Features, Ribbon Cards, Vertical Timeline), "17 demos", cards open the iframe preview modal.
  - `#/pricing`: "Pick the plan that fits your project": Single Site $29, 3 Sites $69 (MOST POPULAR), Unlimited Sites $199, "Buy Now ➜" (Freemius checkout), FAQ (prices are fetched, can change).
  - `#/feature-comparison`: "Free vs Pro at a glance", Free $0 / Pro $29, "12 features are exclusive to Pro", feature table, "Get Pro →".
  - `#/settings`: removed 2026-12-10, redirects to `#/welcome`. (Before: "Manage plugin preferences", DANGER ZONE "Delete plugin data on uninstall" toggle.)
- Admin console: no errors.

## Pre-existing bugs seen while recording (not fixed, do not "fix" silently)
- **B1 Link In select shows the wrong value.** `Item Settings → Link In` displays "Service Element" right after insert and after a layout change,
  while the children really have `button` (default) or `title` (layout1/5/6). Cause: `useState(innerBlocks[0]?.attributes.linkIn)` in
  services Settings.js is seeded before the inner blocks exist and is not re-synced.
- Frontend default arrow link `<a>` has no accessible name; links default to `href="#"`.
- Runtime CSS noise (`false`/`undefined`), docs/10 #7 and #8.
- Element screenshots of hovered cards are clipped at the top by the −15px lift (capture artefact, not a bug).

## Doc mismatches found (code is the truth)
- docs/04 still says apiVersion 2, `selectableLayouts = ['default','layout1']`, an Item Settings AdvertiseCard, an "Elements Settings" panel and child AdvertiseCards (Content Box / Circle Before / Link Settings). Running code: apiVersion 3, all 9 layouts in the select, one AdvertiseCard (Layout Settings), no Elements panel, no child AdvertiseCards.
- README 30-second summary: "`default`/`layout1` in the select" (all 9 are).

## How to re-run the check after a change
```bash
cd <scratch folder>
./wp.sh eval-file cookie.php > cookies.json                     # temporary admin session (never inside the plugin)
WP_SH=$PWD/wp.sh node <plugin>/.claude/baseline/capture.cjs ./after ./cookies.json
node <plugin>/.claude/baseline/compare.cjs <plugin>/.claude/baseline ./after --pixels
# then: delete the auto-drafts the capture printed (wp post delete <id> --force) and destroy the session token
```
Verified on 2026-12-06 with two independent runs of the unchanged plugin: JSON identical (22k editor values, 5.4k frontend/shortcode/admin values),
all PNGs identical except `editor-inspector-child.png` (~10% pixels: sidebar scroll/Help panel state; ignore it unless the JSON inspector data also differs).
Other possible noise: pricing text if the remote prices change. Anything else is a real UI change and must be explained or reverted.
A full run takes ~12 minutes (editor ≈10). Use `SECTIONS=frontend,shortcode,admin` for a quick check without editor auto-drafts.

## 2026-12-07 note: dashboard rebuilt with bpl-tools v2.0.0 (high-risk audit fix)
Only the admin dashboard bundle changed. Intended dashboard differences against this baseline: Demos cards read "Open demo ↗" and open bblockswp.com in a new tab (no iframe/modal; subtitle "click any card to open the live demo in a new tab"); Pricing/Feature Comparison buy buttons are `checkout.freemius.com` links (same look, 1-2 px shift); FAQ "Yes — " became "Yes - " (bpl-tools text); dashboard root font-family has system fallbacks after Roboto (Roboto still renders); version badge and changelog. Editor and frontend bundles are byte-identical to the previous build, so their values must not change. Do not re-record the whole baseline for this; treat these as expected.
