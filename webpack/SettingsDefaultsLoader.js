/**
 * Build-time loader for the bpl-tools dashboard component Admin/Settings.
 *
 * Settings shows a list of what "Delete data on uninstall" removes. Its built-in default list names data
 * this plugin does not have (taxonomy terms, "tracking and analytics data"). This plugin always passes
 * its own accurate list (`cleanupItems` in src/bplugins-admin/Components/App.js), so the default list is
 * never shown. Here it is emptied, so its texts are not in the build. What the dashboard shows does not
 * change. The shared bpl-tools files are not changed.
 *
 * The build fails if the default list is not found exactly once, so a bpl-tools change is noticed.
 */
const DEFAULT_LIST = /const defaultCleanupItems = \[[^\]]*\];/g;

module.exports = function settingsDefaultsLoader( source ) {
	const found = source.match( DEFAULT_LIST ) || [];

	if ( 1 !== found.length ) {
		throw new Error( `SettingsDefaultsLoader: expected one defaultCleanupItems list in ${ this.resourcePath }, found ${ found.length }` );
	}

	return source.replace( DEFAULT_LIST, 'const defaultCleanupItems = [];' );
};
