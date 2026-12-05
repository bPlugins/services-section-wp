import { produce } from 'immer';

import { sanitizeHTML, sanitizeURL } from '../../../../../bpl-tools/utils/common';

/**
 * Immutable deep setter. Path segments may be object keys or array indices.
 *
 * updateData(styles, '#fff', 'title', 'color')   -> styles.title.color = '#fff'
 * updateData(cards, 'Hi', 2, 'title')            -> cards[2].title = 'Hi'
 * updateData(anything, value)                    -> value
 */
export const updateData = (attr, value, ...props) => {
	if (props.length === 0) {
		return value;
	}
	const [currentProp, ...remainingProps] = props;
	if (remainingProps.length === 0) {
		return produce(attr, draft => {
			draft[currentProp] = value;
		});
	}
	return produce(attr, draft => {
		if (!Object.prototype.hasOwnProperty.call(draft, currentProp)) {
			draft[currentProp] = {};
		}
		draft[currentProp] = updateData(draft[currentProp], value, ...remainingProps);
	});
};

/**
 * Sanitize RichText output before it is injected on the frontend.
 *
 * The editor restricts RichText to bold / italic / link (see utils/options.js),
 * which is exactly the subset `sanitizeHTML` keeps — so this is lossless and the
 * frontend always matches the editor.
 *
 * @param {string} html
 * @return {string}
 */
export const getSafeHTML = html => (html ? sanitizeHTML(String(html)) : '');

/**
 * Sanitize a user supplied link.
 *
 * `sanitizeURL` from bpl-tools only accepts http(s) and root-relative paths, so
 * in-page anchors (the '#' default on every stock card) and mailto:/tel: links are
 * allowed through here before delegating to it. Returns undefined for anything
 * unsafe (e.g. `javascript:`) so the `href` attribute is dropped entirely rather
 * than rendered as `href="null"`.
 *
 * @param {string} url
 * @return {string|undefined}
 */
export const getSafeLink = url => {
	if (!url) {
		return undefined;
	}

	const value = String(url).trim();

	if (!value) {
		return undefined;
	}

	if (value.startsWith('#') || /^(mailto:|tel:)/i.test(value)) {
		return value;
	}

	return sanitizeURL(value) || undefined;
};

/**
 * Does this RichText fragment already contain an anchor?
 *
 * RichText permits `core/link`, so a title can carry its own inline link. Wrapping
 * such a title in the card-level anchor would nest `<a>` inside `<a>` — invalid
 * HTML that browsers repair by closing the outer anchor early, visibly breaking
 * the title. When this returns true the card-level anchor is skipped for the title
 * and the author's inline link wins.
 *
 * @param {string} html
 * @return {boolean}
 */
export const hasInlineLink = html => /<a[\s>]/i.test(html || '');

/**
 * Block-level alignment -> the flex `align-items` value that positions the
 * fixed-size icon tile and the shrink-to-fit button the same way `text-align`
 * positions inline content.
 *
 * Flex alignment rather than `margin: 0 auto` is deliberate: auto margins beat
 * `align-items`, so they would silently make the Alignment control a no-op for
 * exactly those elements.
 *
 * @param {string} alignment 'left' | 'center' | 'right'
 * @return {string}
 */
export const getFlexAlign = alignment => {
	if ('center' === alignment) {
		return 'center';
	}
	if ('right' === alignment) {
		return 'flex-end';
	}
	return 'flex-start';
};

