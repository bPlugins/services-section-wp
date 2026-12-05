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

/**
 * Build the corner glow's radial gradient.
 *
 * The original is `radial-gradient(circle, rgba(56,189,248,.4), transparent 70%)`.
 * Colour (including its alpha) comes straight from a ColorControl, so no colour
 * maths is needed; `spread` is the percentage at which the fade reaches
 * transparent. Perceived strength is then driven by the Intensity / Hover
 * Intensity opacity controls.
 *
 * @param {string} color
 * @param {number} spread Percentage 0-100.
 * @return {string}
 */
export const getGlowGradient = (color, spread) => {
	const stop = Number.isFinite(Number(spread)) ? Number(spread) : 70;

	return `radial-gradient(circle, ${color || 'transparent'}, transparent ${stop}%)`;
};
