# 04 — Blocks: `services` (parent) and `service` (child)

The plugin's only blocks. They are built with **apiVersion 2** and the older bpl-tools controls (`Components/Deprecated`).
**Backward-compatibility rule:** never change attribute names, shapes or defaults in block.json, and never drop a value from
Style.js or the layout components. Old posts (including ones saved by former Pro users, and every toolbar template) depend on them.

## Files
```
src/blocks/services/
  block.json, index.js (registers parent; also imports '../service' so both ship in one bundle)
  render.php, view.js, editor.scss, style.scss
  Components/Backend/Edit.js, Components/Backend/Settings/Settings.js, Components/Common/Style.js
src/blocks/service/
  block.json (parent: services; editorScript: file:../services/index.js), index.js, render.php, view.js
  Components/Backend/{Edit.js, LayoutSwitch.js, Settings/Settings.js, Single/Title.js, Single/Desc.js}
  Components/Frontend/{LayoutSwitch.js, Single/Title.js, Single/Desc.js}
  Components/Common/{Style.js, Single/Icon.js, ServiceLink/ServiceLink.js, Layouts/<Default|Layout2..8>/*.js}
src/custom_css/_layout2..8.scss     (imported inside .wp-block-services-section-service in services/style.scss)
src/utils/data.js                   prefix 'ssbServices', childPrefix 'ssbService', handleLayoutAttributes()
src/utils/options.js                layouts, filteredLinkPosition() (animationDirectionOption and getBgCSS removed 2026-12-10, unused)
src/utils/themes.js                 9 template presets (toolbar picker), no isPro flags
```

## `services-section/services` attributes (block.json, unchanged)
"No control" = the attribute is still stored and rendered, but has no inspector control since the Pro cleanup (it was a Pro-locked control).
| Attribute | Type | Default | Inspector control |
|---|---|---|---|
| align | string | `wide` | supports wide/full |
| cId | string | "" | unused |
| layout | string | `default` | Layout Settings → Choose a Layout (default, layout1, + current) / toolbar templates |
| columns | object | `{desktop:3,tablet:2,mobile:1}` | Columns (RangeControl 1–6 + Device) |
| columnGap / rowGap | string | `30px` | no control |
| background | object | `{color:'#0000'}` | Background |
| padding | object | `{side:4}` | no control |
| border | object | `{}` | no control |
| textAlign | string | `left` | Toolbar AlignmentToolbar |
| itemHeight | string | `375px` | Item Settings → Min Height |
| itemPadding | object | side 4, 50/30/50/50px | no control |
| itemBorder | object | `{radius:'15px'}` | no control |
| itemShadow / itemHovShadow | object | … | no control |
| showBorderDiv | bool | true | no control (layout8) |
| borderDivBg | string | `#21759b` | Item Settings → Border Div Background (layout8 and showBorderDiv) |
| iconPadding / iconMargin | object | bottom 10px / 20px | no control |
| titleTypo / titleMargin / descTypo | object | … | no control |

Supports: `align: [wide, full]`, `html: false`. Assets: editorScript `file:./index.js` (the `wp-api` dependency was removed with
`usePremiumInEditor`), editorStyle `index.css`, style `[view.css, fontAwesome]`, viewScript `view.js`, render `render.php`.

### Inspector (services/Components/Backend/Settings/Settings.js)
- **HelpPanel**.
- **Layout Settings:** Choose a Layout (`selectableLayouts = ['default','layout1']`; a layout applied from a template stays in the list so the select shows it), Columns, Background, AdvertiseCard.
- **Item Settings:** Min Height; layout8 Border Div Background; **Link In** (`linkIn` on all children, options from `filteredLinkPosition(layout)`: service / title / button, button only for default and layout1); AdvertiseCard.
- **Elements Settings:** AdvertiseCard only (show/hide icon/title/description, icon spacing, typography were Pro).
- `pricingLink = ${siteURL}/wp-admin/edit.php?post_type=services_section&page=services_section_demo_page#/pricing`.
- Removed controls (values still honoured): column/row gap, padding, border, item padding/border/shadow/hover shadow, Show Border Div,
  Enable Link (`isLink`), Animation Direction (layout4), Show Icon/Title/Description, icon padding/margin, title/desc typography, title margin. Also the AboutProModal.

### Settings that write to children
`setChildAttributes(args)` → `dispatch('core/block-editor').updateBlockAttributes` on each inner block. Used by Link In (local state seeded from `innerBlocks[0].attributes.linkIn`).

### Changing layout: `handleLayoutAttributes()` (src/utils/data.js)
Selecting a layout sets `layout` **and overwrites** a preset of parent attributes (background, itemBorder, itemShadow,
itemHovShadow, iconPadding, textAlign, titleTypo.fontWeight) and pushes a preset to every child (background, hoverBG, icon,
iconHovColor, iconBorder, iconBgColor, iconBgHovColor, title/desc colours, linkIn). Only the `default` and `layout1` presets
remain (the layout2–8 cases were removed because those values can no longer be chosen in the select; selecting default/layout1 is unchanged).

