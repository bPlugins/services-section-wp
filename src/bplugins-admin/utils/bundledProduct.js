/**
 * Plan prices and features for the dashboard Pricing and Feature Comparison pages, bundled with the
 * plugin so that these pages make no request to an external server (WordPress.org guideline 7).
 *
 * The bpl-tools components fetch this data from api.bplugins.com. At build time
 * webpack/BundledProductLoader.js replaces that fetch() call with this function, which returns the
 * bundled data in the same shape as a fetch() Response, so the pages show the same content.
 * To update the prices, replace product-18628.json with the plans of the product API response.
 */
import product from './product-18628.json';

const bundledProduct = ( productId ) => {
	const found = parseInt( productId, 10 ) === parseInt( product.id, 10 );

	return Promise.resolve( {
		ok: found,
		status: found ? 200 : 404,
		statusText: found ? 'OK' : 'Not Found',
		// A fresh copy each time, like a new response.
		json: () => Promise.resolve( JSON.parse( JSON.stringify( product ) ) )
	} );
};

export default bundledProduct;
