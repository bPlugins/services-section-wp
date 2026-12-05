# 05 — Pro blocks (removed from this plugin)

On **2026-12-05** this plugin became a free-only codebase (docs/12). The 8 Pro blocks and the selector block were deleted:

| Block | Former folder |
|---|---|
| `services-section/centered-circle` | `src/blocks/centered-circle/` |
| `services-section/elegant-cards` | `src/blocks/elegant-cards/` |
| `services-section/feature-spotlight` | `src/blocks/feature-spotlight/` |
| `services-section/glow-cards` | `src/blocks/glow-cards/` |
| `services-section/layered-cards` | `src/blocks/layered-cards/` |
| `services-section/minimal-features` | `src/blocks/minimal-features/` |
| `services-section/ribbon-cards` | `src/blocks/ribbon-cards/` |
| `services-section/vertical-timeline` | `src/blocks/vertical-timeline/` |
| `services-section/services-selector` | `src/blocks/parent/` |

Also removed: `src/blocks/index.js` (shared Pro editor bundle, `ssb-pro-blocks` handle), `src/utils/blocks.js` (registry),
`src/utils/blockIcons.js`, and the `immer` usage (the `immer` package is still listed in package.json but nothing imports it).

## Compatibility
- On a free site these blocks were never registered (they needed a licence), so the frontend output of saved instances is the
  same as before: nothing. In the editor they show the core "Your site doesn't include support for …" notice, and the content is kept.
- The selector block used to be registered for free users but only appeared as the template of new CPT posts on **premium** sites. It now shows the same unsupported notice. It never stored or rendered anything.
- They are provided by the separate **Services Section Pro** plugin (`services-section-pro`).

## Where the code is now
A backup of the pre-cleanup plugin (including the Pro blocks and `vendor/freemius`) was saved as a tar in the session scratchpad
during the cleanup. The Pro plugin repository is the source of truth for these blocks.
