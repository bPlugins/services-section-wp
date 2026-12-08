/*
 * Services Section Block (SSB) — UI / style / functionality capture (read only).
 *
 * usage:  node capture.cjs <outDir> [cookies.json]
 *   outDir        folder for baseline.json + PNG screenshots (created if missing)
 *   cookies.json  [{name,value},...] WordPress auth cookies for an admin
 *                 (default: <outDir>/../cookies.json, then ./cookies.json)
 * env:
 *   SSB_BASE   site URL (default http://close-plugins.local)
 *   WP_SH      path to a wp-cli wrapper script; if set, shortcode output is captured too
 *   PW         path to the playwright module (default: ATB's node_modules/playwright)
 *   SECTIONS   comma list of sections to run: editor,frontend,shortcode,admin (default all).
 *              With SECTIONS set and an existing <outDir>/baseline.json, only those sections are replaced.
 *
 * Safety: never saves anything. The editor part only opens post-new.php (auto-drafts,
 * never saved: delete them afterwards with `wp post delete <id> --force`, the ids are
 * printed and stored in baseline.json -> autoDrafts). Frontend pages are visited logged out.
 */
const path = require('path');
const fs = require('fs');
const { execFileSync } = require('child_process');
const { chromium } = require(process.env.PW || 'D:/Local/close-plugins/app/public/wp-content/plugins/animated-text-block/node_modules/playwright');

const BASE = process.env.SSB_BASE || 'http://close-plugins.local';
const OUT = path.resolve(process.argv[2] || 'capture-out');
const COOKIES = process.argv[3] || [path.join(OUT, '..', 'cookies.json'), path.join(process.cwd(), 'cookies.json')].find((f) => fs.existsSync(f));
const SECTIONS = (process.env.SECTIONS || 'editor,frontend,shortcode,admin').split(',');
const FRONT_PAGES = [121, 241];
const VIEWPORTS = [1440, 768, 375];
const LAYOUTS = ['default', 'layout1', 'layout2', 'layout3', 'layout4', 'layout5', 'layout6', 'layout7', 'layout8'];
const TEMPLATES = ['Default', 'Layout-1', 'Layout-2', 'Layout-3', 'Layout-4', 'Layout-5', 'Layout-6', 'Layout-7', 'Layout-8'];
const DASH_ROUTES = ['welcome', 'demos', 'pricing', 'feature-comparison', 'settings'];
fs.mkdirSync(OUT, { recursive: true });

const result = { capturedAt: new Date().toISOString(), base: BASE, autoDrafts: [], editor: {}, frontend: {}, shortcode: {}, admin: {} };
const log = (...a) => console.log('[capture]', ...a);
const shot = (n) => path.join(OUT, n + '.png');

