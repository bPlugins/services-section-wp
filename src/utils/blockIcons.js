/**
 * blockIcons.js — Single source of truth for the per-block icons used OUTSIDE
 * the blocks themselves (the admin dashboard toggle grid and the parent
 * selector UI).
 *
 * Each block already owns its icon in `src/blocks/<name>/utils/icons.js`, so these
 * are re-exported rather than duplicated — one icon, one definition. Those modules
 * export nothing but JSX constants (no side effects, no block registration), so
 * importing them here does not pull block code into the admin bundle.
 *
 * `servicesIcon` (the free block) lives in `./icons` alongside the other shared
 * editor icons and is re-exported here so consumers have a single import site.
 */

export { servicesIcon } from './icons';

export { blockIcon as centeredCircleIcon } from '../blocks/centered-circle/utils/icons';
export { blockIcon as elegantCardsIcon } from '../blocks/elegant-cards/utils/icons';
export { blockIcon as featureSpotlightIcon } from '../blocks/feature-spotlight/utils/icons';
export { blockIcon as glowCardsIcon } from '../blocks/glow-cards/utils/icons';
export { blockIcon as layeredCardsIcon } from '../blocks/layered-cards/utils/icons';
export { blockIcon as minimalFeaturesIcon } from '../blocks/minimal-features/utils/icons';
export { blockIcon as ribbonCardsIcon } from '../blocks/ribbon-cards/utils/icons';
export { blockIcon as verticalTimelineIcon } from '../blocks/vertical-timeline/utils/icons';
