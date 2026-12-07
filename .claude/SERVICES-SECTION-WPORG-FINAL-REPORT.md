# Services Section Block: Final Report for the WordPress.org Closure Email

| | |
|---|---|
| Date | 2026-12-05 |
| Email | "Closure Notice - Guideline Violation", Review ID `services-section/bplugins/4Dec26/T1 4Dec26/4.5A1` (LIC-SRC) |
| Version | **1.5.0** (`plugin.php` Version, readme Stable tag) |
| Git | Not committed yet |

## 1. Latest change: licence check removed
| | |
|---|---|
| File | `includes/admin/Deal.php`, `isActive()` |
| Before | `return ! ( function_exists( 'ss_fs' ) && is_object( ss_fs() ) && ss_fs()->can_use_premium_code() );` |
| After | `return time() <= self::endTime();` |
| Kept | The sale end date (2026-12-07 23:59 UTC). It is a time limit for an advertisement, not a licence or feature limit. Without it the sale banner would never switch off. |
| Behaviour | Unchanged. freemius-lite always returned `false` for premium, so the banner already showed for everyone until the end date. |
| Tests | PHP lint clean. `Deal::isActive()` returns `true`. The banner shows on the plugin screen with its styles, and there are no PHP errors on the admin screens or the frontend (HTTP 200). |

The plugin's own code (everything outside `vendor/`) **no longer calls any licence or plan API** (`can_use_premium_code`, `is_premium()`, `__premium_only`, `is_paying`, `is_plan`). The only matches are the unchanged freemius-lite SDK's stub methods in `vendor/freemius-lite/start.php`. They always return `false`, are not used by the plugin, and match Animated Text Block's copy.

## 2. Status of every issue in the email
| # | Issue | Status | Evidence |
|---|---|---|---|
| 1 | `SSB\Init::ssb_register_blocks()` limited premium blocks to licensed users | ✅ Fixed | `Init.php:23-24` registers only `services` and `service`, with no condition. There are no premium blocks and no `build/blocks/index.js`. |
| 2 | `includes/utility/functions.php` stopped free users from editing files | ✅ Fixed | The file and its folder no longer exist. |
| 3 | Locked or limited features (Guideline 5) | ✅ Fixed | All 9 layouts are free. There are no Pro locks, block toggles, licence page or trial, and `is_premium => false`. |
| 4 | License check (Guideline 6 / LIC-SRC) | ✅ Fixed | No licence check is left in the plugin code (section 1). |
| 5 | apiVersion 2 | ✅ Fixed | Both `build/blocks/*/block.json` are `"apiVersion": 3`. |
| 6 | Imgur remote image | ✅ Fixed | The image is bundled, and `imgur` is found nowhere in the plugin. |
| 7 | api.bplugins.com not documented | ✅ Fixed | `readme.txt` `== External services ==` with Terms and Privacy links (HTTP 200). |
| 8 | Direct access in both `render.php` | ✅ Fixed | The `ABSPATH` guard is on line 2 of both. All PHP files that run code have a guard. |
| 9 | Version / Stable tag | ✅ Done | Both are 1.5.0. |

Other checks: PHP lint is clean, and the build is a production build with 0 `.map` files. The last full regression run (23 fixtures) gave frontend 22/22 identical, editor 23/23 valid and not dirty, and an unchanged console.

## 3. What you still need to do
- [ ] Run Plugin Check (PCP) and PHPCS + WPCS. They are not installed here.
- [ ] Test on a clean WordPress install with `WP_DEBUG` set to true.
- [ ] Restart or stop the `npm start` watcher, and run `npm run build` right before packaging.
- [ ] Commit, then upload to SVN `trunk/` and `tags/1.5.0`, packaged with `.distignore`.
- [ ] Reply to the email. A draft is in [SERVICES-SECTION-WPORG-CLOSURE-EMAIL-FINAL-REPORT.md](SERVICES-SECTION-WPORG-CLOSURE-EMAIL-FINAL-REPORT.md), section 4. The `can_use_premium_code()` explanation is no longer needed.

## 4. Not changed
- Update: at the user's request, the same `can_use_premium_code()` call in `animated-text-block/includes/admin/Deal.php` was also removed (`return time() <= self::endTime();`). It is recorded in ATB's `.claude/CHANGELOG.md`.