/* ---------- in-page helpers (stringified and injected) ---------- */
const SNAP_FN = `(() => {
  const PROPS = ['display','position','top','left','right','bottom','zIndex','overflow','boxSizing','width','height','minHeight',
    'gridTemplateColumns','columnGap','rowGap','alignItems','justifyContent','flexDirection',
    'paddingTop','paddingRight','paddingBottom','paddingLeft','marginTop','marginRight','marginBottom','marginLeft',
    'backgroundColor','backgroundImage','backgroundPosition','backgroundSize','backgroundRepeat',
    'borderTop','borderRight','borderBottom','borderLeft','borderRadius','boxShadow',
    'color','fontFamily','fontSize','fontWeight','fontStyle','lineHeight','letterSpacing','textAlign','textTransform','textDecorationLine',
    'opacity','visibility','transform','transition','cursor','webkitTextFillColor','webkitBackgroundClip','objectFit','content'];
  const r2 = (n) => Math.round(n * 10) / 10;
  const cls = (el) => (el.getAttribute('class') || '').split(/\\s+/).filter((c) => c && !/^(is-|has-child|has-text-align|block-editor-block-list__block$|wp-elements-)/.test(c)).join(' ');
  const st = (el, pseudo) => { const c = getComputedStyle(el, pseudo); const o = {}; PROPS.forEach((p) => { o[p] = c[p]; }); return o; };
  const node = (el, base) => {
    const r = el.getBoundingClientRect();
    const o = { tag: el.tagName.toLowerCase(), cls: cls(el), rect: [r2(r.x - base.x), r2(r.y - base.y), r2(r.width), r2(r.height)], style: st(el) };
    for (const ps of ['::before', '::after']) { const c = getComputedStyle(el, ps); if (c.content && c.content !== 'none' && c.content !== 'normal') o[ps] = st(el, ps); }
    if (el.tagName === 'A') o.href = el.getAttribute('href'), o.target = el.getAttribute('target'), o.rel = el.getAttribute('rel');
    if (el.tagName === 'IMG') o.src = el.getAttribute('src');
    const t = [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent.trim()).join(' ').trim();
    if (t) o.text = t.slice(0, 80);
    return o;
  };
  window.__ssbSnap = (root) => {
    const base = root.getBoundingClientRect();
    const grid = root.querySelector('.ssbServices');
    const cards = [...root.querySelectorAll('.wp-block-services-section-service')];
    const out = { wrapper: node(root, base), grid: grid ? node(grid, base) : null,
      cardCount: cards.length, cardRects: cards.map((c) => { const r = c.getBoundingClientRect(); return [r2(r.x - base.x), r2(r.y - base.y), r2(r.width), r2(r.height)]; }),
      columnsSeen: cards.length ? Math.max(...Object.values(cards.reduce((a, c) => { const y = Math.round(c.getBoundingClientRect().y); a[y] = (a[y] || 0) + 1; return a; }, {}))) : 0,
      firstCard: [] };
    if (cards[0]) out.firstCard = [cards[0], ...cards[0].querySelectorAll('*')].filter((e) => !/^(STYLE|SCRIPT|BR)$/.test(e.tagName)).map((e) => node(e, base));
    return out;
  };
  window.__ssbHoverDelta = (before, after) => {
    const d = [];
    after.firstCard.forEach((n, i) => { const b = before.firstCard[i]; if (!b) return;
      for (const k of Object.keys(n.style)) if (n.style[k] !== b.style[k] && !(/^border(Top|Right|Bottom|Left)$/.test(k) && /^0px none/.test(n.style[k]) && /^0px none/.test(b.style[k]))) d.push({ el: n.tag + '.' + n.cls, prop: k, from: b.style[k], to: n.style[k] });
      for (const ps of ['::before', '::after']) if (n[ps] || b[ps]) for (const k of Object.keys((n[ps] || b[ps]))) { const x = b[ps]?.[k], y = n[ps]?.[k]; if (x !== y && !(/^border(Top|Right|Bottom|Left)$/.test(k) && /^0px none/.test(x) && /^0px none/.test(y))) d.push({ el: n.tag + '.' + n.cls + ps, prop: k, from: x, to: y }); }
      if (n.rect.join() !== b.rect.join()) d.push({ el: n.tag + '.' + n.cls, prop: 'rect', from: b.rect.join(','), to: n.rect.join(',') });
    });
    return d;
  };
})()`;

const INSPECTOR_FN = `window.__ssbInspector = () => {
  const ins = document.querySelector('.block-editor-block-inspector'); if (!ins) return null;
  const card = ins.querySelector('.block-editor-block-card');
  const panels = [...ins.querySelectorAll('.components-panel__body')].map((p) => {
    const title = p.querySelector('.components-panel__body-title')?.innerText.trim();
    const body = [...p.children].filter((c) => !c.classList.contains('components-panel__body-title'));
    const controls = [];
    body.forEach((b) => b.querySelectorAll('select, input, textarea, button, .components-color-indicator, .bPlAdvertiseCard, [class*="AdvertiseCard"], [class*="advertise"]').forEach((el) => {
      const bc = el.closest('.components-base-control, .components-panel__row, .bPlPanelRow, .components-toggle-control');
      const lab = (el.id && p.querySelector('label[for="' + CSS.escape(el.id) + '"]')?.innerText) || bc?.querySelector('label, .components-base-control__label, .bPlLabel, legend')?.innerText || el.getAttribute('aria-label') || '';
      const o = { tag: el.tagName.toLowerCase(), label: (lab || '').trim().slice(0, 60) };
      if (el.tagName === 'SELECT') { o.value = el.value; o.options = [...el.options].map((x) => x.value + '=' + x.text); }
      else if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') { o.type = el.type; o.value = el.type === 'checkbox' ? el.checked : el.value; }
      else if (el.tagName === 'BUTTON') { o.text = (el.innerText || '').trim().slice(0, 40); o.aria = el.getAttribute('aria-label'); o.pressed = el.getAttribute('aria-pressed'); }
      else { o.cls = el.getAttribute('class'); o.text = (el.innerText || '').trim().slice(0, 120); o.bg = getComputedStyle(el).backgroundColor; }
      controls.push(o);
    }));
    return { title, open: p.classList.contains('is-opened'), text: p.innerText.trim().replace(/\\n{2,}/g, '\\n').slice(0, 1500), controls };
  });
  return { card: card?.innerText.trim(), panels };
}`;

