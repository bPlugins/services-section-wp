# Services Section Block: WordPress.org Closure Email, Final Status Report

| | |
|---|---|
| Date checked | 2026-12-05 |
| Email | "Closure Notice - Guideline Violation", Review ID `services-section/bplugins/4Dec26/T1 4Dec26/4.5A1` |
| Plugin version in the working copy | **1.5.0** (`plugin.php` Version and readme `Stable tag`) |
| How it was checked | Read-only checks on the current working copy (`src/`, `build/`, PHP, readme), plus the Playwright regression tests from the fix pass ([fix report](SERVICES-SECTION-WORDPRESS-REVIEW-FIX-REPORT.md)). No code was changed for this report. |

## Summary
| # | Issue in the email | Status |
|---|---|---|
| 1 | 🔴 Trialware / locked features (Guideline 5) | ✅ Fixed |
| 2 | 🌐 Serviceware / license check (Guideline 6) | ✅ Fixed (no license check left) |
| 3 | 🔴 apiVersion 2 | ✅ Fixed |
| 4 | 🔴 Calling files remotely (Imgur) | ✅ Fixed (no Imgur URL left anywhere in the plugin) |
| 5 | 🔴 Undocumented external service (api.bplugins.com) | ✅ Fixed (documented in the readme) |
| 6 | 🔴 Direct file access (render.php) | ✅ Fixed |

**All 6 issues in the email are fixed in the code.** Steps that only you can do are listed in section 3.

## 1. Details per issue

### 1. Trialware and locked features (Guideline 5)
Email: "`SSB\Init::ssb_register_blocks()` restricts the bundled premium block renderers to licensed users. `includes/utility/functions.php` also prevents free users from editing two plugin files."

| Check | Result now |
|---|---|
| `SSB\Init::ssb_register_blocks()` | Only registers `build/blocks/services` and `build/blocks/service`, with no condition (`includes/ssbPlugin/inc/Init.php:23-24`). |
| Premium blocks bundled in the plugin | None. `build/blocks/` has only `services` and `service`. `build/blocks/index.js` (named in the email) no longer exists. |
| `includes/utility/functions.php` (file-edit restriction) | The file and the `includes/utility/` folder no longer exist. |
| License / premium checks (`can_use_premium_code`, `is_premium()`, `ssbIsPremium`, `premium_only`, `is_paying`, `ssb_restrict…`) | No match in the PHP or the build. The only `isPremium` is a display prop of the bpl-tools `AdvertiseCard` upsell card, set to `false`; it locks nothing. |
| Locked features in the editor | None. All 9 layouts can be selected, with their original presets. There are no Pro-locked controls, no block on/off toggles, and no licence page. |
| Freemius trial | The `trial` config was removed. Only freemius-lite (opt-in usage data) remains, with `is_premium => false`. |
| Upsell | There is one `AdvertiseCard` in the editor, plus the dashboard pricing page. Both only point to the separate Pro plugin, which Guideline 5 allows. |

