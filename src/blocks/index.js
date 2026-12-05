
const disabledBlocks = window?.SSB_BLOCK_DATA?.disabledBlocks || [];

const proBlocks = {
	'centered-circle': () => require('./centered-circle/index.js'),
	'elegant-cards': () => require('./elegant-cards/index.js'),
	'feature-spotlight': () => require('./feature-spotlight/index.js'),
	'glow-cards': () => require('./glow-cards/index.js'),
	'layered-cards': () => require('./layered-cards/index.js'),
	'minimal-features': () => require('./minimal-features/index.js'),
	'ribbon-cards': () => require('./ribbon-cards/index.js'),
	'vertical-timeline': () => require('./vertical-timeline/index.js'),
	'service': () => require('./service/index.js'),
	'services': () => require('./services/index.js'),
};

Object.entries(proBlocks).forEach(([name, load]) => {
	if (!disabledBlocks.includes(name)) {
		load();
	}
});
