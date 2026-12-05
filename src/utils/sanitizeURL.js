/**
 * Sanitizes a URL by validating it against a list of safe protocols.
 * Returns an empty string if the URL uses a dangerous protocol
 * (e.g., javascript:, data:, vbscript:).
 *
 * @param {string} url - The URL to sanitize.
 * @returns {string} The original URL if safe, or an empty string if dangerous.
 */
const SAFE_PROTOCOLS = ['http:', 'https:', 'mailto:', 'tel:'];

export function sanitizeURL(url) {
	if (!url || typeof url !== 'string') {
		return '';
	}

	const trimmed = url.trim();

	// Allow empty strings
	if (!trimmed) {
		return '';
	}

	// Allow fragment-only links (#, #section, etc.)
	if (trimmed.startsWith('#')) {
		return trimmed;
	}

	// Allow protocol-relative and relative URLs
	if (trimmed.startsWith('/') || trimmed.startsWith('./') || trimmed.startsWith('../')) {
		return trimmed;
	}

	try {
		const parsed = new URL(trimmed, window.location.href);
		if (SAFE_PROTOCOLS.includes(parsed.protocol)) {
			return trimmed;
		}
	} catch (e) {
		// If URL parsing fails, reject the value
		return '';
	}

	return '';
}
