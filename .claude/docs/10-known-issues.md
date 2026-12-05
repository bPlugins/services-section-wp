# 10 — Known issues, risks and tech debt

Found during exploration on 2026-12-05. Items that the Pro cleanup (same day) fixed or made obsolete were moved to **Resolved**; numbering is kept. Severity: 🔴 high · 🟠 medium · 🟡 low.
"Verify" means the finding comes from reading the code and should be confirmed in a running site.

## Functional
1. 🟠 **Uninstall setting has no effect.** The dashboard Settings saves `ssbDeleteDataOnUninstall`, but there is no `uninstall.php`,
   `register_uninstall_hook` or Freemius `after_uninstall` handler, so no data is ever deleted. Files: `inc/RestAPI.php`, `inc/AdminMenu.php`.
5. 🟡 **Fragile hydration order in service/view.js.** It `JSON.parse`s the parent's `data-attributes` *outside* the try/catch. services/view.js
   removes that attribute after mounting. This works only because the child script's DOMContentLoaded listener is registered first. If the order flips, all items crash.
7. 🟡 **`circleBefore` default is malformed** in `service/block.json`: `bg`, `opacity`, `hovOpacity` and `border` sit outside `default`, so the stored default is only `{width,height}`. JS fallbacks hide this only while the attribute is undefined.
8. 🟡 **CSS "false" output.** Template literals such as `${showBorderDiv && \`background…\`}` and `${layout==='layout6' && …}` print the text `false` into the CSS. Browsers drop the invalid declaration, but the output is noisy. Files: services and service `Components/Common/Style.js`.
11. 🟡 **Shortcode renders any post ID.** There is no `post_type === 'services_section'` check, so `[services_section id=<any public post>]` renders that post's first block.
12. 🟡 **Changing a layout overwrites custom styling** of the parent and all children (`handleLayoutAttributes`). This is documented in the help text, but the loss cannot be undone apart from Ctrl+Z.
14. 🟡 **The frontend depends on JS.** All content is client-rendered from JSON, so there is no content without JS and SEO relies on crawler JS rendering.

## Security and hardening
18. 🟡 `services/render.php` uses `extract($attributes)` (it works, but this is poor practice).

## i18n / text
19. 🟡 `src/bplugins-admin/post.js` uses the text domain `'advanced-post-block'` (copy-paste) instead of `services-section`.
20. 🟡 Script translations are registered only for the editor script. The views and the dashboard are not translatable through JSON.
21. 🟡 Many hard-coded English strings: ClipBoard text, the "Upload Icon?" label, and the CustomColumn "ShortCode" / "Copy To Clipboard".
22. 🟡 Demo URL typo: `services-sectio-vertical-timeline-block` in `bplugins-admin/utils/data.js`.

## Build / repo
25. 🟡 Committed junk: `bash.exe.stackdump`, `services-section-block.zip`, and empty `readme.md` and `todo.txt`. `.gitignore` covers only node_modules.
26. 🟡 `gulp` and `gulp-freemius-deploy` are devDependencies, but there is no gulpfile.
27. 🟡 The admin dashboard is enqueued with hard-coded deps instead of `admin-dashboard.asset.php`.
28. 🟡 `SSB_VERSION = time()` only when the host is exactly `localhost`; other local domains (e.g. `*.local`) get the static version.
30. 🟡 `service/block.json` `title`/`desc` have a `selector` but no `source` (the selectors are inert; the values are stored in the comment delimiter).

## Time-bound
31. ℹ️ The BFCM deal page, promo banner and action link switch off automatically after **2026-12-07 23:59:59 UTC** (`SSB\Deal::END`).

## Resolved
- **#2** (Pro controls stay locked…) — 2026-12-05. Obsolete: `usePremiumInEditor` and all Pro-locked controls were removed.
- **#3** (Services/Service may be registered twice…) — 2026-12-05. Fixed: `src/blocks/index.js` and the `ssb-pro-blocks` bundle were deleted.
- **#4** (Disabling a block breaks existing content.…) — 2026-12-05. Obsolete: block enable/disable (`ssbBlocks`, dashboard Blocks page) was removed.
- **#6** (Enable Link always shows as on…) — 2026-12-05. Obsolete: the Enable Link control was removed.
- **#9** (`options.hideOn` has no UI…) — 2026-12-05. Obsolete: the Pro blocks were removed.
- **#10** (About Pro modal link…) — 2026-12-05. Fixed: the AboutProModal was removed; AdvertiseCard links use `#/pricing`.
- **#13** (Responsive breakpoint mismatch.…) — 2026-12-05. Obsolete: only the 768/576px blocks remain.
- **#15** (Raw SVG icon injection.…) — 2026-12-05. Obsolete: the Pro blocks were removed from this plugin (the issue may still exist in the Pro plugin).
- **#16** (`minimal-features` uses…) — 2026-12-05. Obsolete: Pro block removed (check the Pro plugin).
- **#17** (`ssbPremiumChecker` is registered…) — 2026-12-05. Fixed: the endpoint was removed.
- **#23** (Section heading typo in Feature Spotlight…) — 2026-12-05. Obsolete: Pro block removed.
- **#24** (`build/` contains a development build…) — 2026-12-05. Fixed: production build made on 2026-12-05.
- **#29** (The `ssb_restrict_free_user_access` guard…) — 2026-12-05. Obsolete: `includes/utility/functions.php` was deleted.

## Introduced / accepted by the Pro cleanup (2026-12-05)
- ℹ️ Attributes that lost their control (gaps, paddings, borders, shadows, typography, show/hide, isLink, isOpenInNewTab, animationDirection,
  showBorderDiv, contentBox padding/border, cardData radius, circle border/opacity) keep their saved values and render, but cannot be edited any more.
- ℹ️ The layout select labels for layout2–8 still read "Layout N - Pro" (`src/utils/options.js`). They appear only when a template already set that layout.
- ℹ️ Orphaned options `ssbBlocks`, `ssbUtils` may stay in existing databases (unused, harmless).
- ℹ️ `immer` is still in package.json although unused.