async function newCtx(browser, width, withCookies) {
	const ctx = await browser.newContext({ viewport: { width, height: 1000 } });
	if (withCookies) {
		const ck = JSON.parse(fs.readFileSync(COOKIES, 'utf8'));
		await ctx.addCookies(ck.map((c) => ({ name: c.name, value: c.value, domain: new URL(BASE).hostname, path: '/' })));
	}
	return ctx;
}
function watch(p, bucket) {
	p.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') bucket.push(m.type() + ': ' + m.text().replace(/\s+/g, ' ').slice(0, 300)); });
	p.on('pageerror', (e) => bucket.push('pageerror: ' + String(e).slice(0, 300)));
}
const uniq = (a) => [...new Set(a)];

/* ---------------------------- EDITOR ---------------------------- */
async function editor(browser) {
	const ctx = await newCtx(browser, 1440, true);
	const p = await ctx.newPage();
	const msgs = []; watch(p, msgs);
	await p.goto(BASE + '/wp-admin/post-new.php', { waitUntil: 'load' });
	await p.waitForFunction(() => window.wp?.data?.select('core/editor')?.getCurrentPostId());
	const postId = await p.evaluate(() => wp.data.select('core/editor').getCurrentPostId());
	result.autoDrafts.push(postId); log('editor auto-draft', postId);
	await p.waitForSelector('iframe[name="editor-canvas"]');
	await p.waitForTimeout(2500);
	const guide = p.locator('.edit-post-welcome-guide, .editor-welcome-guide');
	if (await guide.count()) await p.keyboard.press('Escape');
	// make sure the block inspector sidebar is open (UI state only)
	await p.evaluate(() => { try { wp.data.dispatch('core/edit-post').openGeneralSidebar('edit-post/block'); } catch (e) {} });
	const frame = p.frame({ name: 'editor-canvas' });
	await frame.evaluate(SNAP_FN);
	await p.evaluate(INSPECTOR_FN);
	const f = p.frameLocator('iframe[name="editor-canvas"]');

	const fresh = async () => {
		await p.evaluate(() => wp.data.dispatch('core/block-editor').resetBlocks([]));
		const id = await p.evaluate(() => { const bl = wp.blocks.createBlock('services-section/services'); wp.data.dispatch('core/block-editor').insertBlocks(bl); return bl.clientId; });
		await f.locator('.wp-block-services-section-service').nth(2).waitFor();
		await p.waitForTimeout(800);
		return id;
	};
	const rootId = () => p.evaluate(() => wp.data.select('core/block-editor').getBlocks()[0]?.clientId);
	const attrs = () => p.evaluate(() => { const b = wp.data.select('core/block-editor').getBlocks()[0]; return { name: b.name, attributes: b.attributes, children: b.innerBlocks.map((c) => ({ name: c.name, attributes: c.attributes })) }; });
	const openAllPanels = async () => {
		for (let i = 0; i < 3; i++) {
			const closed = p.locator('.block-editor-block-inspector .components-panel__body:not(.is-opened) > .components-panel__body-title button');
			const n = await closed.count(); if (!n) break;
			for (let k = n - 1; k >= 0; k--) await closed.nth(k).click().catch(() => {});
			await p.waitForTimeout(400);
		}
	};
	const inspectorOf = async (clientId) => {
		await p.evaluate((id) => wp.data.dispatch('core/block-editor').selectBlock(id), clientId);
		await p.waitForTimeout(700);
		await openAllPanels();
		return p.evaluate(() => window.__ssbInspector());
	};
	const canvasState = async (name) => {
		await p.evaluate(() => wp.data.dispatch('core/block-editor').clearSelectedBlock());
		await p.mouse.move(1430, 990); await p.waitForTimeout(900);
		const root = f.locator('.wp-block-services-section-services').first();
		await root.scrollIntoViewIfNeeded();
		const snap = await frame.evaluate(() => window.__ssbSnap(document.querySelector('.wp-block-services-section-services')));
		await root.screenshot({ path: shot(name) });
		await f.locator('.wp-block-services-section-service').first().hover();
		await p.waitForTimeout(1100);
		const hov = await frame.evaluate(() => window.__ssbSnap(document.querySelector('.wp-block-services-section-services')));
		await root.screenshot({ path: shot(name + '-hover') });
		await p.mouse.move(1430, 990); await p.waitForTimeout(700);
		const hoverDelta = await frame.evaluate(([a, b]) => window.__ssbHoverDelta(a, b), [snap, hov]);
		return { snap, hoverDelta };
	};
	const toolbarOf = async (clientId) => {
		await p.evaluate((id) => wp.data.dispatch('core/block-editor').selectBlock(id), clientId);
		await p.waitForTimeout(600);
		return p.evaluate(() => [...document.querySelectorAll('.block-editor-block-toolbar button')].map((x) => ({ aria: x.getAttribute('aria-label'), text: x.innerText.trim(), active: x.classList.contains('bPl-activeBtn') })));
	};

	// default insert
	let id = await fresh();
	const st0 = await canvasState('editor-default');
	result.editor.default = { ...st0, attrs: await attrs(), toolbar: await toolbarOf(id), inspector: await inspectorOf(id) };
	await p.locator('.block-editor-block-toolbar').first().screenshot({ path: shot('editor-toolbar') }).catch(() => {});
	await p.locator('.interface-complementary-area').first().screenshot({ path: shot('editor-inspector-parent') }).catch(() => {});
	const child0 = await p.evaluate((id) => wp.data.select('core/block-editor').getBlockOrder(id)[0], id);
	result.editor.default.childInspector = await inspectorOf(child0);
	await p.locator('.interface-complementary-area').first().screenshot({ path: shot('editor-inspector-child') }).catch(() => {});

	// each layout through "Choose a Layout"
	result.editor.layouts = {};
	for (const L of LAYOUTS) {
		id = await fresh();
		await p.evaluate((id) => wp.data.dispatch('core/block-editor').selectBlock(id), id);
		await p.waitForTimeout(600);
		const sel = p.locator('.block-editor-block-inspector select').filter({ has: p.locator('option[value="layout8"]') }).first();
		await sel.selectOption(L);
		await p.waitForTimeout(1200);
		const s = await canvasState('editor-layout-' + L);
		id = await rootId();
		const ch = await p.evaluate((id) => wp.data.select('core/block-editor').getBlockOrder(id)[0], id);
		result.editor.layouts[L] = { ...s, attrs: await attrs(), inspector: await inspectorOf(id), childInspector: await inspectorOf(ch) };
		log('layout', L, 'cards', s.snap.cardCount, 'hoverDelta', s.hoverDelta.length);
	}

	// each toolbar template
	result.editor.templates = {};
	for (const T of TEMPLATES) {
		id = await fresh();
		await p.evaluate((id) => wp.data.dispatch('core/block-editor').selectBlock(id), id);
		await p.waitForTimeout(600);
		await p.locator('.block-editor-block-toolbar .bPl-previewBtn', { hasText: new RegExp('^' + T + '$') }).click();
		await p.waitForTimeout(1500);
		await f.locator('.wp-block-services-section-service').nth(2).waitFor();
		const s = await canvasState('editor-template-' + T.toLowerCase());
		id = await rootId();
		result.editor.templates[T] = { ...s, attrs: await attrs(), toolbar: await toolbarOf(id) };
		log('template', T, 'cards', s.snap.cardCount, 'hoverDelta', s.hoverDelta.length);
	}
	await p.evaluate(() => wp.data.dispatch('core/block-editor').resetBlocks([]));
	result.editor.consoleMessages = uniq(msgs);
	await ctx.close();

	// CPT editor (template block + ClipBoard)
	const ctx2 = await newCtx(browser, 1440, true);
	const p2 = await ctx2.newPage();
	const m2 = []; watch(p2, m2);
	await p2.goto(BASE + '/wp-admin/post-new.php?post_type=services_section', { waitUntil: 'load' });
	await p2.waitForFunction(() => window.wp?.data?.select('core/editor')?.getCurrentPostId());
	const cptId = await p2.evaluate(() => wp.data.select('core/editor').getCurrentPostId());
	result.autoDrafts.push(cptId); log('CPT auto-draft', cptId);
	const f2 = p2.frameLocator('iframe[name="editor-canvas"]');
	await f2.locator('.wp-block-services-section-service').nth(2).waitFor({ timeout: 20000 });
	await p2.waitForTimeout(1500);
	result.editor.cpt = await p2.frame({ name: 'editor-canvas' }).evaluate(() => {
		const cb = document.querySelector('.wp-block-services-section-services');
		return { clipboardText: cb?.querySelector('[class*="lipBoard"], [class*="clipboard"]')?.innerText || cb?.innerText.split('\n').slice(0, 3).join(' | '), firstChildClasses: cb?.firstElementChild?.className };
	});
	result.editor.cpt.blockNames = await p2.evaluate(() => wp.data.select('core/block-editor').getBlocks().map((b) => b.name + '(' + b.innerBlocks.length + ')'));
	result.editor.cpt.templateLock = await p2.evaluate(() => wp.data.select('core/block-editor').getTemplateLock());
	await f2.locator('.wp-block-services-section-services').first().screenshot({ path: shot('editor-cpt-clipboard') });
	result.editor.cpt.consoleMessages = uniq(m2);
	await ctx2.close();
}

