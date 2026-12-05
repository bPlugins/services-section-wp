# Services Section Block — Claude working rules

This folder is the **long-term development memory** for the `services-section` plugin
(WordPress.org slug `services-section`, Freemius ID 18628, version 1.4.8 at time of writing).

## Before any task
1. Read [README.md](README.md) (index) and the `docs/*.md` file(s) relevant to the task.
2. Use [docs/11-feature-file-map.md](docs/11-feature-file-map.md) to jump straight to the code that owns a feature.
3. Check [docs/10-known-issues.md](docs/10-known-issues.md) — the bug you are asked about may already be analysed there.

## After any change to the project
1. Update every affected doc in `docs/` (attributes, controls, file paths, flows).
2. Add a dated entry to [CHANGELOG.md](CHANGELOG.md) (what changed, which files, which docs updated).
3. If a known issue was fixed, move it to the **Resolved** section of `docs/10-known-issues.md`.
4. If a layout or template is added, update the "keep in sync" list in `docs/02-architecture.md` and `docs/04`.

## Hard facts to remember
- Source in `src/`, compiled output in `build/` (**build/ is committed and is what WordPress loads**). PHP registers blocks from `build/blocks/*`.
- `../bpl-tools/` is a **sibling folder** (shared bPlugins library), imported by relative path. It is not inside this plugin and not an npm package. Changes there affect other plugins.
- **Free-only codebase since 2026-12-05.** Blocks: `services` + `service` (child). No Pro blocks, no selector, no licence checks, no `ssbIsPremium()`, no block toggles. Do not re-add Pro code; upsell with bpl-tools `AdvertiseCard` (`#/pricing` link).
- Never remove attributes from block.json or values from Style.js / layout components: old posts and the 9 toolbar templates rely on them (layouts 2–8 included).
- All blocks are dynamic: `render.php` prints an empty wrapper with `data-attributes` JSON, and `view.js` hydrates it with React on the frontend.
- Text domain: `services-section`. PHP namespace: `SSB`. Constants: `SSB_VERSION`, `SSB_DIR_URL`, `SSB_DIR_PATH`. Freemius: lite SDK only.
- When the request is exploration or documentation only, do not edit source code.
- The Pro removal followed [docs/12-free-edition-reference-atb.md](docs/12-free-edition-reference-atb.md); its last section records the decisions and the Playwright verification method (reuse it for regression checks).
