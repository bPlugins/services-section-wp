/**
 * Removes `@import url(https://fonts.googleapis.com/...)` from the emitted CSS files.
 *
 * The shared bpl-tools admin styles import Lato and Roboto from Google Fonts. This plugin
 * bundles the same fonts locally (src/bplugins-admin/fonts.scss), so the import is dropped
 * and the admin dashboard looks the same without loading anything from Google.
 */
const REMOTE_FONT_IMPORT = /@import\s+url\(\s*['"]?https:\/\/fonts\.googleapis\.com\/[^)]*\)\s*;?\s*/g;

class StripRemoteFontImportPlugin {
	apply(compiler) {
		const { Compilation, sources } = compiler.webpack;

		compiler.hooks.thisCompilation.tap('StripRemoteFontImportPlugin', (compilation) => {
			compilation.hooks.processAssets.tap(
				{ name: 'StripRemoteFontImportPlugin', stage: Compilation.PROCESS_ASSETS_STAGE_OPTIMIZE_INLINE },
				(assets) => {
					Object.keys(assets)
						.filter((name) => name.endsWith('.css'))
						.forEach((name) => {
							const css = assets[name].source().toString();
							if (REMOTE_FONT_IMPORT.test(css)) {
								REMOTE_FONT_IMPORT.lastIndex = 0;
								compilation.updateAsset(name, new sources.RawSource(css.replace(REMOTE_FONT_IMPORT, '')));
							}
							REMOTE_FONT_IMPORT.lastIndex = 0;
						});
				}
			);
		});
	}
}

module.exports = StripRemoteFontImportPlugin;