/* --------------------------- FRONTEND --------------------------- */
async function frontend(browser) {
	for (const pid of FRONT_PAGES) {
		const url = BASE + '/?page_id=' + pid;
		const entry = (result.frontend['page-' + pid] = { url, viewports: {} });
		for (const w of VIEWPORTS) {
			const ctx = await newCtx(browser, w, false);
			const p = await ctx.newPage();
			const msgs = []; watch(p, msgs);
			if (w === 1440) {
				const raw = await (await ctx.request.get(url)).text();
				await p.setContent('<body></body>');
				entry.server = await p.evaluate((raw) => {
					const d = new DOMParser().parseFromString(raw, 'text/html');
					return [...d.querySelectorAll('.wp-block-services-section-services')].map((el) => {
						const a = JSON.parse(el.getAttribute('data-attributes') || '{}');
						return { id: el.id, class: el.className, attrKeys: Object.keys(a).sort(), layout: a.layout, columns: a.columns, align: a.align,
							innerHTML: el.innerHTML.replace(/data-attributes='[^']*'|data-attributes="[^"]*"/g, 'data-attributes=…').replace(/\s+/g, ' ').replace(/ssbService-\d+/g, 'ssbService-N').slice(0, 900),
							children: [...el.querySelectorAll('.wp-block-services-section-service')].map((c) => { const ca = JSON.parse(c.getAttribute('data-attributes') || '{}'); return { id: c.id, class: c.className, attrKeys: Object.keys(ca).sort(), linkIn: ca.linkIn, link: ca.link, hoverBGurl: ca.hoverBG?.image?.url, icon: ca.icon?.class, title: ca.title, desc: (ca.desc || '').slice(0, 80) }; }) };
					});
				}, raw);
				entry.server.forEach((s) => s.children.forEach((c) => { c.id = c.id.replace(/\d+$/, 'N'); }));
			}
			await p.goto(url, { waitUntil: 'load' });
			await p.waitForSelector('.wp-block-services-section-service .title, .wp-block-services-section-service h3, .wp-block-services-section-service *', { timeout: 15000 }).catch(() => {});
			await p.waitForTimeout(1500);
			await p.evaluate(SNAP_FN);
			const v = {};
			v.blocks = await p.evaluate(() => [...document.querySelectorAll('.wp-block-services-section-services')].map((el) => window.__ssbSnap(el)));
			if (w === 1440) {
				v.runtimeCss = await p.evaluate(() => [...document.querySelectorAll('.wp-block-services-section-services style')].map((s) => s.textContent.replace(/\s+/g, ' ').trim()));
				v.assets = await p.evaluate(() => ({
					styles: [...document.querySelectorAll('link[rel="stylesheet"]')].map((l) => (l.id || '') + ' ' + l.getAttribute('href').replace(/\?.*$/, '')).filter((s) => /services|fontAwesome|font-awesome|fontawesome/i.test(s)),
					scripts: [...document.querySelectorAll('script[src]')].map((s) => (s.id || '') + ' ' + s.getAttribute('src').replace(/\?.*$/, '')).filter((s) => /services|react|wp-includes\/js\/dist\/(element|i18n|hooks)/i.test(s)),
					inlineStyles: [...document.querySelectorAll('style[id]')].map((s) => s.id).filter((s) => /services|ssb/i.test(s)),
					resourcesFromPlugin: performance.getEntriesByType('resource').map((r) => r.name.replace(/\?.*$/, '')).filter((n) => /services-section/.test(n)),
					external: performance.getEntriesByType('resource').map((r) => r.name).filter((n) => !n.startsWith(location.origin) && !n.startsWith('data:')),
				}));
			}
			const root = p.locator('.wp-block-services-section-services').first();
			await root.scrollIntoViewIfNeeded();
			await p.mouse.move(2, 2);
			await root.screenshot({ path: shot(`front-${pid}-${w}`) });
			if (w === 1440) {
				await p.screenshot({ path: shot(`front-${pid}-${w}-full`), fullPage: true });
				await p.locator('.wp-block-services-section-service').first().hover();
				await p.waitForTimeout(1100);
				const hov = await p.evaluate(() => window.__ssbSnap(document.querySelector('.wp-block-services-section-services')));
				v.hoverDelta = await p.evaluate(([a, b]) => window.__ssbHoverDelta(a, b), [v.blocks[0], hov]);
				await root.screenshot({ path: shot(`front-${pid}-${w}-hover`) });
				// link behaviour of first card
				v.links = await p.evaluate(() => [...document.querySelectorAll('.wp-block-services-section-service a')].slice(0, 6).map((a) => ({ cls: a.className, href: a.getAttribute('href'), target: a.getAttribute('target'), text: a.innerText.trim().slice(0, 40) })));
			}
			v.consoleMessages = uniq(msgs);
			entry.viewports[w] = v;
			log('front', pid, w, 'blocks', v.blocks.length, 'cards', v.blocks[0]?.cardCount, 'perRow', v.blocks[0]?.columnsSeen);
			await ctx.close();
		}
	}
}

