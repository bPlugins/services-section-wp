# Final test report: Services Section Block 1.5.0

Date: 2026-12-08. Commit tested: `9f506b4` ("latest code", 2026-12-08 09:59, working tree clean). bpl-tools: `v2.0.1` (`34f5649`, clean).
Scope: test only, no code changed. Builds were made in a scratch copy; the plugin's `build/` was not touched.

## Verdict

**Do not release this commit as it is.** The source and PHP are fine, but the committed `build/` is a **development build** (`npm start` watcher), not a release build. Make a release build and commit it, then the commit is ready.

## 1. Blocking issue: `build/` is a dev build

| Check | Committed `build/` (9f506b4) | Release build (`npm run build`, same source) |
|---|---|---|
| Minified | No (webpack bootstrap comments, readable modules) | Yes |
| Total size | ~7.7 MB package | ~3.2 MB package |
| `admin-dashboard.js` | 567,883 B | 116,263 B |
| `blocks/services/index.js` | 994,835 B | 187,716 B |
| Extra chunks `bpl-icons-bootstrap.js`, `bpl-icons-fontawesome.js`, `bpl-icons-lucid.js` (~3.2 MB) | Committed | Not produced (bpl-tools IconLibrary is tree-shaken out) |
| `.map` files in `build/` on disk | 9 (git-ignored, so not committed, but a zip made from the folder would include them) | 0 |
| Text `fonts.googleapis.com` | In 3 block files (a bpl-tools code comment kept by the dev build; no request is made) | Not present |

Cause: a `wp-scripts start` watcher for this plugin has been running since 2026-12-08 09:58 (PIDs 9836 / 15916 / 11140 / 22072). It rewrites `build/` on every source save.

The previous commit `350d4e6` had a correct (minified) release build; `9f506b4` replaced it.

## 2. Passed checks

| Check | Result |
|---|---|
| Release build (`npm run build`) | Compiles. 1 warning: `StripNoticeHidingRulePlugin: no notice-hiding rule found` (expected: bpl-tools 2.0.1 no longer hides notices) |
| PHP lint (PHP 8.2.29), all 19 tracked PHP files | No syntax errors |
| Plugin Check, release package (package.json `files`, release build), `--include-experimental` | **No errors found** |
| Plugin Check, committed package as is | **No errors found** (does not flag the dev build, but reviewers would see it) |
| Version | `plugin.php` header 1.5.0 = `SERVICES_SECTION_VERSION` '1.5.0' = readme Stable tag 1.5.0 = changelog 1.5.0 (07 December, 26) in readme and dashboard `data.js` |
| block.json | apiVersion 3 (src and build) |
| Readme bpl-tools line | Markdown links to the repo and `tree/v2.0.1`; matches bpl-tools HEAD tag v2.0.1 |
| Old prefixes in PHP (`namespace SSB`, `SSB_*`, `ssb_` functions) | None |
| Pro code in `src/` (`ssbIsPremium`, licence checks) | None (only historic changelog text mentions "LicenseActivation") |
| Remote assets in release build (imgur, Google Fonts, Freemius JS, YouTube embed, iframe, CDNs) | None |
| Frontend pages 121 and 241 (all layouts) | HTTP 200, 5 block wrappers each, no PHP warning/notice/fatal, no Google Fonts or imgur request, 0 new `debug.log` lines (WP_DEBUG on) |

## 3. Notes (not blocking)

- Dashboard 1.5.0 changelog (`src/bplugins-admin/utils/data.js`) has the same entries as `readme.txt`, but the last two lines are shorter (one line instead of the readme's two for prefix and translations). Fine as is; align only if you want the exact same text.
- Release build vs the last release build (`350d4e6`): `blocks/services/view.css`, `admin-dashboard.css`, `admin-post.*` are byte-identical; block JS, `index.css` and `render.php` differ, which is expected from this round's source changes (prefix rename, no AdvertiseCard, i18n loader, bpl-tools 2.0.1). A Playwright UI baseline compare was **not** run in this test (it needs the release build in `build/`); run `capture.cjs` + `compare.cjs` after the release build if you want pixel proof.
- `.claude/CLAUDE.md` still says the blocks are built with bpl-tools `4f63ee3`; after the release build everything is built with v2.0.1 (as the readme says).

## 4. Steps to make the commit ready

1. Stop the `npm start` watcher of services-section (Ctrl+C in its terminal).
2. In the plugin folder: `npm run build`.
3. Nothing to delete by hand: `wp-scripts build` empties `build/` first (CleanWebpackPlugin), so the `*.map` files and the 3 `bpl-icons-*.js` chunks go away.
4. Check: `git status build/` should show the 3 `bpl-icons-*.js` as deleted and the JS/CSS as minified; then commit.
5. Optional: run the UI baseline compare and Plugin Check once more on the final package.
