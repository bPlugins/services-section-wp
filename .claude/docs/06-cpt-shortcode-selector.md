# 06 — CPT, shortcode and ClipBoard

## Custom post type `services_section` (includes/ssbPlugin/inc/ShortCode.php → `SSB\Shortcode::onInit`)
- label "Services Section", menu icon `dashicons-portfolio`, `public: true`, `publicly_queryable: false`, `show_in_rest: true`.
- The admin menu slug `edit.php?post_type=services_section` is also the Freemius menu slug and the parent of "Help & Demos" and "Black Friday".
- **template** (new posts only): always `[['services-section/services']]`. (The premium branch that used the selector block was removed. Free sites already got this template before.)
- `template_lock: 'all'` pins the single root block (only `$blocks[0]` is ever rendered).
- `use_block_editor_for_post` (priority 999) forces the block editor for this CPT.

## Shortcode `[services_section id="123"]`
`ssb_shortcode($atts)`:
1. `intval(id)`. Returns '' if the id is 0 or the post does not exist.
2. If password-protected and no password entered, returns `get_the_password_form()`.
3. Status gate: `publish` → render. `private` → only if `read_private_posts`. `draft`/`pending`/`future` → only if `edit_post`. Otherwise ''.
4. `displayContent()`: `parse_blocks(post_content)` → `render_block($blocks[0])`.

The post type is **not** checked, so any post ID works (see docs/10). Left unchanged on purpose (unrelated to the Pro cleanup).

## Admin list column
`SSB\CustomColumn` adds a "ShortCode" column. Clicking the readonly input runs `window.copyBPlAdminShortcode(id)`
(`src/bplugins-admin/post.js` → `build/admin-post.js`), which copies and shows "Copied Successfully!" for 1.5 s.

## Selector block (removed)
`services-section/services-selector` (`src/blocks/parent/`) was deleted on 2026-12-05. See docs/05.

## ClipBoard (src/components/ClipBoard.js + .scss)
- Shown by the services Edit when `getCurrentPostType() === 'services_section'`: "Copy this shortcode…" and a button with `[services_section id=N]`.
- `writeToClipboard`: `navigator.clipboard.writeText`, falling back to a hidden textarea plus `execCommand('copy')` on the button's `ownerDocument` (works inside the editor iframe).
- Button text changes to "Copied Shortcode!" for 2 s.
