/**
 * Block icon — a vertical rail with three solid nodes, each trailing its card.
 *
 * The rail is what names the block, so it runs the full height with three indicator
 * nodes on it and a bar per node standing in for the hover-sliding card.
 *
 * Nodes are solid discs, not rings. Rings would echo `centered-circle`, whose icon is
 * built from a ring and a disc, and at 16px a 1.6-wide ring stroke closes up into a
 * disc anyway — so the distinction was cosmetic while costing legibility.
 *
 * Geometry on a 24x24 grid: rail x 5.25→6.75 spanning y 3.6→20.4; nodes r 2.3 centred
 * at (6, 5.2), (6, 12) and (6, 18.8); bars x 11→21.4, each 2.8 tall and vertically
 * centred on its node. Content spans x 3.7→21.4 and y 2.9→21.1.
 *
 * FILL-ONLY, and deliberately so — no `stroke` and no `fill='none'` anywhere. The
 * dashboard forces `fill: <primary> !important` on this svg
 * (bpl-tools/Admin/Blocks/style.scss:125) but leaves `stroke` untouched, so an icon
 * mixing the two renders two-toned there: brand-purple fills beside dark strokes.
 * The previous ringed nodes hit exactly that.
 *
 * `fill='currentColor'` lets it invert automatically — near-black in the inserter,
 * white on a selected/dark background. Do NOT add bpl-tools' `bPlBlockIcon` class;
 * that forces the brand blue with !important.
 */
export const blockIcon = <svg xmlns='http://www.w3.org/2000/svg' width={24} height={24} viewBox='0 0 24 24' fill='currentColor'>
	{/* Rail */}
	<rect x='5.25' y='3.6' width='1.5' height='16.8' rx='0.75' opacity='0.45' />

	{/* Indicator nodes */}
	<circle cx='6' cy='5.2' r='2.3' />
	<circle cx='6' cy='12' r='2.3' />
	<circle cx='6' cy='18.8' r='2.3' />

	{/* Cards */}
	<rect x='11' y='3.8' width='10.4' height='2.8' rx='1.4' opacity='0.55' />
	<rect x='11' y='10.6' width='10.4' height='2.8' rx='1.4' opacity='0.55' />
	<rect x='11' y='17.4' width='10.4' height='2.8' rx='1.4' opacity='0.55' />
</svg>;
