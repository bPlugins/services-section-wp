# Free + Pro both active: change and test report (2026-12-09)

## Request
No special code for Pro in the free plugin. The free plugin and Services Section Pro must both be able to be active. Change only this. No version change, no commit.

## Change (1 file)
`plugin.php`: removed the Pro guard, which was the `if ( ! ( in_array( 'services-section-pro/plugin.php', active_plugins ) || network check ) ) { … }` wrapper, and its comment. The code inside is unchanged, only de-indented. `git diff -w plugin.php` shows only 3 deleted lines:
- the comment,
- the `if (…) {` line,
- the closing `}`.

The free plugin now always loads, whether Pro is active or not.

Not changed on purpose: `uninstall.php` still keeps the data when the `services-section-pro` folder exists. That check does not stop both plugins being active. It only stops "Delete" of the free plugin from wiping the post type and options that Pro also uses.

## Tests

### 1. Free plugin alone (old users)
| Check | Result |
|---|---|
| PHP lint `plugin.php` | No syntax errors |
| Plugin active, constants, blocks, CPT, shortcode | All loaded from `services-section` |
| UI capture editor + frontend vs the previous run | 0 JSON differences, all screenshots identical |
| UI capture admin vs the previous run (29,390 values) | 0 JSON differences. Pixels: only `editor-inspector-child.png` 0.15% (known Font Awesome anti-aliasing) |
| debug.log | 0 new lines |

### 2. Free + Pro both active
The real Pro plugin is not on this machine. The test used a temporary **stand-in Pro** made from commit `7256aed`: the 1.4.8 code with the full Freemius SDK in premium mode, installed as `services-section-pro`. A temporary mu-plugin blocked all outgoing HTTP, so nothing was sent to Freemius or WordPress.org.

| Check | Result |
|---|---|
| Both plugins active | Yes, both stay active (also after loading admin pages; Freemius did not deactivate the free plugin) |
| Fatal error / name clash | None. Pro uses `SSB_*`, `ss_fs` and the `SSB` namespace; free uses `SERVICES_SECTION_*` and `ServicesSection` |
| Blocks `services-section/services` and `/service` | Registered by Pro (Pro loads first, alphabetical order). The free registration is refused: **2 PHP notices per request** ("Block type … is already registered", only with WP_DEBUG) |
| Frontend pages 121, 241 | Render (3 cards each) with **Pro's** scripts and Pro's Font Awesome |
| Editor | Works. Blocks: Services Section, Service, Services Section Selector (Pro). The "Upgrade to PRO" modal on layouts 2–8 comes from the unlicensed stand-in, not from the free plugin |
| Post type `services_section` | Registered by both. The free plugin's registration runs last and wins |
| Shortcode `[services_section]` | Free plugin's (`ServicesSection\Shortcode`) |
| Help & Demos | Two menu items. The free plugin's legacy redirect sends Pro's `page=ssb_demo_page` to the free page (302), so **Pro's Help page cannot be opened** |
| Plugins screen | The stand-in's Freemius adds "Upgrade / Activate License / Opt Out" links to the free plugin's row too |

## Risks when both are active (recorded in docs/10 #32; not fixed, the request was to change nothing else)
1. **Same block names:** Pro's blocks win. While Pro is active, the free plugin's 1.5.0 fixes do not run on the frontend: the bundled hover image instead of Imgur, safe title/description output, and FA 6.7.2. The stand-in still loaded `i.imgur.com/i6qCSdM.png`. A real Pro that is newer than 1.4.8 may differ.
2. **2 PHP notices per request** while WP_DEBUG is on.
3. **`ssb_demo_page` redirect:** if the real Pro still uses that slug, its Help & Demos page cannot be opened while the free plugin is active.

These results come from the stand-in. Repeat the test with the real Services Section Pro before release.

## Clean-up (site restored)
- Stand-in Pro deactivated and its folder deleted (its uninstall code never ran).
- mu-plugin and the `mu-plugins` folder removed.
- `active_plugins` restored exactly.
- Options list unchanged. The existing `fs_accounts` record (from 2026-12-05) only got newer timestamps.
- Auto-drafts 391–395 deleted.
- Test session token deleted.
- Afterwards, free alone: blocks, CPT and shortcode all owned by the free plugin, pages return 200, 0 debug.log lines.

## Not done
No commit, no version change, `services-section.zip` not rebuilt.

## Docs updated
CHANGELOG.md, docs/02-architecture.md, docs/10-known-issues.md (#32), docs/11-feature-file-map.md.
