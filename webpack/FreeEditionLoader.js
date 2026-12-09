/**
 * Build-time loader for the bpl-tools dashboard components that have a Pro-edition switch
 * (Admin/Header, Admin/Demos, Admin/Overview, Admin/Welcome, Admin/Welcome/Overview).
 *
 * These components read an `isPremium` prop to show the Pro edition of the dashboard (no "Upgrade"
 * buttons, a "Pro Plan" badge). This free plugin never passes that prop, so it is always undefined and
 * the free edition is shown. Here the prop is taken out of the destructuring and every other use becomes
 * `false`; the minifier then drops the Pro-edition branches, so the free build has no `isPremium` code.
 * What the dashboard shows does not change. The shared bpl-tools files are not changed.
 *
 * The build fails if a component no longer destructures `isPremium` exactly once, so a bpl-tools
 * change is noticed instead of being half-applied.
 */
const DESTRUCTURED = /([{,]\s*)isPremium\s*,\s*/g;

module.exports = function freeEditionLoader( source ) {
	const found = source.match( DESTRUCTURED ) || [];

	if ( 1 !== found.length ) {
		throw new Error( `FreeEditionLoader: expected isPremium to be destructured once in ${ this.resourcePath }, found ${ found.length }` );
	}

	return source.replace( DESTRUCTURED, '$1' ).replace( /\bisPremium\b/g, 'false' );
};
