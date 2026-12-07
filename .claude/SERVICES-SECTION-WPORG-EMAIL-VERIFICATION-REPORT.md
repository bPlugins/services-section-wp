# Services Section Block: Closure Email Issues, Verification Report

| | |
|---|---|
| Date | 2026-12-05 |
| Email | "Closure Notice - Guideline Violation" (Review ID `services-section/bplugins/4Dec26/T1 4Dec26/4.5A1`) |
| Checked | The current working copy, read-only. No code was changed for this report. |
| Version | `plugin.php` Version **1.5.0**, readme Stable tag **1.5.0** |

## Result
**All issues listed in the email are fixed in the current code.**

| # | Issue in the email | Status | Evidence (current code) |
|---|---|---|---|
| 1 | Trialware: `SSB\Init::ssb_register_blocks()` limits premium block renderers to licensed users | ✅ Fixed | `includes/ssbPlugin/inc/Init.php:23-24` registers only `build/blocks/services` and `build/blocks/service`, with no condition. `build/blocks/` contains only these two blocks. `build/blocks/index.js` (named in the email) does not exist. |
| 2 | Trialware: `includes/utility/functions.php` stops free users from editing two files | ✅ Fixed | `includes/utility/` does not exist any more. |
| 3 | Locked or limited built-in features (Guideline 5) | ✅ Fixed | All 9 layouts can be selected. There are no Pro-locked controls, block toggles, licence page or Freemius `trial`. `plugin.php:37` has `'is_premium' => false`. |
| 4 | Serviceware / license check (Guideline 6) | ✅ Fixed | No feature depends on a license or payment. See the note below about `can_use_premium_code`. |
| 5 | apiVersion 2 in `build/blocks/service/block.json` and `build/blocks/services/block.json` | ✅ Fixed | Both are `"apiVersion": 3`. |
| 6 | Calling files remotely: Imgur image | ✅ Fixed | The image is bundled (`build/images/service-hover-bg.a15049e5.png`). A search for `imgur` over the whole plugin (src, build, PHP, readme) finds **nothing**. Old content is recognised by the file name `/i6qCSdM.png`. |
| 7 | Undocumented external service: api.bplugins.com | ✅ Fixed | `readme.txt:161` `== External services ==`, `:165` bPlugins product API, `:168` Terms and Privacy links. Both links return HTTP 200 (checked today). |
| 8 | Direct file access: `build/blocks/service/render.php`, `build/blocks/services/render.php` | ✅ Fixed | Line 2 of both: `if ( ! defined( 'ABSPATH' ) ) { exit; }`. The only PHP files without a guard are `index.php` and `vendor/freemius-lite/index.php`, which contain only a comment. |
| 9 | Update Version and Stable tag | ✅ Done | Both are 1.5.0. |

Other checks:
- **PHP lint:** no syntax errors in any plugin PHP file.
- **Build:** production build (minified), **0** `.map` files.
- **Old users:** the last regression run (same 23 fixtures) gave frontend 22/22 identical, editor 23/23 valid and not dirty, console unchanged.

## Note: `can_use_premium_code()` (resolved)
This section first flagged `includes/admin/Deal.php:72` `ss_fs()->can_use_premium_code()` as a possible LIC-SRC point. **It was removed later the same day:** `Deal::isActive()` is now only `return time() <= self::endTime();`. The plugin's own code no longer calls any licence or plan API. The stub methods inside `vendor/freemius-lite/start.php` remain (unchanged SDK, identical to Animated Text Block's copy, always `false`, not called by the plugin). See [SERVICES-SECTION-WPORG-FINAL-REPORT.md](SERVICES-SECTION-WPORG-FINAL-REPORT.md).

## What you still need to do (email checklist)
- [ ] Run Plugin Check (PCP) and PHPCS + WPCS. They are not installed here, so they were not run.
- [ ] Test on a clean WordPress install with `WP_DEBUG` set to true.
- [ ] Restart or stop the `npm start` watcher, then run `npm run build` again right before packaging.
- [ ] Commit, then upload to SVN `trunk/` and create `tags/1.5.0`. Package with `.distignore`.
- [ ] Reply to the email briefly. A draft is in [SERVICES-SECTION-WPORG-CLOSURE-EMAIL-FINAL-REPORT.md](SERVICES-SECTION-WPORG-CLOSURE-EMAIL-FINAL-REPORT.md), section 4.
