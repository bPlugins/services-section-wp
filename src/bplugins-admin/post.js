import { __ } from '@wordpress/i18n';

import './post.scss';

const copyShortcode = id => {
	const input = document.querySelector('#bPlAdminShortcode-' + id + ' input');
	const tooltip = document.querySelector('#bPlAdminShortcode-' + id + ' .tooltip');
	if (!input || !tooltip) {
		return;
	}

	input.select();
	input.setSelectionRange(0, 30);
	document.execCommand('copy');
	tooltip.textContent = __('Copied Successfully!', 'services-section');
	setTimeout(() => {
		tooltip.textContent = __('Copy To Clipboard', 'services-section');
	}, 1500);
};

// Kept for backward compatibility with markup that calls it directly.
window.copyBPlAdminShortcode = copyShortcode;

// ShortCode column in the Services Section posts list (SSB\CustomColumn).
document.addEventListener('click', e => {
	const input = e.target.closest?.('.bPlAdminShortcode input[data-ssb-shortcode-id]');
	if (input) {
		copyShortcode(input.dataset.ssbShortcodeId);
	}
});