/* --------------------------- SHORTCODE -------------------------- */
function shortcode() {
	if (!process.env.WP_SH) { result.shortcode = { skipped: 'set WP_SH to a wp-cli wrapper to capture' }; return; }
	const run = (code) => { try { return execFileSync('bash', [process.env.WP_SH, 'eval', code], { cwd: path.dirname(process.env.WP_SH), encoding: 'utf8' }).trim(); } catch (e) { return 'ERROR ' + e.message.slice(0, 200); } };
	result.shortcode.cptPosts = run("echo wp_json_encode(get_posts(['post_type'=>'services_section','post_status'=>'any','numberposts'=>-1,'fields'=>'ids']));");
	result.shortcode.registered = run("echo shortcode_exists('services_section') ? 'yes' : 'no';");
	const norm = (h) => h.replace(/ssbServices-\d+/g, 'ssbServices-N').replace(/ssbService-\d+/g, 'ssbService-N').replace(/\s+/g, ' ');
	result.shortcode.page121 = norm(run("echo do_shortcode('[services_section id=\"121\"]');")).slice(0, 4000);
	result.shortcode.missingId = run("echo '[' . do_shortcode('[services_section id=\"999999\"]') . ']';");
	result.shortcode.noId = run("echo '[' . do_shortcode('[services_section]') . ']';");
}

