# 06 — CPT, shortcode and ClipBoard

## Custom post type `services_section` (includes/ssbPlugin/inc/ShortCode.php → `ServicesSection\Shortcode::onInit`)
- label "Services Section", menu icon `dashicons-portfolio`, `public: true`, `publicly_queryable: false`, `exclude_from_search: true` (since 1.5.1: the posts have no front-end page, so they stay out of site search), `show_in_rest: true`.
- The admin menu slug `edit.php?post_type=services_section` is the parent of "Help & Demos".
- **template** (new posts only): always `[['services-section/services']]`. (The premium branch that used the selector block was removed. Free sites already got this template before.)
- **No template lock** since 2026-12-06 (WordPress.org review #48): `template_lock: 'all'` was removed. The CPT editor now shows the block inserter and the root mover/remove controls, so other blocks can be added. Posts saved before hold exactly one root block.
- `use_block_editor_for_post` (priority 999) forces the block editor for this CPT.

## Shortcode `[services_section id="123"]`
`renderShortcode($atts)`:
1. `intval(id)`. Returns '' if the id is 0 or the post does not exist.
2. If password-protected and no password entered, returns `get_the_password_form()`.
3. Status gate: `publish` → render. `private` → only if `current_user_can( 'read_post', $post_id )` (was `read_private_posts` until 2026-12-07). `draft`/`pending`/`future` → only if `edit_post`. Otherwise ''.
4. `displayContent()` (since 2026-12-06, WordPress.org review #38/#48), `parse_blocks(post_content)`, then:
   - post type `services_section`: `render_block()` of **every** top-level block, skipping the whitespace-only freeform items between blocks. An old post (one root block) gives byte-identical output.
   - any other post type: `render_block($blocks[0])` **only if** `$blocks[0]['blockName'] === 'services-section/services'`; otherwise ''.

Before 2026-12-06 the post type was not checked and any post's first block was rendered. Verified with wp-cli `do_shortcode` (in-memory fake posts, nothing saved): page 121 (first block SSB) and a CPT post give the same output as before; page 241 (first block ATB) and an unrelated post now give ''.

## Admin list column
`ServicesSection\CustomColumn` adds a "ShortCode" column (`#services-section-shortcode-<id>`). Clicking the readonly input runs a delegated click listener
(`src/bplugins-admin/post.js` → `build/admin-post.js`), which copies and shows "Copied Successfully!" for 1.5 s.

## Selector block (removed)
`services-section/services-selector` (`src/blocks/parent/`) was deleted on 2026-12-05. See docs/05.

## ClipBoard (src/components/ClipBoardCopy.js + ClipBoard.scss; the JS file was ClipBoard.js until 2026-12-06, renamed because Plugin Check mistakes that name for the clipboard.js library)
- Shown by the services Edit when `getCurrentPostType() === 'services_section'`: "Copy this shortcode…" and a button with `[services_section id=N]`.
- `writeToClipboard`: `navigator.clipboard.writeText`, falling back to a hidden textarea plus `execCommand('copy')` on the button's `ownerDocument` (works inside the editor iframe).
- Button text changes to "Copied Shortcode!" for 2 s.