/**
 * Geometry for the folded corner ribbon.
 *
 * The ribbon is a plain band — `width` long, `size` thick — absolutely positioned
 * over one corner of the card and rotated. What makes it read as a folded corner
 * is that its **centre sits on the corner's diagonal**, so the band meets both
 * edges symmetrically and its two tips are clipped by the card's `overflow:
 * hidden`.
 *
 * Placing the centre `offset` away from both edges means:
 *
 *   centre y = offset + size / 2          <- follows from `top: offset`
 *   centre x = cardWidth - offset - size / 2
 *
 * and since the box is `width` wide, the horizontal inset that produces that
 * centre is:
 *
 *   inset = offset + size / 2 - width / 2
 *
 * With the original's 16 / 30 / 130 that is `16 + 15 - 65 = -34px`, which is
 * exactly the hand-tuned `right: -34px` in the reference CSS. Deriving it is what
 * keeps the three controls consistent with each other instead of leaving a magic
 * number the user can desynchronise.
 *
 * This is also why `size` is an explicit height rather than something padding
 * grows: CSS cannot read an element's own computed height back into a `calc()`, so
 * an implicit height would make the inset above impossible to derive.
 *
 * `top-right` and `bottom-left` rotate clockwise; the other two are mirrored, so
 * they take the negative angle. At the default 45° the band runs corner to corner;
 * the centre stays on the diagonal at any angle, so other values simply tilt the
 * band across the same corner.
 *
 * @param {Object} ribbon `styles.ribbon`.
 * @return {string} Declarations for the ribbon's own rule.
 */
export const getRibbonGeometryCSS = ribbon => {
	const num = (value, fallback) => (Number.isFinite(Number(value)) ? Number(value) : fallback);

	const position = ribbon?.position || 'top-right';
	const width = num(ribbon?.width, 130);
	const size = num(ribbon?.size, 30);
	const offset = num(ribbon?.offset, 16);
	const angle = num(ribbon?.angle, 45);

	const [vSide, hSide] = position.split('-');
	const inset = offset + (size / 2) - (width / 2);
	const isClockwise = 'top-right' === position || 'bottom-left' === position;

	return `
		width: ${width}px;
		height: ${size}px;
		${'bottom' === vSide ? 'bottom' : 'top'}: ${offset}px;
		${'left' === hSide ? 'left' : 'right'}: ${inset}px;
		${angle ? `transform: rotate(${isClockwise ? angle : -angle}deg);` : ''}
	`;
};

/**
 * Normalise an icon's SVG markup before it is injected.
 *
 * `IconLibrary` hands back each set's raw markup, and two of the three bundled
 * sets carry root attributes that fight the block's own icon styling. Surveyed
 * across all 4,354 icons in bpl-tools:
 *
 *   Bootstrap (2049/2049) : `id="star"` on the root
 *   Lucide      (260/260) : `width="24" height="24"`, `class="lucide … customizable"`,
 *                           and a `data-v-…` scope attribute
 *   Font Awesome          : clean
 *
 * Consequences, all triggered simply by picking a different icon:
 *
 *   - `id` duplicates the moment two cards (or two blocks on a page) use the same
 *     Bootstrap icon — invalid HTML that also hijacks any `#id` CSS/JS/anchor.
 *   - `class` is foreign markup any theme or plugin styling `.lucide`,
 *     `.lucide-icon` or `.customizable` can hook, overriding the icon's size,
 *     colour and spacing.
 *   - `width`/`height` mean the Icon Size control only wins because CSS outranks
 *     presentation attributes. Removing them makes the control the single source of
 *     truth rather than relying on that.
 *
 * Only the **root** tag is touched. That is deliberate and verified safe: the
 * bundled sets have zero child `id`s and zero `url(#…)` references, so nothing
 * internal (a gradient, a mask, a clip path) can be broken by dropping a root id.
 * Anything the icon needs to paint — `viewBox`, `fill`, `stroke`, `stroke-width`,
 * `stroke-linecap`, `stroke-linejoin` — is left untouched, which is why the
 * `fill="none"` outline detection in style.scss still works.
 *
 * This is **not** a security sanitiser; it is safe only because the markup comes
 * from bundled data. Add bpl-tools' `SVGSanitizer` if icons ever become pasted.
 *
 * @param {string} svg Raw SVG markup.
 * @return {string} Markup with the conflicting root attributes removed.
 */
export const getIconMarkup = svg => {
	if (!svg) {
		return '';
	}

	const markup = String(svg);
	const rootEnd = markup.indexOf('>');

	if (rootEnd < 0) {
		return markup;
	}

	const root = markup
		.slice(0, rootEnd + 1)
		.replace(/\s(?:id|class|width|height)\s*=\s*(?:"[^"]*"|'[^']*')/gi, '')
		.replace(/\sdata-v-[\w-]+\s*=\s*(?:"[^"]*"|'[^']*')/gi, '');

	return root + markup.slice(rootEnd + 1);
};
