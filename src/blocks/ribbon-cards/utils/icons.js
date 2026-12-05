/**
 * Block icon — a ribbon band crossing a card's top-right corner.
 *
 * The ribbon is the block's whole identity, so it is the only element at full
 * strength; the card sits behind it as a low-opacity panel with an icon tile and a
 * title bar.
 *
 * **The band deliberately overhangs the card silhouette**, unlike the real block,
 * which clips its ribbon flush with `overflow: hidden`. Clipped variants read as a
 * dog-eared *page fold* rather than a ribbon: once the band's tips stop at the card's
 * edge, the leftover corner triangle merges with the card and the whole shape becomes
 * a document icon. Letting the tips break the silhouette is what makes it a band
 * crossing a corner instead of a corner being folded. A block icon is a symbol, not a
 * screenshot — legibility at 16px wins over matching the render.
 *
 * Geometry on a 24x24 grid: card 2.6,4.2 → 21.4,21.4 (rx 2.8). The band runs between
 * two 45° lines — outer through (12.8, 2) and inner through (10.4, 4.4) — giving a
 * perpendicular thickness of 2.4·√2 ≈ 3.39. Its far tip reaches x 22, overshooting the
 * card by 0.6 and still well inside the viewBox, so nothing depends on
 * `overflow: visible`. Icon tile 5.6,8.4 → 10,12.8; title 5.6→16 at y 15.4.
 *
 * The band clears the interior: by the tile's top edge (y 8.4) the inner line is at
 * x 12.8, and the tile ends at x 10.
 *
 * FILL-ONLY, and deliberately so — no `stroke` and no `fill='none'` anywhere. The
 * dashboard forces `fill: <primary> !important` on this svg
 * (bpl-tools/Admin/Blocks/style.scss:125) but leaves `stroke` untouched, so an icon
 * mixing the two renders two-toned there — which the old stroked card outline plus
 * filled band did.
 *
 * `fill='currentColor'` lets it invert automatically — near-black in the inserter,
 * white on a selected/dark background. Do NOT add bpl-tools' `bPlBlockIcon` class;
 * that forces the brand blue with !important.
 */
export const blockIcon = <svg xmlns='http://www.w3.org/2000/svg' width={24} height={24} viewBox='0 0 24 24' fill='currentColor'>
	{/* Card */}
	<rect x='2.6' y='4.2' width='18.8' height='17.2' rx='2.8' opacity='0.28' />

	{/* Ribbon band, tips breaking the card silhouette */}
	<path d='M12.8 2 L22 11.2 L19.6 13.6 L10.4 4.4 Z' />

	{/* Icon tile */}
	<rect x='5.6' y='8.4' width='4.4' height='4.4' rx='1.45' />

	{/* Title */}
	<rect x='5.6' y='15.4' width='10.4' height='2.2' rx='1.1' opacity='0.5' />
</svg>;
