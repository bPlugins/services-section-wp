const defaultConfig = require('@wordpress/scripts/config/webpack.config');
const ESLintPlugin = require('eslint-webpack-plugin');
const path = require('path');
const webpack = require('webpack');
const StripRemoteFontImportPlugin = require('./webpack/StripRemoteFontImportPlugin');
const StripUnusedCssRulesPlugin = require('./webpack/StripUnusedCssRulesPlugin');
const StripNoticeHidingRulePlugin = require('./webpack/StripNoticeHidingRulePlugin');
const AssetPhpGuardPlugin = require('./webpack/AssetPhpGuardPlugin');

const plugins = defaultConfig.plugins.filter(p => {
	if (Object.values(p).length === 2 && Object.values(p)?.[1]['filename'] && Object.values(p)?.[1]['filename'] === '[name]-rtl.css') {
		return false;
	}
	return true;
});

module.exports = {
	...defaultConfig,
	entry: {
		...defaultConfig.entry(),
		'admin-dashboard': './src/bplugins-admin/dashboard.js',
		'admin-post': './src/bplugins-admin/post.js'
	},
	plugins: [
		...plugins,
		new ESLintPlugin(),
		// Admin fonts are bundled locally (src/bplugins-admin/fonts.scss).
		new StripRemoteFontImportPlugin(),
		// The Ace code editor from the bpl-tools Components barrel is never rendered here; leave it
		// (and the remote URL strings in its snippets) out of the editor script.
		new webpack.NormalModuleReplacementPlugin(
			/bpl-tools[\\/]Components[\\/]CustomCodeEditor[\\/]CustomCodeEditor\.js$/,
			path.resolve(__dirname, 'webpack/stubs/CustomCodeEditor.js')
		),
		// Drop the unused `.labelPro` badge rules from the bpl-tools component styles.
		new StripUnusedCssRulesPlugin(),
		// Other plugins' admin notices stay visible on the dashboard page (bpl-tools hides them).
		new StripNoticeHidingRulePlugin(),
		// ABSPATH guard in every generated *.asset.php.
		new AssetPhpGuardPlugin()
	],
	// The default `splitChunks` style group is left out on purpose: it would move each
	// block's style.scss into a separate `style-*.css` file, while block.json loads
	// `view.css`. Only the production minifier is kept.
	optimization: {
		minimizer: defaultConfig.optimization.minimizer
	}
};