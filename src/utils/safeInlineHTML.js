import { escapeHTML } from '../../../bpl-tools/utils/common';
import { sanitizeURL } from './sanitizeURL';

/**
 * Inline HTML for the service title and description on the frontend.
 *
 * Runs the shared bpl-tools escapeHTML() first (same allowed tags as before: b, strong, i, em, span, a, br;
 * every other tag is shown as text), then rebuilds each allowed tag with only its quoted allowed attributes
 * (style, href, target, rel, class). This also drops what escapeHTML() lets through: unquoted attributes
 * (for example `onclick=…`) and links with an unsafe protocol (`javascript:`, `data:`, …).
 * Text, tags and quoted allowed attributes stay as they are, so normal content renders the same.
 */
const ALLOWED_TAG = /<(b|strong|i|em|span|a|br)\b([^>]*)>/gi;
const QUOTED_ATTR = /([a-z0-9-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/gi;
const ALLOWED_ATTRS = ['style', 'href', 'target', 'rel', 'class'];

export const safeInlineHTML = (input = '') => escapeHTML(input).replace(ALLOWED_TAG, (tag, tagName, attrs) => {
	let kept = '';

	attrs.replace(QUOTED_ATTR, (attr, name, doubleQuoted, singleQuoted) => {
		const attrName = name.toLowerCase();
		const value = undefined !== doubleQuoted ? doubleQuoted : singleQuoted;

		// An empty href stays (as before); a non-empty one must pass sanitizeURL().
		if (ALLOWED_ATTRS.includes(attrName) && ('href' !== attrName || !value.trim() || sanitizeURL(value))) {
			kept += ` ${attr}`;
		}

		return attr;
	});

	return `<${tagName}${kept}>`;
});
