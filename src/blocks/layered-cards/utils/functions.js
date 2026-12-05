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
 * in-page anchors and mailto:/tel: links are allowed through here before
 * delegating to it. Returns undefined for anything unsafe (e.g. `javascript:`) so
 * the `href` attribute is dropped entirely rather than rendered as `href="null"`.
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
 * fixed-width children (the icon tile, the shrink-to-fit button) the same way
 * `text-align` positions inline content.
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
 * Flip the sign of a CSS length.
 *
 * The accent layer's `inset` needs its overhang expressed as a negative on the
 * right/bottom edges. Negating textually rather than prefixing `-` keeps a value
 * the author typed as already-negative from becoming `--18px` (invalid); instead
 * it flips the overhang inward, which is the sensible reading.
 *
 * @param {string} value
 * @return {string}
 */
export const negateLength = value => {
	const raw = String(value ?? '').trim();

	if (!raw || /^-?0[a-z%]*$/i.test(raw)) {
		return raw || '0px';
	}

	return raw.startsWith('-') ? raw.slice(1) : `-${raw}`;
};
