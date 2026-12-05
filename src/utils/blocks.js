/**
 * blocks.js — Single source of truth for ALL blocks in the Services Section plugin.
 *
 * Everything that needs to know "which blocks exist" derives from this one array so
 * a new block is added in exactly one place:
 *
 *   - src/bplugins-admin/utils/blocks.js  → admin dashboard enable/disable grid
 *   - src/utils/options.js (servicesTemplates) → parent selector buttons
 *   - src/blocks/index.js                 → shared Pro editor bundle (folder names)
 *   - includes/ssbPlugin/inc/Init.php     → PHP registration (free list + pro gating)
 *
 * Fields:
 *   name      {string}  — MUST match the src/blocks/<name> and build/blocks/<name> folder.
 *                         This is the value stored in the `ssbBlocks` disabled-blocks option.
 *   block     {string}  — the registered block name, used to insert it from the selector.
 *   title     {string}  — human-readable label.
 *   icon      {JSX}     — block icon, shared with the inserter.
 *   isPremium {boolean} — true = Pro block (not registered without a licence).
 *   required  {boolean} — cannot be toggled off in the dashboard.
 *   hidden    {boolean} — real block, but never listed in the dashboard or the selector
 *                         (child blocks that are inserted by their parent).
 */

import {
	servicesIcon,
	centeredCircleIcon,
	elegantCardsIcon,
	featureSpotlightIcon,
	glowCardsIcon,
	layeredCardsIcon,
	minimalFeaturesIcon,
	ribbonCardsIcon,
	verticalTimelineIcon,
} from './blockIcons';

const blocks = [
	{
		name: 'services',
		block: 'services-section/services',
		title: 'Services Section',
		icon: servicesIcon,
		isPremium: false,
		required: true,
	},
	{
		// Child of `services`; inserted by its parent, so it is never offered on its own.
		name: 'service',
		block: 'services-section/service',
		title: 'Service',
		icon: servicesIcon,
		isPremium: false,
		required: true,
		hidden: true,
	},
	{
		name: 'centered-circle',
		block: 'services-section/centered-circle',
		title: 'Centered Circle',
		icon: centeredCircleIcon,
		isPremium: true,
	},
	{
		name: 'elegant-cards',
		block: 'services-section/elegant-cards',
		title: 'Elegant Cards',
		icon: elegantCardsIcon,
		isPremium: true,
	},
	{
		name: 'feature-spotlight',
		block: 'services-section/feature-spotlight',
		title: 'Feature Spotlight',
		icon: featureSpotlightIcon,
		isPremium: true,
	},
	{
		name: 'glow-cards',
		block: 'services-section/glow-cards',
		title: 'Glow Cards',
		icon: glowCardsIcon,
		isPremium: true,
	},
	{
		name: 'layered-cards',
		block: 'services-section/layered-cards',
		title: 'Layered Cards',
		icon: layeredCardsIcon,
		isPremium: true,
	},
	{
		name: 'minimal-features',
		block: 'services-section/minimal-features',
		title: 'Minimal Features',
		icon: minimalFeaturesIcon,
		isPremium: true,
	},
	{
		name: 'ribbon-cards',
		block: 'services-section/ribbon-cards',
		title: 'Ribbon Cards',
		icon: ribbonCardsIcon,
		isPremium: true,
	},
	{
		name: 'vertical-timeline',
		block: 'services-section/vertical-timeline',
		title: 'Vertical Timeline',
		icon: verticalTimelineIcon,
		isPremium: true,
	},
];

/** Blocks a user can see and choose — excludes parent-inserted children. */
export const selectableBlocks = blocks.filter((block) => !block.hidden);

export default blocks;
