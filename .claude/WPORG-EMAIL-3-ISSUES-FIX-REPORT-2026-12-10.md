# WordPress.org review email: 3 issues fixed (2026-12-10)

Request: fix the 3 issues from the review email so old users, style, functionality and UI keep working; test; report.
Not done: no commit, no version change, `services-section.zip` not rebuilt.

## Result
| # | Email issue | Status | Fix |
|---|---|---|---|
| 1 | Phoning home: Pricing / Feature Comparison request api.bplugins.com | **Fixed** | The plan data is bundled with the plugin; the pages make no request |
| 2 | `uninstall.php:52` uses `dirname( __DIR__ )` | **Fixed** | `WP_PLUGIN_DIR . '/services-section-pro/plugin.php'` |
| 3 | Changing active plugins (`/wp/v2/plugins` install/activate) | **Fixed** | "Our Plugins" page and header button removed |

## Changes
**1. Phoning home**
- `src/bplugins-admin/utils/product-18628.json` (new): the plan data (`id`, `slug`, `title`, `plans`) of `api.bplugins.com/wp-json/bpl/v1/products/18628` as of 2026-12-10. The public key, install/purchase counts and the icon URL are not included, because no page uses them.
- `src/bplugins-admin/utils/bundledProduct.js` (new): returns that data in the shape of a fetch Response.
- `webpack/BundledProductLoader.js` (new) + `webpack.config.js`: at build time, the single api.bplugins.com `fetch()` in bpl-tools `Admin/Pricing` and `Admin/FeatureCompare` is replaced with the helper. This is the same pattern as `FreeEditionLoader`. bpl-tools itself is not edited. The build fails if bpl-tools changes that fetch.
- The Buy / Get Pro buttons are unchanged: they are links that open checkout.freemius.com in a new tab, only on click.
- When prices change, update the `plans` in the JSON and rebuild.

**2. uninstall.php**
- `file_exists( WP_PLUGIN_DIR . '/services-section-pro/plugin.php' )`.
- Note: the earlier review sheet (#14, 2026-12-06) asked to move away from `WP_PLUGIN_DIR`, and this reviewer asks for it back. The reviewer's request was followed.

**3. Changing active plugins**
- `src/bplugins-admin/Components/App.js`: the OurPlugins import and the `our-plugins` route are removed. An old `#/our-plugins` link opens Welcome, through the existing `*` route.
- `src/bplugins-admin/utils/data.js`: `displayOurPlugins: false` (no header button).
- The OurPlugins code (REST install/activate and the api.wordpress.org list) and its 54 CSS rules are no longer in the build.

**Readme and changelog**
- readme "External services": now says the plugin contacts no service by itself; prices are bundled. The api.bplugins.com and WordPress.org (Our Plugins) entries are removed. Freemius Checkout and bblockswp.com stay, as click-only links.
- One changelog line in readme 1.5.0 and in the dashboard changelog (`data.js`).

## Tests
| Test | Result |
|---|---|
| `npm run build` (release) | Compiled. Only `build/admin-dashboard.{js,css,asset.php}` changed; **all block files are byte-identical** to commit 5177a7e, so the editor and frontend (old posts, styles) are untouched |
| Scan of `build/` | 0 × `api.bplugins.com`, `wp/v2/plugins`, `api.wordpress.org`, `ps.w.org`, `googleapis` |
| Remote-call scan of the package (PHP + JS) | No `wp_remote_*`, curl, `sendBeacon` or XHR. The only `fetch(` left is the unused `sanitizeFile()` method of the bundled SVG-sanitizer library (it was already there and is never called) |
| UI capture editor + frontend + admin vs 2026-12-09 (29,390 values) | Only difference: no "Our Plugins" header button on the 5 dashboard pages. **Prices, plans, features, FAQ and buttons are identical** to the live API version. 59 screenshots within tolerance |
| Network test (every dashboard route as admin) | No request to bplugins.com, Freemius or the WordPress.org APIs. The only outside requests are WordPress core's own: admin-bar Gravatar and the emoji image on s.w.org. No JS errors |
| Old link `#/our-plugins` | Opens Welcome |
| Buy buttons | Pricing: 3 × `checkout.freemius.com/product/18628/plan/30791/…` in a new tab; Feature Comparison: 2. Same as before |
| uninstall.php dry run (nothing deleted) | With a Pro folder present: data **kept**. Without it: deleted (only if the setting is on) |
| PHP lint | 0 failures |
| Plugin Check (packed plugin with the release build, `--include-experimental`) | "No errors found" |
| debug.log | 0 new lines |

Clean-up: test auto-drafts 396–397 and the test login token deleted.

## Important before uploading to SVN
1. **Watcher / build folder:** your `npm start` (started 07:51) was stopped for the release build. A new `npm start` from your terminal started at 08:01:54, so `build/` in the plugin folder is a **dev build** right now (`.map` files, `bpl-icons-*.js`, not minified). I left it running. Before making the zip: stop `npm start`, run `npm run build`, then make the zip. The release build was verified separately: same result as above.
2. **Version:** the email asks for a new `Version:` and `Stable tag:` and a new SVN tag. SVN already has `tags/1.5.0`, so the upload needs a new number (e.g. 1.5.1). Not changed; your decision.
3. **GitHub:** the readme's source link points to tag `1.5.0` (commit 5177a7e), which does not contain these fixes. With a new version, push a matching tag (e.g. `1.5.1`) and update that link in the readme.
4. Then reply to the email briefly, saying the 3 issues are fixed.
