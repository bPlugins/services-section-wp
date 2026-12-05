/**
 * Block icon — three stacked panels stepping down-right.
 *
 * The block is cards sitting on an offset accent layer that slides further out on
 * hover, so the icon is pure stacking: three identical panels at a constant 3.2-unit
 * diagonal step, fading toward the back. Three steps rather than the previous two
 * because two rounded rectangles at one offset also read as "duplicate" or "copy";
 * a third step makes the direction of travel unambiguous.
 *
 * No inner icon or text detail on purpose — at 16px anything inside the front panel
 * shrinks the panels until the offset, which is the whole point, disappears.
 *
 * Geometry on a 24x24 grid: panels 12.4 square with rx 2.6 at (2.6, 2.6), (5.8, 5.8)
 * and (9, 9), so content spans 2.6→21.4 on both axes and is exactly centred. Opacity
 * steps 1 → 0.55 → 0.3 front to back.
 *
 * FILL-ONLY, and deliberately so — no `stroke` and no `fill='none'` anywhere. The
 * dashboard forces `fill: <primary> !important` on this svg
 * (bpl-tools/Admin/Blocks/style.scss:125) but leaves `stroke` untouched, so an icon
 * mixing the two renders two-toned there. Depth here comes from `opacity`, which is
 * unaffected by that override, so the stack reads correctly in every surface.
 *
 * `fill='currentColor'` lets it invert automatically — near-black in the inserter,
 * white on a selected/dark background. Do NOT add bpl-tools' `bPlBlockIcon` class;
 * that forces the brand blue with !important.
 */
export const blockIcon = <svg xmlns='http://www.w3.org/2000/svg' width={24} height={24} viewBox='0 0 24 24' fill='currentColor'>
	{/* Back accent layer */}
	<rect x='9' y='9' width='12.4' height='12.4' rx='2.6' opacity='0.3' />

	{/* Middle layer */}
	<rect x='5.8' y='5.8' width='12.4' height='12.4' rx='2.6' opacity='0.55' />

	{/* Card */}
	<rect x='2.6' y='2.6' width='12.4' height='12.4' rx='2.6' />
</svg>;