/* ----------------------------- ADMIN ---------------------------- */
async function admin(browser) {
	const ctx = await newCtx(browser, 1440, true);
	const p = await ctx.newPage();
	const msgs = []; watch(p, msgs);
	// plugins.php row
	await p.goto(BASE + '/wp-admin/plugins.php', { waitUntil: 'load' });
	result.admin.pluginsRow = await p.evaluate(() => {
		const tr = document.querySelector('tr[data-plugin^="services-section/"]'); if (!tr) return null;
		return { active: tr.classList.contains('active'), name: tr.querySelector('.plugin-title strong')?.innerText,
			actions: [...tr.querySelectorAll('.row-actions span a, .row-actions a')].map((a) => ({ text: a.innerText.trim(), href: a.getAttribute('href').replace(/_wpnonce=[^&]+/, '_wpnonce=X'), target: a.getAttribute('target'), style: a.getAttribute('style') })),
			meta: tr.querySelector('.plugin-version-author-uri')?.innerText, description: tr.querySelector('.plugin-description')?.innerText.trim() };
	});
	await p.locator('tr[data-plugin^="services-section/"]').screenshot({ path: shot('admin-plugins-row') }).catch(() => {});
	// CPT list
	await p.goto(BASE + '/wp-admin/edit.php?post_type=services_section', { waitUntil: 'load' });
	result.admin.cptList = await p.evaluate(() => ({
		heading: document.querySelector('.wp-heading-inline')?.innerText,
		columns: [...document.querySelectorAll('.wp-list-table thead th')].map((t) => t.id + '=' + t.innerText.trim()),
		rows: [...document.querySelectorAll('.wp-list-table tbody tr')].map((r) => r.innerText.replace(/\s+/g, ' ').trim().slice(0, 160)),
		shortcodeInputs: [...document.querySelectorAll('.wp-list-table tbody input')].map((i) => ({ value: i.value, onclick: i.getAttribute('onclick') })),
		submenu: [...document.querySelectorAll('#menu-posts-services_section .wp-submenu a')].map((a) => a.innerText.trim() + ' -> ' + a.getAttribute('href')),
		menuIcon: document.querySelector('#menu-posts-services_section .wp-menu-image')?.className,
	}));
	await p.screenshot({ path: shot('admin-cpt-list') });
	// dashboard
	result.admin.dashboard = {};
	for (const r of DASH_ROUTES) {
		await p.goto(BASE + '/wp-admin/edit.php?post_type=services_section&page=services_section_demo_page#/' + r, { waitUntil: 'load' });
		await p.waitForTimeout(3500);
		result.admin.dashboard[r] = await p.evaluate(() => {
			const app = document.querySelector('#ssbCurrentBplDashboard');
			return { hash: location.hash, nav: [...(app?.querySelectorAll('nav a, header a') || [])].map((a) => a.innerText.trim()).filter(Boolean),
				headings: [...(app?.querySelectorAll('h1,h2,h3') || [])].map((h) => h.innerText.trim()).filter(Boolean).slice(0, 40),
				buttons: [...(app?.querySelectorAll('button, a.button, a[class*="btn"], a[class*="Btn"]') || [])].map((b) => b.innerText.trim()).filter(Boolean).slice(0, 40),
				toggles: [...(app?.querySelectorAll('input[type=checkbox], [role=switch]') || [])].map((t) => ({ checked: t.checked ?? t.getAttribute('aria-checked') })),
				text: (app?.innerText || '').replace(/\n{2,}/g, '\n').slice(0, 2500) };
		});
		await p.screenshot({ path: shot('admin-dashboard-' + r), fullPage: true });
		log('dashboard', r, result.admin.dashboard[r].headings.length, 'headings');
	}
	result.admin.consoleMessages = uniq(msgs);
	await ctx.close();
}

(async () => {
	const browser = await chromium.launch();
	try {
		if (SECTIONS.includes('editor')) await editor(browser);
		if (SECTIONS.includes('frontend')) await frontend(browser);
		if (SECTIONS.includes('shortcode')) shortcode();
		if (SECTIONS.includes('admin')) await admin(browser);
	} finally {
		// a partial run (SECTIONS=...) only replaces its own sections of an existing baseline.json
		const file = path.join(OUT, 'baseline.json');
		let final = result;
		if (process.env.SECTIONS && fs.existsSync(file)) {
			final = JSON.parse(fs.readFileSync(file, 'utf8'));
			for (const s of SECTIONS) final[s] = result[s];
			final.autoDrafts = result.autoDrafts;
			final.partialUpdate = { at: result.capturedAt, sections: SECTIONS };
		}
		fs.writeFileSync(file, JSON.stringify(final, null, 1));
		await browser.close();
		log('written', path.join(OUT, 'baseline.json'), 'auto-drafts created:', result.autoDrafts.join(',') || 'none');
	}
})().catch((e) => { console.error('FATAL', e); process.exit(1); });
