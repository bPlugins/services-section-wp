// Builds the plugin's font-awesome.min.css from Font Awesome Free 7's css/all.min.css.
//   1. drop the @font-face for fa-v4compatibility (that font is not bundled),
//   2. keep .fa-arrow-turn-right (6.4.2 alias of .fa-share that 6.5+ dropped; saved content uses it),
//   3. .fa-vector-square (removed in 7, offered by the old picker) shows object-group,
//   4. icons keep their FA 6 width (base rule edited in place) and the FA 6 font names stay available,
//   5. CRLF line endings (as in the bundled file).
// usage: node make-fa7-css.js <all.min.css> <out.css>
const fs = require('fs');
const [src, out] = process.argv.slice(2);
let css = fs.readFileSync(src, 'utf8').replace(/\r\n/g, '\n').trimEnd();
const once = (re, what) => {
	const n = (css.match(re) || []).length;
	if (1 !== n) throw new Error(`expected 1 ${what}, found ${n}`);
};
const v4 = /@font-face\{font-family:"FontAwesome";font-display:block;src:url\(\.\.\/webfonts\/fa-v4compatibility\.woff2\) format\("woff2"\);unicode-range:[^}]*\}/g;
once(v4, 'fa-v4compatibility @font-face');
css = css.replace(v4, '');
const share = '.fa-mail-forward,.fa-share{--fa:"\\f064"}';
if (1 !== css.split(share).length - 1) throw new Error('share rule not found once');
css = css.replace(share, '.fa-arrow-turn-right,' + share);
// FA 7 makes every icon 1.25em wide and centred; FA 6 icons were as wide as their glyph and only
// .fa-fw was fixed width. Edit the FA 7 rules in place (not an override at the end, which would beat
// .fa-li and .fa-stack-1x/2x that come after the base rule).
const base = 'line-height:1;text-align:center;text-rendering:auto;width:var(--fa-width,1.25em)}';
if (1 !== css.split(base).length - 1) throw new Error('FA 7 base rule not found once');
css = css.replace(base, 'line-height:1;text-rendering:auto;width:var(--fa-width,auto)}');
const fw = '.fa-fw,.fa-width-fixed{--fa-width:1.25em}';
if (1 !== css.split(fw).length - 1) throw new Error('fa-fw rule not found once');
css = css.replace(fw, '.fa-fw,.fa-width-fixed{--fa-width:1.25em;text-align:center}');
const compat = [
	'/* Services Section: icons keep their Font Awesome 6 width (base rule above: width auto, no text-align; .fa-fw stays 1.25em and centred). CSS that names the Font Awesome 6 fonts keeps working: */',
	'@font-face{font-family:"Font Awesome 6 Brands";font-style:normal;font-weight:400;font-display:block;src:url(../webfonts/fa-brands-400.woff2) format("woff2")}',
	'@font-face{font-family:"Font Awesome 6 Free";font-style:normal;font-weight:400;font-display:block;src:url(../webfonts/fa-regular-400.woff2) format("woff2")}',
	'@font-face{font-family:"Font Awesome 6 Free";font-style:normal;font-weight:900;font-display:block;src:url(../webfonts/fa-solid-900.woff2) format("woff2")}',
	'/* vector-square was removed in Font Awesome 7; the old icon picker offered it, so show the closest Font Awesome 7 icon (object-group) */',
	'.fa-vector-square{--fa:"\\f247"}',
].join('\n');
css += '\n' + compat + '\n';
if (1 !== css.split('.fa-vector-square').length - 1) throw new Error('vector-square defined more than once');
if (/v4compatibility|\.ttf/.test(css)) throw new Error('v4compatibility or ttf reference left');
fs.writeFileSync(out, css.replace(/\n/g, '\r\n'));
console.log('written', out, css.length);