### 2. Serviceware (Guideline 6)
No feature depends on a license or payment check. The external calls that remain are disclosed in the readme (see #5).

### 3. apiVersion
| File | Before | Now |
|---|---|---|
| `build/blocks/service/block.json` | 2 | **3** |
| `build/blocks/services/block.json` | 2 | **3** |

(`src/` is also 3.) In testing, all 23 old posts stayed valid and none became dirty; the editor runs in iframe mode.

### 4. Calling files remotely (Imgur)
- The image is now bundled: `src/images/service-hover-bg.png` → `build/images/service-hover-bg.a15049e5.png`. It is byte-identical to the Imgur file.
- block.json default, templates and presets use the token `ssb-default-hover-bg`, which resolves to the local file.
- Old posts that saved the Imgur URL are mapped to the local file at render time, so their design does not change.
- In testing, the frontend and the editor make **no requests to i.imgur.com**.

> ✅ **Update (2026-12-05):** The Imgur URL text is no longer in the plugin at all; `grep -r imgur` over `src/`, `build/`, PHP and the readme finds nothing. Old saved content is now recognised by the image's unique file name `/i6qCSdM.png` (`src/utils/hoverBG.js` line 16, `src/blocks/service/render.php` line 14, copied to `build/`) and still mapped to the bundled image. Re-tested with the same fixtures: frontend 22/22 identical, editor 23/23 valid and not dirty, same console.

Other remote URLs in `build/` that are allowed or not loaded:

| URL | Why it is OK |
|---|---|
| `fonts.googleapis.com` | Loaded only for a legacy saved typography font, so old designs keep their font. The email lists "Calling font families from Google" as permitted, and it is documented in the readme. |
| `cdnjs.cloudflare.com` (html5shiv) | A text string inside a bundled library, in an IE 8 conditional comment. It is never loaded. |
| `bplugins.com`, `bblockswp.com`, `wordpress.org`, `checkout.freemius.com`, `youtube.com` | Links, not loaded files. Freemius Checkout opens only when the user clicks to buy. |
| `ps.w.org` | Plugin icons on the dashboard's "other plugins" page (WordPress.org assets; disclosed). |
| `api.bplugins.com`, `api.wordpress.org` | API calls; see #5. |

The dashboard's Google Fonts (Lato, Roboto) were also moved into the plugin (`build/fonts/`), and the `@import` was removed from `admin-dashboard.css`.

### 5. Undocumented external service
`readme.txt` now has `== External services ==` (line 161). It covers:
- **bPlugins product API (api.bplugins.com):** what is fetched, when (when the dashboard pricing page is opened), what is sent (product ID only), plus [Terms of Service](https://bplugins.com/terms-of-service/) and [Privacy Policy](https://bplugins.com/privacy-policy/). Both links were checked and return HTTP 200.
- **Opt-in usage data** (bPlugins and Freemius): exactly which data is sent and when, with the Freemius terms and privacy links.
- Freemius Checkout, Google Fonts, bblockswp.com demos and WordPress.org (the email says WordPress.org is exempt).
- `== Credits ==` for Font Awesome, Lato and Roboto.

### 6. Direct file access
| File | Now |
|---|---|
| `build/blocks/service/render.php` | Line 2: `if ( ! defined( 'ABSPATH' ) ) { exit; }` |
| `build/blocks/services/render.php` | Line 2: `if ( ! defined( 'ABSPATH' ) ) { exit; }` |

The email said "There may be additional concerns", so the whole plugin was checked:
- Guards were also added to the 6 `includes/ssbPlugin/inc/*.php` files (after `namespace SSB;`) and to the freemius-lite SDK files.
- The only files without a guard are `index.php` and `vendor/freemius-lite/index.php` ("silence is golden", no code) and 2 freemius-lite `*.asset.php` files (they only return an array).
- Every PHP file was requested directly in a browser; **none produced any output**.
- `uninstall.php` uses `WP_UNINSTALL_PLUGIN`.

## 2. Old users
The regression test compared the fixed plugin with the previous version on 23 fixture posts:
- **Frontend:** 22/22 pages identical. Only the hover image URL changed, and the image is the same file.
- **Editor:** all 23 posts valid, none dirty, content unchanged.
- **Console:** frontend errors went from 3 to 0; editor messages went from 102 to 48.

## 3. Things you need to do (from the email's checklist)
- [ ] Restart the `npm start` watcher, or stop it. It was started with the old webpack config and would write a development build into `build/`. Run `npm run build` once more and confirm that `build/` has no `.map` files.
- [ ] Run **Plugin Check (PCP)** and PHPCS + WPCS. They are not installed in this environment, so they were not run.
- [ ] Test on a **clean WordPress install with `WP_DEBUG` set to true**. The tests here ran on the Local development site.
- [ ] Commit the changes. They are not committed yet.
- [ ] Upload to SVN: put the code in `trunk/` and create `tags/1.5.0`. Package with the `.distignore` rules, so `.claude`, `node_modules`, zips and maps are left out.
- [ ] Reply to the email, short and clear (draft below).

## 4. Draft reply email
Written for the WordPress.org Plugins Team reviewer.

> Hi,
>
> Thank you for the review. We have uploaded version 1.5.0 to SVN (trunk and tags/1.5.0).
>
> - All license checks and locked features were removed. The plugin now contains only the two free blocks, registered without conditions. `includes/utility/functions.php` was deleted, and all 9 layouts are available to everyone. Pro features exist only in a separate plugin hosted on our website.
> - Both blocks use apiVersion 3.
> - The Imgur hover image is now bundled with the plugin. Content saved with earlier versions is recognised by the image file name and switched to the local image, so nothing is requested from Imgur.
> - The readme now has an "External services" section covering the bPlugins API (with Terms and Privacy links), the opt-in usage data and the other services.
> - ABSPATH checks were added to all PHP files that run code, including both render.php files.
>
> We tested on a clean install with WP_DEBUG enabled and checked the plugin with Plugin Check.
>
> Best regards,

(Send the last sentence only after you have actually done the clean-install test and run Plugin Check.)
