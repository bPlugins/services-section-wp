/**
 * Build-time loader for bpl-tools/utils/getCSS.js.
 *
 * getTypoCSS() builds a fonts.googleapis.com link for its `googleFontLink` value, which is
 * returned only after a plugin calls setGoogleFonts(true). This plugin never does, and never
 * uses `googleFontLink`, so the link is dead code. It is replaced with an empty string here,
 * so the remote URL is not in this plugin's build. The shared bpl-tools file is not changed,
 * and the CSS this plugin outputs stays the same.
 */
const GOOGLE_FONTS_URL = /`https:\/\/fonts\.googleapis\.com\/css2\?family=[^`]*`/g;

module.exports = function stripGoogleFontsLoader( source ) {
	const found = source.match( GOOGLE_FONTS_URL ) || [];

	// Fail the build if bpl-tools changes, so the URL never comes back unnoticed.
	if ( 1 !== found.length ) {
		throw new Error( `StripGoogleFontsLoader: expected 1 Google Fonts URL in ${ this.resourcePath }, found ${ found.length }` );
	}

	return source.replace( GOOGLE_FONTS_URL, "''" );
};
