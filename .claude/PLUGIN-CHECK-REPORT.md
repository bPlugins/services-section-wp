# Plugin Check report: Services Section Block

Date: 2026-12-06. Tool: [Plugin Check](https://wordpress.org/plugins/plugin-check/) 2.2.0 (WP-CLI `wp plugin check`), default checks; static checks plus runtime checks (`--require=plugin-check/cli.php`) plus `--include-experimental` on the release package.

## 1. First run (dev folder, before fixes): 10 findings

| Type | Code | File | Kind |
|---|---|---|---|
| ERROR | EscapeOutput.OutputNotEscaped (`get_block_wrapper_attributes`) | `src/blocks/services/render.php:9`, `src/blocks/service/render.php:18` and the same 2 files in `build/` | code |
| ERROR | library_core_files | `src/components/ClipBoard.js` | false positive: the plugin's own React component; its name matches the clipboard.js library |
| ERROR | hidden_files | `.eslintrc.js` | dev-only file |
| WARNING | hidden_files | `.distignore`, `.gitignore` | dev-only files |
| WARNING | ai_instruction_directory | `.claude` | dev-only folder |
| WARNING | mismatched_plugin_name | `readme.txt` | readme name "Services Section Block – present your services in clean grids and columns" ≠ plugin header "Services Section - Block" |

## 2. Fixes

- Both `render.php` (in `src/` and the copies in `build/`): `echo get_block_wrapper_attributes()` → `echo wp_kses_data( get_block_wrapper_attributes() )`. The attribute string has no tags and is already escaped, so the output is identical.
- `src/components/ClipBoard.js` renamed to `ClipBoardCopy.js` (its stylesheet keeps the name `ClipBoard.scss`); import updated in `src/blocks/services/Components/Backend/Edit.js`. The release build after the rename is byte-identical to the build before it, so `build/` did not change.
- `readme.txt` first line: `=== Services Section - Block ===` (same as the plugin header, which old users see in wp-admin; the header was not changed). This changes only the name line of the readme.
- `.distignore`: added `.eslintrc.js`.

## 3. Result after the fixes

| Run | Result |
|---|---|
| Release package (folder staged from `.distignore`, 141 files), all checks | **No errors found** |
| Release package, `--include-experimental` | **No errors found** |
| Installed plugin, runtime checks (performance, security, general, accessibility) | **No errors found** |
| Dev folder | Only `.eslintrc.js`, `.gitignore`, `.distignore`, `.claude` (dev-only; not in the release package) |

## 4. No style, functionality or old-user change: evidence

- PHP lint (PHP 8.2) clean.
- Frontend HTML (logged out) of pages 121 and 241 (all 9 layouts, 72 block wrappers): byte-identical before/after.
- `build/`: only the two `render.php` files differ from before (the escaping line); a release build of the new source equals `build/`; no `.map` files.
- UI baseline (`capture.cjs` + `compare.cjs --pixels`), 27,566 values: the plugins-page row has Plugin Check's own "Check this plugin" link (added by the Plugin Check plugin; SSB's own "Help & Demos" and "Upgrade to Pro" links are identical); `view.js` load order on 121/241 (network timing); `templateLock` and the page-241 Manrope request are the known intended changes from the earlier review-sheet fixes. Pixels: 58 of 59 screenshots identical; `admin-plugins-row.png` is 1 px taller because of that extra link.
- debug.log: no new lines from the plugin.
- bpl-tools untouched. No version bump, commit or zip.
