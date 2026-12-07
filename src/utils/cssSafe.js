/**
 * Makes block attributes safe to write into the block's <style> text.
 *
 * Style.js builds CSS from saved attribute values. A value such as `red;}body{...}`
 * would otherwise close the block's rule and add CSS for the whole page.
 * This returns a deep copy in which every string value has control characters and
 * `{ } < > ;` removed. Values under a key named `url` keep `{ } ;` because bpl-tools
 * writes them inside a quoted `url('...')` (and strips quotes and parentheses there).
 *
 * Real CSS values (colours, sizes, gradients, rgba(), font names, image URLs) never
 * contain these characters, so the CSS of existing blocks stays exactly the same.
 * Only used for building CSS: the saved attributes are not changed.
 */
// eslint-disable-next-line no-control-regex
const UNSAFE = /[\u0000-\u001F\u007F{}<>;]/g;
// eslint-disable-next-line no-control-regex
const UNSAFE_URL = /[\u0000-\u001F\u007F<>]/g;

const clean = (value, key) => {
	if ('string' === typeof value) {
		return value.replace('url' === key ? UNSAFE_URL : UNSAFE, '');
	}
	if (Array.isArray(value)) {
		return value.map((item) => clean(item));
	}
	if (value && 'object' === typeof value) {
		const copy = {};
		Object.keys(value).forEach((k) => {
			copy[k] = clean(value[k], k);
		});
		return copy;
	}
	return value;
};

export const cssSafeAttributes = (attributes) => clean(attributes || {});
