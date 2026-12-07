/**
 * Default "Hover Background" image of the Service block.
 *
 * The image ships with the plugin (src/images → build/images) so nothing is
 * loaded from a third-party host. Saved content refers to it in one of two ways,
 * and both are resolved to the bundled file at render time:
 *  - DEFAULT_HOVER_IMAGE: the token used by block.json, the templates and the
 *    layout presets (kept as a token so saved content stays portable).
 *  - Versions up to 1.4.8 stored a remote URL of this same image in post
 *    content. It is recognised by the image's unique file name
 *    (LEGACY_HOVER_IMAGE_FILE), only compared as text and never requested, so
 *    old designs keep the exact same image.
 */
import hoverImageUrl from '../images/service-hover-bg.png';

export const DEFAULT_HOVER_IMAGE = 'ssb-default-hover-bg';
const LEGACY_HOVER_IMAGE_FILE = '/i6qCSdM.png';

const isLegacyImage = (url) => 'string' === typeof url && url.endsWith(LEGACY_HOVER_IMAGE_FILE);

const isDefaultImage = (url) => DEFAULT_HOVER_IMAGE === url || isLegacyImage(url);

// Saved value → value with a real, bundled image URL (for CSS and the editor control).
export const resolveHoverBG = (hoverBG) => {
	const url = hoverBG?.image?.url;

	return isDefaultImage(url) ? { ...hoverBG, image: { ...hoverBG.image, url: hoverImageUrl } } : hoverBG;
};

// Control value → value to save: the bundled URL goes back to the portable token.
export const unresolveHoverBG = (hoverBG) => {
	const url = hoverBG?.image?.url;

	return url && url === hoverImageUrl ? { ...hoverBG, image: { ...hoverBG.image, url: DEFAULT_HOVER_IMAGE } } : hoverBG;
};
