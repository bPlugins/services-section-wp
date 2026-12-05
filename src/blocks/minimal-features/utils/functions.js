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
 * Sanitize a user supplied link.
 *
 * `sanitizeURL` from bpl-tools only accepts http(s) and root-relative paths, so
 * in-page anchors (the '#' default) and mailto:/tel: links are allowed through
 * here before delegating to it. Returns undefined for anything unsafe so the
 * `href` attribute is dropped entirely rather than rendered as `href="null"`.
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
 * Sanitize RichText output before it is injected on the frontend.
 *
 * The editor restricts RichText to bold / italic / link (see RichText.js), which
 * is exactly the subset `sanitizeHTML` keeps — so this is lossless and the
 * frontend always matches the editor.
 *
 * @param {string} html
 * @return {string}
 */
export const getSafeHTML = html => (html ? sanitizeHTML(String(html)) : '');
