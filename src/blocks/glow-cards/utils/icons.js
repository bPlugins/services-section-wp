/**
 * Block icon — the hover arrow leading a card, with a glow dot in the corner.
 *
 * This block's two distinguishing features are the corner glow and the arrow that
 * slides on hover. The arrow gets the strongest read because it is the one thing
 * `feature-spotlight` does not show: that block leads with a large spotlight disc and
 * a button pill, this one leads with the arrow and keeps the glow to a small dot.
 * Giving both a big corner blob made them near-indistinguishable at 16px.
 *
 * The arrow is a pill shaft plus a triangle head rather than a stroked path with
 * `strokeLinecap`, so it survives the fill-only rule below.
 *
 * Geometry on a 24x24 grid: card 2.6,3.4 → 21.4,20.6 (rx 3); glow dot centred
 * (18, 7.2) r 2.4; chip 6,6.6 → 10.8,11.4; arrow shaft 6→13.4 at y 16.1→17.8 with the
 * head spanning x 13.2→17.6 and y 14.2→19.7, centred on the shaft's axis (y 16.95).
 *
 * FILL-ONLY, and deliberately so — no `stroke` and no `fill='none'` anywhere. The
 * dashboard forces `fill: <primary> !important` on this svg
 * (bpl-tools/Admin/Blocks/style.scss:125) but leaves `stroke` untouched, so an icon
 * mixing the two renders two-toned there. The old version's stroked card outline plus
 * filled wedge hit exactly that.
 *
 * `fill='currentColor'` lets it invert automatically — near-black in the inserter,
 * white on a selected/dark background. Do NOT add bpl-tools' `bPlBlockIcon` class;
 * that forces the brand blue with !important.
 */
export const blockIcon = <svg xmlns='http://www.w3.org/2000/svg' width={24} height={24} viewBox='0 0 24 24' fill='currentColor'>
	{/* Card */}
	<rect x='2.6' y='3.4' width='18.8' height='17.2' rx='3' opacity='0.28' />

	{/* Corner glow */}
	<circle cx='18' cy='7.2' r='2.4' opacity='0.55' />

	{/* Tinted icon chip */}
	<rect x='6' y='6.6' width='4.8' height='4.8' rx='1.5' />

	{/* Sliding arrow */}
	<rect x='6' y='16.1' width='7.4' height='1.7' rx='0.85' />
	<path d='M13.2 14.2 L17.6 16.95 L13.2 19.7 Z' />
</svg>;
