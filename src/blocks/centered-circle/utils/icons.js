/**
 * Block icon — the layout's segmented ring around a solid core, over a centred title.
 *
 * Six dots on a circle stand in for the rotating dashed ring, the solid disc is the
 * gradient icon circle, and the centred bar below is the title — which is what marks
 * this block as the *centred* layout rather than a card grid.
 *
 * Dots rather than a `strokeDasharray` ring on purpose: see the fill-only note below,
 * and a 1.6-wide dash renders at ~1px at 16px and greys into a solid ring anyway.
 * Dots at r=1.3 stay individually visible.
 *
 * Geometry on a 24x24 grid: ring centre (12, 9.6) radius 6.5, dots every 60° from
 * -90°, core r=3.6, title bar y 19→21.3 centred on x=12. Content spans x 5.07→18.93
 * and y 1.8→21.3.
 *
 * FILL-ONLY, and deliberately so — no `stroke` and no `fill='none'` anywhere. The
 * dashboard forces `fill: <primary> !important` on this svg
 * (bpl-tools/Admin/Blocks/style.scss) but leaves `stroke` alone, so an icon mixing
 * the two renders two-toned there: purple fills next to dark strokes. Solid shapes
 * differentiated by `opacity` stay single-toned in the inserter, on the dashboard,
 * and on the selector's coloured tiles.
 *
 * `fill='currentColor'` lets it invert automatically — near-black in the inserter,
 * white on a selected/dark background. Do NOT add bpl-tools' `bPlBlockIcon` class;
 * that forces the brand blue with !important.
 */
export const blockIcon = <svg xmlns='http://www.w3.org/2000/svg' width={24} height={24} viewBox='0 0 24 24' fill='currentColor'>
	{/* Segmented ring */}
	<circle cx='12' cy='3.1' r='1.3' opacity='0.55' />
	<circle cx='17.63' cy='6.35' r='1.3' opacity='0.55' />
	<circle cx='17.63' cy='12.85' r='1.3' opacity='0.55' />
	<circle cx='12' cy='16.1' r='1.3' opacity='0.55' />
	<circle cx='6.37' cy='12.85' r='1.3' opacity='0.55' />
	<circle cx='6.37' cy='6.35' r='1.3' opacity='0.55' />

	{/* Icon core */}
	<circle cx='12' cy='9.6' r='3.6' />

	{/* Title */}
	<rect x='6.5' y='19' width='11' height='2.3' rx='1.15' />
</svg>;
