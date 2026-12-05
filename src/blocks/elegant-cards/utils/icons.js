/**
 * Block icon — the editorial header stacked above two ringed-icon cards.
 *
 * A short centred eyebrow bar and a longer heading bar sit above two panels, each
 * carrying an icon disc. The header is what separates this block from the other card
 * grids — it is the only one with `isEyebrow` / `isHeading` above the cards — so it
 * gets a third of the height rather than a token rule.
 *
 * Geometry on a 24x24 grid: eyebrow x 9.6→14.4, heading x 6→18, panels 2.6→11.2 and
 * 12.8→21.4 spanning y 10→21.4, icon discs centred at (6.9, 14.2) and (17.1, 14.2).
 * Content spans x 2.6→21.4 and y 2.4→21.4.
 *
 * FILL-ONLY, and deliberately so — no `stroke` and no `fill='none'` anywhere. The
 * dashboard forces `fill: <primary> !important` on this svg
 * (bpl-tools/Admin/Blocks/style.scss:125) but leaves `stroke` untouched, so an icon
 * mixing the two renders two-toned there: brand-purple fills beside dark strokes.
 * The panels are low-opacity solids and the icons are discs for exactly that reason
 * — solids differentiated by `opacity` stay single-toned in the inserter, on the
 * dashboard, and on the selector's coloured tiles.
 *
 * `fill='currentColor'` lets it invert automatically — near-black in the inserter,
 * white on a selected/dark background. Do NOT add bpl-tools' `bPlBlockIcon` class;
 * that forces the brand blue with !important.
 */
export const blockIcon = <svg xmlns='http://www.w3.org/2000/svg' width={24} height={24} viewBox='0 0 24 24' fill='currentColor'>
	{/* Eyebrow + heading */}
	<rect x='9.6' y='2.4' width='4.8' height='1.7' rx='0.85' opacity='0.5' />
	<rect x='6' y='5.4' width='12' height='2.4' rx='1.2' />

	{/* Cards */}
	<rect x='2.6' y='10' width='8.6' height='11.4' rx='2.2' opacity='0.28' />
	<rect x='12.8' y='10' width='8.6' height='11.4' rx='2.2' opacity='0.28' />

	{/* Ringed icons */}
	<circle cx='6.9' cy='14.2' r='1.75' />
	<circle cx='17.1' cy='14.2' r='1.75' />
</svg>;
