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

/**
 * Which corner the folded ribbon sits over.
 *
 * The value is parsed as `<vertical>-<horizontal>` by `getRibbonGeometryCSS`, which
 * also derives the rotation direction from it — keep the `top|bottom-left|right`
 * shape if new entries are ever added.
 */
export const ribbonPositionOptions = [
	{ label: __('Top Right', 'services-section'), value: 'top-right' },
	{ label: __('Top Left', 'services-section'), value: 'top-left' },
	{ label: __('Bottom Right', 'services-section'), value: 'bottom-right' },
	{ label: __('Bottom Left', 'services-section'), value: 'bottom-left' }
];

/**
 * Which element a card's link makes clickable.
 *
 * Governs the icon and the title only — the optional button is always clickable
 * when shown, since that is what a button is. The ribbon is deliberately not an
 * option: it is a status label, and it sits absolutely positioned over the card
 * corner where a click target would be easy to hit by accident.
 */
export const linkOnOptions = [
	{ label: __('Icon Only', 'services-section'), value: 'icon' },
	{ label: __('Title Only', 'services-section'), value: 'title' },
	{ label: __('Both Icon & Title', 'services-section'), value: 'both' }
];

/** Timing functions offered for every hover transition. */
export const easingOptions = [
	{ label: __('Ease', 'services-section'), value: 'ease' },
	{ label: __('Ease In', 'services-section'), value: 'ease-in' },
	{ label: __('Ease Out', 'services-section'), value: 'ease-out' },
	{ label: __('Ease In Out', 'services-section'), value: 'ease-in-out' },
	{ label: __('Linear', 'services-section'), value: 'linear' },
	{ label: __('Spring', 'services-section'), value: 'cubic-bezier(0.34, 1.56, 0.64, 1)' }
];

/**
 * Tablet-only range.
 *
 * bpl-tools' `tabBreakpoint` is `max-width: 1024px`, which also covers mobile —
 * correct for *cascading* values (padding, columns) but wrong for a *toggle*:
 * "hide on tablet" would silently hide on phones too. Visibility therefore uses
 * this bounded range instead. `deskBreakpoint` / `mobileBreakpoint` from
 * bpl-tools are already exclusive, so they are used as-is.
 */
export const tabletOnlyBreakpoint = '@media only screen and (min-width: 641px) and (max-width: 1024px)';

/** RichText is limited to the formats `sanitizeHTML` preserves, so editor and frontend match. */
export const allowedRichTextFormats = ['core/bold', 'core/italic', 'core/link'];

export const newCard = {
	ribbonText: __('New', 'services-section'),
	icon: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'><circle cx='12' cy='12' r='9'/><path d='M9.5 12l1.8 1.8 3.7-3.7'/></svg>",
	title: __('Service Title', 'services-section'),
	description: __('Describe this service in a sentence or two so visitors know what they get.', 'services-section'),
	btnText: __('Learn More', 'services-section'),
	link: '#'
};
