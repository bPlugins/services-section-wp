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
	module: {
		...defaultConfig.module,
		rules: [
			...defaultConfig.module.rules,
			// Give the bpl-tools gettext calls this plugin's text domain (and reword a few bpl-tools strings).
			{
				test: /\.js$/,
				include: [ path.resolve( __dirname, 'src' ), path.resolve( __dirname, '../bpl-tools' ) ],
				exclude: /node_modules/,
				enforce: 'pre',
				use: [ {
					loader: path.resolve( __dirname, 'webpack/BplToolsI18nLoader.js' ),
					options: {
						domain: 'services-section',
						replace: {
							'Go %s Pro & Unlock More!': 'Get more with %s Pro',
							'Ready to unlock everything?': 'Want every feature?',
							'See exactly what unlocks when you upgrade.': 'See exactly what Pro adds.'
						}
					}
				} ]
			},
			// Free edition of the bpl-tools dashboard components: the never-passed `isPremium` prop becomes `false`.
			{
				test: /bpl-tools[\\/]Admin[\\/](Header|Demos|Overview|Welcome|Welcome[\\/]Overview)[\\/]index\.js$/,
				enforce: 'pre',
				use: [ path.resolve( __dirname, 'webpack/FreeEditionLoader.js' ) ]
			},
			// Pricing and Feature Comparison use the bundled product data instead of fetching it from api.bplugins.com.
			{
				test: /bpl-tools[\\/]Admin[\\/](Pricing|FeatureCompare)[\\/]index\.js$/,
				enforce: 'pre',
				use: [ path.resolve( __dirname, 'webpack/BundledProductLoader.js' ) ]
			},
			// Settings always gets this plugin's own cleanup list: leave the unused bpl-tools default list out of the build.
			{
				test: /bpl-tools[\\/]Admin[\\/]Settings[\\/]index\.js$/,
				enforce: 'pre',
				use: [ path.resolve( __dirname, 'webpack/SettingsDefaultsLoader.js' ) ]
			},
			// The plugin never turns on bpl-tools Google Fonts: leave the unused fonts.googleapis.com link out of the build.
			{
				test: /bpl-tools[\\/]utils[\\/]getCSS\.js$/,
				enforce: 'pre',
				use: [ path.resolve( __dirname, 'webpack/StripGoogleFontsLoader.js' ) ]
			}
		]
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
		// The dashboard sets no video, so the bpl-tools video player (with its YouTube iframe) is never shown: ship an empty component.
		new webpack.NormalModuleReplacementPlugin(
			/bpl-tools[\\/]Admin[\\/]Overview[\\/]VideoPlayer\.js$/,
			path.resolve(__dirname, 'webpack/stubs/VideoPlayer.js')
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