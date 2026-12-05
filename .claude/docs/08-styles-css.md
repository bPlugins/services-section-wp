# 08 — Styles and CSS

## Two layers
1. **Static SCSS** compiled by wp-scripts:
   - `style.scss` imported in `view.js` → `build/blocks/<name>/view.css` (block.json `style`, loaded on the frontend and in the editor)
   - `editor.scss` imported in `index.js` → `index.css` (editorStyle).
2. **Runtime CSS**: `Components/Common/Style.js` renders a `<style>` element (editor and frontend) with values from attributes,
   scoped to `#<wrapper id>`. bpl-tools helpers: `getBackgroundCSS`, `getBorderCSS`, `getBorderBoxCSS`, `getBoxCSS`, `getSpaceCSS`,
   `getShadowCSS`, `getMultiShadowCSS`, `getTypoCSS` (which also emits Google Font `@import` links), `getIconCSS`, `isValidCSS`.

## Blocks
| File | Content |
|---|---|
| `services/style.scss` | `.columns-N` / `-tablet-N` (≤768px) / `-mobile-N` (≤576px) grid classes for 1–12. `.ssbServices` grid. Base `.ssbService` (relative, transition .5s, bgLayer fade, round `.link` button at bottom-left −23px, hover `translateY(-15px)` + `background:none !important` + bgLayer opacity 1). layout1 removes the lift. Imports `custom_css/_layout2..8`. |
| `custom_css/_layoutN.scss` | Per-layout rules nested as `&.layoutN .ssbService …` (the child wrapper gets the `layoutN` class from view.js/Edit). |
| `services/editor.scss` | Editor tweaks: block icon fill, inner-block layout, toolbar template-picker styles. |
| `service` | Has no SCSS of its own. Its CSS ships inside `services/view.css`. On CPT admin screens `services/view.css` is also enqueued by PHP. |

## Admin and editor helpers
- `components/ClipBoard.scss`: the shortcode copier.
- `bplugins-admin/dashboard.scss` imports bpl-tools Admin styles. `post.scss` styles the CPT list column.
- The promo banner CSS is inline PHP (`SSB_PromoBanner::enqueue_styles`).

## Naming
- `ssbServices` (parent inner), `ssbService` (child root), `.bgLayer`, `.icon`, `.title`, `.description`, `.link`, `.serviceLink`, `.content`, `.contentBox`, `.cardData`, `.cardContent`, `.circle-before`, `.border`.
- Wrapper ids: `ssbServices-N`, `ssbService-N` (from `wp_unique_id`), and `block-<clientId>` in the editor.
- The webpack config strips the RTL CSS plugin (`[name]-rtl.css`), so no RTL stylesheets are produced.
