/**
 * Block icon — the spotlight disc dominating a tile, above a chip and a button.
 *
 * The corner glow is this layout's signature, so the disc is drawn at full strength
 * and large enough to be the first thing read. The chip is the gradient icon and the
 * pill is the button.
 *
 * This is the icon that has to stay distinct from `glow-cards`, which shares the
 * corner-glow idea. The split: **spotlight leads with the big soft disc and a button,
 * glow-cards leads with the sliding arrow.** Both keeping a corner blob plus an arrow
 * made them near-identical at 16px, so each gives up one element.
 *
 * Geometry on a 24x24 grid: tile 2.6,3.4 → 21.4,20.6 (rx 3); disc centred (17.4, 8)
 * r 3.9, which keeps it inside the tile and clear of the chip (chip ends x 11, disc
 * starts x 13.5); chip 6,6.6 → 11,11.6; title bar y 12.8; button pill 6,16 → 12.4,18.4.
 *
 * FILL-ONLY, and deliberately so — no `stroke` and no `fill='none'` anywhere. The
 * dashboard forces `fill: <primary> !important` on this svg
 * (bpl-tools/Admin/Blocks/style.scss:125) but leaves `stroke` untouched, so an icon
 * mixing the two renders two-toned there. The tile is a low-opacity solid rather than
 * a stroked outline for exactly that reason.
 *
 * `fill='currentColor'` lets it invert automatically — near-black in the inserter,
 * white on a selected/dark background. Do NOT add bpl-tools' `bPlBlockIcon` class;
 * that forces the brand blue with !important.
 */
export const blockIcon = <svg xmlns='http://www.w3.org/2000/svg' width={24} height={24} viewBox='0 0 24 24' fill='currentColor'>
	{/* Tile */}
	<rect x='2.6' y='3.4' width='18.8' height='17.2' rx='3' opacity='0.28' />

	{/* Corner spotlight */}
	<circle cx='17.4' cy='8' r='3.9' />

	{/* Gradient icon chip */}
	<rect x='6' y='6.6' width='5' height='5' rx='1.6' />

	{/* Title */}
	<rect x='6' y='12.8' width='9.6' height='1.9' rx='0.95' opacity='0.5' />

	{/* Button */}
	<rect x='6' y='16' width='6.4' height='2.4' rx='1.2' />
</svg>;
