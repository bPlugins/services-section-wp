# Services Section Block — Knowledge Base Index

Documentation produced from a full A-to-Z exploration of the plugin on **2026-12-05** (plugin v1.4.8), updated the same day after the **Pro code removal** (free-only codebase), and again after the **WordPress.org review fixes** (v1.5.0, see `SERVICES-SECTION-WORDPRESS-REVIEW-FIX-REPORT.md`).

| # | Document | What it covers |
|---|----------|----------------|
| — | [CLAUDE.md](CLAUDE.md) | Working rules: read before, update after |
| — | [CHANGELOG.md](CHANGELOG.md) | History of changes to the project and to these docs |
| 01 | [docs/01-overview.md](docs/01-overview.md) | What the plugin is, free vs Pro, feature list, user-facing surfaces |
| 02 | [docs/02-architecture.md](docs/02-architecture.md) | Folder tree, boot sequence, data flow, render/hydration model, sources of truth |
| 03 | [docs/03-php-backend.md](docs/03-php-backend.md) | Every PHP file, class, hook, option, AJAX action, constant |
| 04 | [docs/04-free-blocks-services.md](docs/04-free-blocks-services.md) | `services` + `service` blocks: attributes, controls, 8 layouts, AdvertiseCard upsell, themes |
| 05 | [docs/05-pro-blocks.md](docs/05-pro-blocks.md) | Removed Pro blocks + selector: what was deleted and compatibility notes |
| 06 | [docs/06-cpt-shortcode-selector.md](docs/06-cpt-shortcode-selector.md) | `services_section` CPT, `[services_section]` shortcode, ClipBoard |
| 07 | [docs/07-admin-dashboard.md](docs/07-admin-dashboard.md) | React dashboard, settings |
| 08 | [docs/08-styles-css.md](docs/08-styles-css.md) | SCSS files, runtime CSS generators, breakpoints, class naming |
| 09 | [docs/09-build-dependencies.md](docs/09-build-dependencies.md) | Build system, npm scripts, webpack, bpl-tools, i18n, release workflow |
| 10 | [docs/10-known-issues.md](docs/10-known-issues.md) | Bugs, risks, tech debt found during exploration |
| 11 | [docs/11-feature-file-map.md](docs/11-feature-file-map.md) | Quick lookup: feature → responsible files/functions |
| 12 | [docs/12-free-edition-reference-atb.md](docs/12-free-edition-reference-atb.md) | How Animated Text Block ships free-only code (the cleaning recipe), and how/what was applied to SSB (decisions + verification) |
| 13 | [docs/13-ui-baseline.md](docs/13-ui-baseline.md) | **UI / style / functionality baseline** (2026-12-06): editor (9 layouts, 9 templates, all controls), frontend, admin; `baseline/` holds baseline.json, screenshots, `capture.cjs` + `compare.cjs` for no-change checks |
| — | [WPORG-SHEET-ISSUES-PLAN.md](WPORG-SHEET-ISSUES-PLAN.md) | WordPress.org review-sheet audit (57 issues, 2026-12-06): status + evidence per issue, fix plan for the 15 that apply, open questions |

## 30-second summary
- **Plugin:** "Services Section – Block" by bPlugins. A Gutenberg block that displays service and feature grids.
- **Free-only codebase** (since 2026-12-05): `services-section/services` (parent grid) + `services-section/service` (child items). No Freemius SDK (removed 2026-12-06), no licence checks.
- **Layouts:** 9 values. `default`/`layout1` in the select; all 9 available as toolbar templates and fully rendered.
- **Pro upsell:** former Pro controls replaced by `AdvertiseCard`; their attributes still render for old content. The 8 Pro blocks live in the separate Pro plugin.
- **Reuse:** a `services_section` custom post type plus the `[services_section id="N"]` shortcode renders a saved block anywhere.
- **Admin:** React "Help & Demos" dashboard (Welcome, Demos, Pricing, Feature Comparison, Settings). The Black Friday page and banner were removed on 2026-12-06.
- **Rendering:** server-rendered empty wrappers with JSON attributes, hydrated by React (`view.js`). CSS is generated at runtime in a `<style>` element.
