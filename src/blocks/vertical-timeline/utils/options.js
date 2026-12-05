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

/** What sits inside each circular indicator. */
export const indicatorOptions = [
	{ label: __('Icon', 'services-section'), value: 'icon' },
	{ label: __('Number', 'services-section'), value: 'number' },
	{ label: __('Dot', 'services-section'), value: 'dot' }
];

/**
 * Which element carries the step's link.
 *
 * "Icon" means the timeline indicator, whichever variant it is currently showing
 * (icon, number or dot) — the whole circle becomes the anchor.
 */
export const linkOnOptions = [
	{ label: __('Icon Only', 'services-section'), value: 'icon' },
	{ label: __('Title Only', 'services-section'), value: 'title' },
	{ label: __('Both Icon & Title', 'services-section'), value: 'both' }
];

/**
 * Rail rendering mode.
 *
 * `gradient` paints the rail with a Background object (the original design's
 * vertical gradient). The three border styles paint it with `border-left`
 * instead, which is the only way to get dashes/dots. See Components/Common/Style.js.
 */
export const lineStyleOptions = [
	{ label: __('Gradient', 'services-section'), value: 'gradient' },
	{ label: __('Solid', 'services-section'), value: 'solid' },
	{ label: __('Dashed', 'services-section'), value: 'dashed' },
	{ label: __('Dotted', 'services-section'), value: 'dotted' }
];

/**
 * Tablet-only range.
 *
 * bpl-tools' `tabBreakpoint` is `max-width: 1024px`, which also covers mobile —
 * correct for *cascading* values (padding, gaps) but wrong for a *toggle*:
 * "hide on tablet" would silently hide on phones too. Visibility therefore uses
 * this bounded range instead. `deskBreakpoint` / `mobileBreakpoint` from
 * bpl-tools are already exclusive, so they are used as-is.
 */
export const tabletOnlyBreakpoint = '@media only screen and (min-width: 641px) and (max-width: 1024px)';

/** RichText is limited to the formats `sanitizeHTML` preserves, so editor and frontend match. */
export const allowedRichTextFormats = ['core/bold', 'core/italic', 'core/link'];

export const newCard = {
	icon: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'><circle cx='12' cy='12' r='9'/><path d='M12 8v4l3 2'/></svg>",
	title: __('Step Title', 'services-section'),
	description: __('Describe this step in a sentence or two so visitors know what happens here.', 'services-section'),
	link: ''
};
