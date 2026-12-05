import { __ } from '@wordpress/i18n';

export const generalStyleTabs = [
	{ name: 'general', title: __('General', 'services-section') },
	{ name: 'style', title: __('Style', 'services-section') }
];

export const headingTagOptions = [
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

export const titleTagOptions = headingTagOptions;

export const alignmentOptions = [
	{ label: __('Left', 'services-section'), value: 'left' },
	{ label: __('Center', 'services-section'), value: 'center' },
	{ label: __('Right', 'services-section'), value: 'right' }
];

export const alignmentControls = [
	{ title: __('Align content left', 'services-section'), align: 'left', icon: 'align-left' },
	{ title: __('Align content center', 'services-section'), align: 'center', icon: 'align-center' },
	{ title: __('Align content right', 'services-section'), align: 'right', icon: 'align-right' }
];

export const easingOptions = [
	{ label: __('Ease', 'services-section'), value: 'ease' },
	{ label: __('Ease In', 'services-section'), value: 'ease-in' },
	{ label: __('Ease Out', 'services-section'), value: 'ease-out' },
	{ label: __('Ease In Out', 'services-section'), value: 'ease-in-out' },
	{ label: __('Linear', 'services-section'), value: 'linear' },
	{ label: __('Spring', 'services-section'), value: 'cubic-bezier(0.34, 1.56, 0.64, 1)' }
];


export const tabletOnlyBreakpoint = '@media only screen and (min-width: 641px) and (max-width: 1024px)';

export const allowedRichTextFormats = ['core/bold', 'core/italic', 'core/link'];

export const newCard = {
	icon: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'><circle cx='12' cy='12' r='9'/><path d='M9.5 12l1.8 1.8 3.7-3.7'/></svg>",
	title: __('Service Title', 'services-section'),
	description: __('Describe this service in a sentence or two so visitors know what they get.', 'services-section'),
	btnText: __('Discover', 'services-section'),
	link: '#'
};
