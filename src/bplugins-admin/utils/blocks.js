/**
 * blocks.js — the block list handed to bpl-tools' Admin/Blocks toggle grid.
 *
 * Shaped from the shared registry in src/utils/blocks.js so the dashboard, the
 * parent selector and the Pro editor bundle can never drift out of sync. Blocks
 * flagged `hidden` (parent-inserted children such as `service`) are left out —
 * they follow their parent's state and are not independently toggleable.
 *
 * `name` is the build/blocks/<name> folder name, which is exactly what gets stored
 * in the `ssbBlocks` option and read back as SSB_BLOCK_DATA.disabledBlocks.
 *
 * No `docs` (or `demo`) key is set on purpose: bpl-tools' Admin/Blocks renders the
 * documentation action icon only when `docs` is truthy, so omitting it keeps that
 * icon off the dashboard cards. The docs URL itself still lives in src/utils/data.js
 * for the blocks' inspector HelpPanel.
 */

import { selectableBlocks } from '../../utils/blocks';

export default selectableBlocks.map(({ name, title, icon, isPremium, required }) => ({
	name,
	title,
	icon,
	isPremium: !!isPremium,
	required: !!required,
	status: 'published',
}));
