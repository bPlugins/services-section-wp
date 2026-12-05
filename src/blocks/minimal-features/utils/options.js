import { __ } from '@wordpress/i18n';

export const generalStyleTabs = [
	{ name: 'general', title: __('General', 'services-section') },
	{ name: 'style', title: __('Style', 'services-section') }
];

export const titleTagOptions = [
	{ label: 'H1', value: 'h1' },
	{ label: 'H2', value: 'h2' },
	{ label: 'H3', value: 'h3' },
	{ label: 'H4', value: 'h4' },
	{ label: 'H5', value: 'h5' },
	{ label: 'H6', value: 'h6' },
	{ label: 'P', value: 'p' },
	{ label: 'Div', value: 'div' },
	{ label: 'Span', value: 'span' }
];

export const alignmentOptions = [
	{ label: __('Left', 'services-section'), value: 'left', icon: 'editor-alignleft' },
	{ label: __('Center', 'services-section'), value: 'center', icon: 'editor-aligncenter' },
	{ label: __('Right', 'services-section'), value: 'right', icon: 'editor-alignright' }
];

export const alignmentControls = [
	{ title: __('Align content left', 'services-section'), align: 'left', icon: 'align-left' },
	{ title: __('Align content center', 'services-section'), align: 'center', icon: 'align-center' },
	{ title: __('Align content right', 'services-section'), align: 'right', icon: 'align-right' }
];

/** RichText is limited to the formats `sanitizeHTML` preserves, so editor and frontend match. */
export const allowedRichTextFormats = ['core/bold', 'core/italic', 'core/link'];

export const newCard = {
	icon: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'><path d='M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z'/></svg>",
	title: __('Feature Title', 'services-section'),
	description: __('Describe this feature in a sentence or two so visitors know what they get.', 'services-section'),
	btnText: __('Learn More', 'services-section'),
	link: '#'
};