### Toolbar
- `AlignmentToolbar` → `textAlign`
- `BplBlockPreview` (bpl-tools): template picker with `blocks={themes()}`: 9 serialized-block presets (Default, Layout-1 … Layout-8). Picking one replaces the block. All 9 applied for free users before the cleanup too (BplBlockPreview ignores `isPro`), so they are kept, and the `isPro` keys were removed.

## `services-section/service` attributes (unchanged)
| Attribute | Default | Panel / condition |
|---|---|---|
| background `{color:'#0000'}` | Service Settings → Background |
| hoverBG (image token `ssb-default-hover-bg` → bundled `build/images/service-hover-bg.*.png`; old content saved with the Imgur URL is matched by the file name `/i6qCSdM.png`; bottom left, no-repeat) | Hover Background (hidden for layout3/4/5) |
| afterBackground `{color:'#37473A'}` | After Background (layout4 only), the sliding `::after` |
| animationDirection `left` | no control (was in the parent panel) |
| contentBox (bg #6A3434, padding, top border 15px #fa5b0f) | Content Box Settings (layout5): Background only; padding/border no control |
| cardData `{bg:'#282828', radius:'10px'}` | Content Box Settings (layout6): Background only; radius no control |
| isIcon true / isUpIcon false | Icon Settings panel shown when isIcon. "Upload Icon?" toggle |
| icon `{class:'fa-brands fa-wordpress', fontSize:70}` | IconControl |
| upIcon + iconWidth `70px` | InlineDetailMediaUpload + Icon Width (when isUpIcon) |
| iconHovColor `#000`, iconBgColor `#0000`, iconBgHovColor `#0000` | colours (bg colours hidden for layout6) |
| iconBorder `{}` | BorderControl |
| isTitle, title, titleColor, titleHovColor | Colors Settings (titleColor hidden for layout2) |
| isDesc, desc, descColor, descHovColor | Colors Settings (descColor hidden for layout2) |
| circleBefore `{width,height}` (see docs/10) | Circle Before Settings (layout3): Width, Height, Background; border/opacity/hover opacity no control |
| isLink true, link `#`, linkIn `button`, isOpenInNewTab false | Link Settings (when isLink): Link URL. Open in New Tab no control (value still honoured) |
| linkIconColor, linkBGColor, linkBGHovColor | Link Settings, only when linkIn = button |

Inspector (service/Components/Backend/Settings/Settings.js): AdvertiseCard at the end of Content Box Settings, Circle Before Settings and
Link Settings. The destructure defaults (contentBox/circleBefore objects) were intentionally left untouched because `updateData()` spreads them when saving.

Supports: `align:false`, `reusable:false`, `html:false`. `save: () => null`. The child gets `layout` from its parent through
`withSelect` in the editor, and from the parent's `data-attributes` on the frontend.

Title and desc are edited inline with `RichText`. On the frontend they are output with `dangerouslySetInnerHTML` through `src/utils/safeInlineHTML.js` (2026-12-09): bpl-tools `escapeHTML` (b, strong, i, em, span, a, br allowed) plus a second pass that keeps only quoted style/href/target/rel/class attributes and drops unsafe `href` protocols (sanitizeURL). Normal content renders the same; unquoted `on*` attributes and `javascript:` links are removed. Since 1.5.1 the `href` is checked after HTML entities are decoded (a textarea decodes them like the browser), so `javascript&colon;`, `&#106;avascript:` and `jav&#x09;ascript:` are removed too; the kept attribute text is unchanged. `services/render.php` allow-lists `layout` (default, layout1–8) and `absint`s the column counts.

## The 8 service layouts (Components/Common/Layouts), all kept
| Layout | Markup | Specifics |
|---|---|---|
| default / layout1 | bgLayer, Icon, Title, Desc, `.link` round arrow button | Only layouts with the **button** link. layout1 cancels the hover lift. |
| layout2 | bgLayer, Icon, `.content`(Title, Desc) | Text appears on hover. |
| layout3 | `.content`(Icon, Title, Desc), `span.circle-before` | Decorative circle (`circleBefore`). |
| layout4 | Icon, Title, Desc | `::after` overlay slides in from `animationDirection`. |
| layout5 | `.contentBox`(Icon, Title, Desc) | `contentBox` bg, padding and border. |
| layout6 | bgLayer, `.cardData`(Icon), `.cardContent`(Title, Desc) | `cardData` bg and radius. |
| layout7 | bgLayer, Icon, Title, Desc | Soft tinted card. |
| layout8 | bgLayer, `.border` div, Icon, Title, Desc | `.border` coloured by parent `showBorderDiv`/`borderDivBg`. |

All hrefs go through `src/utils/sanitizeURL.js` (allows `#…`, relative, http, https, mailto, tel).

## Runtime CSS
- `services/Components/Common/Style.js` (scope `#<id> .ssbServices`) and `service/Components/Common/Style.js` (scope `#<id> .ssbService`) are unchanged and still output every attribute, including the ones without a control.
- Columns use static classes `columns-N`, `columns-tablet-N` (≤768px), `columns-mobile-N` (≤576px).

## Editor-only
- `Edit.js` shows `<ClipBoard>` when the current post type is `services_section`.
- InnerBlocks: `allowedBlocks=['services-section/service']`, template of 3 services, `templateLock={false}`.
- No premium hook: both Edit.js files render `<Settings …/>` directly (usePremiumInEditor removed).
