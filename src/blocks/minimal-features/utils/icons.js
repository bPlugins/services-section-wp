/**
 * Block icon — one feature's anatomy, left-aligned, with the accent bar leading.
 *
 * The block is a minimal grid of top-left icons with a short accent bar under each.
 * The icon shows a single feature rather than a repeated grid: at 16px two columns of
 * three marks (the previous version) merged into a six-dot smudge, and the accent bar
 * — the one element that identifies this block — was the first thing to go.
 *
 * The accent bar is therefore full strength and the text bars are dropped back to
 * 0.5, which also makes this the only icon in the set with no card silhouette at all.
 * That absence is the point: it is the "minimal" layout, and it reads as flat
 * left-aligned content next to seven card-based siblings.
 *
 * Geometry on a 24x24 grid: icon tile 2.8,3.4 → 8,8.6 (rx 1.7); accent bar 2.8→10 at
 * y 10.6→12.7; title 2.8→21.2 at y 14.8; description 2.8→16 at y 18.4. Content spans
 * x 2.8→21.2 and y 3.4→20.6.
 *
 * FILL-ONLY, and deliberately so — no `stroke` and no `fill='none'` anywhere. The
 * dashboard forces `fill: <primary> !important` on this svg
 * (bpl-tools/Admin/Blocks/style.scss:125) but leaves `stroke` untouched, so an icon
 * mixing the two renders two-toned there.
 *
 * `fill='currentColor'` lets it invert automatically — near-black in the inserter,
 * white on a selected/dark background. Do NOT add bpl-tools' `bPlBlockIcon` class;
 * that forces the brand blue with !important.
 */
export const blockIcon = <svg xmlns='http://www.w3.org/2000/svg' width={24} height={24} viewBox='0 0 24 24' fill='currentColor'>
	{/* Icon */}
	<rect x='2.8' y='3.4' width='5.2' height='5.2' rx='1.7' />

	{/* Accent bar — this layout's signature */}
	<rect x='2.8' y='10.6' width='7.2' height='2.1' rx='1.05' />

	{/* Title + description */}
	<rect x='2.8' y='14.8' width='18.4' height='2.2' rx='1.1' opacity='0.5' />
	<rect x='2.8' y='18.4' width='13.2' height='2.2' rx='1.1' opacity='0.5' />
</svg>;
