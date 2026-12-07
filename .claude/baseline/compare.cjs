/*
 * Compare a new SSB capture with the recorded baseline.
 *
 * usage:  node compare.cjs <baselineDir> <newDir> [--tol=1] [--pixels] [--max=400]
 *   baselineDir  folder with the reference baseline.json (+ PNGs), e.g. services-section/.claude/baseline
 *   newDir       folder written by `node capture.cjs <newDir>`
 *   --tol=N      allowed difference in px for rect numbers (default 1)
 *   --pixels     also pixel-compare every PNG present in both folders (uses Playwright + canvas)
 *   --max=N      maximum number of difference lines printed (default 400)
 *
 * Normalises volatile values (editor clientIds, wp_unique_id numbers, auto-draft ids, nonces,
 * capture time). Console messages are compared as sets. Exit code 1 when anything differs.
 */
const fs = require('fs');
const path = require('path');

const [A, B] = process.argv.slice(2).filter((a) => !a.startsWith('--'));
if (!A || !B) { console.error('usage: node compare.cjs <baselineDir> <newDir> [--tol=1] [--pixels]'); process.exit(2); }
const opt = (k, d) => { const a = process.argv.find((x) => x.startsWith('--' + k)); return a ? (a.includes('=') ? a.split('=')[1] : true) : d; };
const TOL = Number(opt('tol', 1));
const MAX = Number(opt('max', 400));

const IGNORE = /^(capturedAt|autoDrafts|base|partialUpdate)(\.|$)/;
const norm = (s) => typeof s !== 'string' ? s : s
	.replace(/block-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/g, 'block-X')
	.replace(/ssbServices-\d+/g, 'ssbServices-N').replace(/ssbService-\d+/g, 'ssbService-N')
	.replace(/id=\d+/g, 'id=N').replace(/post=\d+/g, 'post=N').replace(/_wpnonce=[\w-]+/g, '_wpnonce=X')
	.replace(/\?ver=[^"' )]+/g, '');

function flat(o, pre, out) {
	if (Array.isArray(o) && o.every((x) => typeof x === 'number')) { out[pre] = o; return out; }
	if (o && typeof o === 'object') {
		if (/consoleMessages$/.test(pre)) { out[pre] = new Set(o.map(norm)); return out; }
		for (const k of Object.keys(o)) flat(o[k], pre ? pre + '.' + k : k, out);
		return out;
	}
	out[pre] = norm(o); return out;
}
const ja = JSON.parse(fs.readFileSync(path.join(A, 'baseline.json'), 'utf8'));
const jb = JSON.parse(fs.readFileSync(path.join(B, 'baseline.json'), 'utf8'));
// sections that the new capture did not run (SECTIONS=...) are empty objects: skip them
const skipped = ['editor', 'frontend', 'shortcode', 'admin'].filter((s) => !jb[s] || !Object.keys(jb[s]).length);
skipped.forEach((s) => { delete ja[s]; delete jb[s]; });
if (skipped.length) console.log('Not captured in the new run, skipped: ' + skipped.join(', '));
const a = flat(ja, '', {});
const b = flat(jb, '', {});
const lines = [];
const counts = {};
const add = (k, msg) => { const sec = k.split('.').slice(0, 2).join('.'); counts[sec] = (counts[sec] || 0) + 1; lines.push(msg); };
for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) {
	if (IGNORE.test(k)) continue;
	const x = a[k], y = b[k];
	if (x instanceof Set || y instanceof Set) {
		const xs = x || new Set(), ys = y || new Set();
		[...ys].filter((m) => !xs.has(m)).forEach((m) => add(k, `+ NEW console  ${k}: ${m}`));
		[...xs].filter((m) => !ys.has(m)).forEach((m) => add(k, `- GONE console ${k}: ${m}`));
		continue;
	}
	if (!(k in a)) { add(k, `+ added   ${k} = ${JSON.stringify(y)}`); continue; }
	if (!(k in b)) { add(k, `- removed ${k} (was ${JSON.stringify(x)})`); continue; }
	if (Array.isArray(x) && Array.isArray(y)) {
		if (x.length !== y.length || x.some((v, i) => Math.abs(v - y[i]) > TOL)) add(k, `~ rect    ${k}: [${x}] -> [${y}]`);
		continue;
	}
	if (x !== y) add(k, `~ changed ${k}: ${JSON.stringify(x)} -> ${JSON.stringify(y)}`);
}

console.log(`Compared ${Object.keys(a).length} baseline values with ${Object.keys(b).length} new values (rect tolerance ${TOL}px).`);
if (!lines.length) console.log('JSON: no differences.');
else {
	console.log(`JSON: ${lines.length} difference(s). By section:`);
	Object.entries(counts).sort().forEach(([s, n]) => console.log(`  ${s}: ${n}`));
	console.log('');
	lines.slice(0, MAX).forEach((l) => console.log(l));
	if (lines.length > MAX) console.log(`… ${lines.length - MAX} more (use --max=N)`);
}

(async () => {
	let pixelDiffs = 0;
	if (opt('pixels', false)) {
		const { chromium } = require(process.env.PW || 'D:/Local/close-plugins/app/public/wp-content/plugins/animated-text-block/node_modules/playwright');
		const browser = await chromium.launch();
		const page = await browser.newPage();
		const secOf = (f) => (f.startsWith('editor-') ? 'editor' : f.startsWith('front-') ? 'frontend' : f.startsWith('admin-') ? 'admin' : '');
		const pngs = fs.readdirSync(A).filter((f) => f.endsWith('.png') && !skipped.includes(secOf(f)));
		console.log(`\nPixels: ${pngs.length} baseline PNGs`);
		for (const f of pngs) {
			if (!fs.existsSync(path.join(B, f))) { console.log(`  missing in new: ${f}`); pixelDiffs++; continue; }
			const r = await page.evaluate(async ([x, y]) => {
				const load = (src) => new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src; });
				const [i1, i2] = await Promise.all([load(x), load(y)]);
				if (i1.width !== i2.width || i1.height !== i2.height) return { size: `${i1.width}x${i1.height} -> ${i2.width}x${i2.height}` };
				const c = document.createElement('canvas'); c.width = i1.width; c.height = i1.height; const g = c.getContext('2d');
				g.drawImage(i1, 0, 0); const d1 = g.getImageData(0, 0, c.width, c.height).data;
				g.clearRect(0, 0, c.width, c.height); g.drawImage(i2, 0, 0); const d2 = g.getImageData(0, 0, c.width, c.height).data;
				let n = 0; for (let i = 0; i < d1.length; i += 4) if (Math.abs(d1[i] - d2[i]) + Math.abs(d1[i + 1] - d2[i + 1]) + Math.abs(d1[i + 2] - d2[i + 2]) > 30) n++;
				return { ratio: n / (c.width * c.height) };
			}, ['data:image/png;base64,' + fs.readFileSync(path.join(A, f)).toString('base64'), 'data:image/png;base64,' + fs.readFileSync(path.join(B, f)).toString('base64')]);
			if (r.size) { console.log(`  size  ${f}: ${r.size}`); pixelDiffs++; }
			else if (r.ratio > 0.001) { console.log(`  diff  ${f}: ${(r.ratio * 100).toFixed(2)}% pixels`); pixelDiffs++; }
		}
		if (!pixelDiffs) console.log('  all identical (<=0.1% pixels)');
		await browser.close();
	}
	process.exit(lines.length || pixelDiffs ? 1 : 0);
})();
