// Development only: guards a CSS refactor (the removal of Tailwind) against visual changes.
//   node scripts/visual-diff.mjs baseline   → records the computed styles of every French page of the last build
//   node scripts/visual-diff.mjs compare    → reports every element whose box or style changed since the baseline
// Run `vite build` first. Pages are served from .svelte-kit/output; results go to .generated/visual/.
import { createServer } from 'node:http';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { existsSync, statSync } from 'node:fs';
import { extname, join, resolve } from 'node:path';
import { globSync } from 'node:fs';
import { chromium } from '@playwright/test';

const mode = process.argv[2];
if (!['baseline', 'compare'].includes(mode))
	throw new Error('Usage: visual-diff.mjs baseline|compare [filter]');
const filter = process.argv[3] || '';
const out = resolve('.generated/visual');
const pages = resolve('.svelte-kit/output/prerendered/pages');
const client = resolve('.svelte-kit/output/client');
const types = {
	'.html': 'text/html',
	'.css': 'text/css',
	'.js': 'text/javascript',
	'.json': 'application/json',
	'.svg': 'image/svg+xml',
	'.png': 'image/png',
	'.jpg': 'image/jpeg',
	'.jpeg': 'image/jpeg',
	'.webp': 'image/webp',
	'.avif': 'image/avif',
	'.woff2': 'font/woff2',
	'.woff': 'font/woff',
	'.ico': 'image/x-icon'
};

const server = createServer(async (req, res) => {
	const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
	const candidates = [
		join(client, path),
		join(pages, path + '.html'),
		join(pages, path, 'index.html'),
		join(pages, path)
	];
	const file = candidates.find((file) => existsSync(file) && statSync(file).isFile());
	if (!file) return res.writeHead(404).end();
	res
		.writeHead(200, { 'content-type': types[extname(file)] || 'application/octet-stream' })
		.end(await readFile(file));
}).listen(0);
const origin = `http://127.0.0.1:${server.address().port}`;

const routes = globSync('fr/**/*.html', { cwd: pages })
	.map((file) => '/' + file.replace(/\.html$/, '').replace(/\/index$/, ''))
	.filter((route) => route.includes(filter))
	.sort();

const PROPS = [
	'display',
	'position',
	'color',
	'background-color',
	'background-image',
	'font-family',
	'font-size',
	'font-weight',
	'font-style',
	'line-height',
	'letter-spacing',
	'text-align',
	'text-decoration-line',
	'text-transform',
	'margin-top',
	'margin-right',
	'margin-bottom',
	'margin-left',
	'padding-top',
	'padding-right',
	'padding-bottom',
	'padding-left',
	'border-top-width',
	'border-right-width',
	'border-bottom-width',
	'border-left-width',
	'border-top-color',
	'border-top-style',
	'border-top-left-radius',
	'border-bottom-right-radius',
	'box-shadow',
	'opacity',
	'visibility',
	'list-style-type',
	'flex-direction',
	'justify-content',
	'align-items',
	'gap',
	'grid-template-columns',
	'z-index',
	'overflow-x',
	'overflow-y',
	'object-fit',
	'cursor',
	'transform',
	'white-space',
	'vertical-align'
];

const browser = await chromium.launch();
const viewports = { desktop: { width: 1440, height: 900 }, mobile: { width: 390, height: 844 } };
await mkdir(out, { recursive: true });
let changed = 0;
for (const [name, viewport] of Object.entries(viewports)) {
	const context = await browser.newContext({ viewport, reducedMotion: 'reduce' });
	const page = await context.newPage();
	for (const route of routes) {
		await page.goto(origin + route, { waitUntil: 'networkidle' }).catch(() => null);
		await page.evaluate(() => document.fonts.ready);
		const dump = await page.evaluate((props) => {
			const rows = [];
			const path = (el) => {
				const parts = [];
				for (
					let node = el;
					node && node.nodeType === 1 && node !== document.documentElement;
					node = node.parentElement
				) {
					let index = 1;
					for (
						let sibling = node.previousElementSibling;
						sibling;
						sibling = sibling.previousElementSibling
					)
						if (sibling.tagName === node.tagName) index++;
					parts.unshift(`${node.tagName.toLowerCase()}[${index}]`);
				}
				return parts.join('/');
			};
			for (const el of document.body.querySelectorAll('*')) {
				if (['SCRIPT', 'STYLE', 'TEMPLATE'].includes(el.tagName)) continue;
				const style = getComputedStyle(el),
					box = el.getBoundingClientRect();
				rows.push([
					path(el),
					[
						Math.round(box.x),
						Math.round(box.y),
						Math.round(box.width),
						Math.round(box.height)
					].join(','),
					props.map((prop) => style.getPropertyValue(prop)).join('|')
				]);
			}
			return rows;
		}, PROPS);
		const key = `${name}${route.replaceAll('/', '_')}.json`;
		if (mode === 'baseline') {
			await writeFile(join(out, key), JSON.stringify(dump));
			continue;
		}
		if (!existsSync(join(out, key))) {
			console.log(`? ${name} ${route}: no baseline`);
			continue;
		}
		const before = new Map(
			JSON.parse(await readFile(join(out, key), 'utf8')).map(([p, b, s]) => [p, [b, s]])
		);
		const diffs = [];
		for (const [p, b, s] of dump) {
			const old = before.get(p);
			if (!old) {
				diffs.push(`+ ${p}`);
				continue;
			}
			before.delete(p);
			if (old[1] !== s) {
				const a = old[1].split('|'),
					c = s.split('|');
				diffs.push(
					`~ ${p}: ` +
						PROPS.filter((_, i) => a[i] !== c[i])
							.map((prop) => `${prop} ${a[PROPS.indexOf(prop)]} → ${c[PROPS.indexOf(prop)]}`)
							.join('; ')
				);
			} else if (old[0] !== b) diffs.push(`□ ${p}: box ${old[0]} → ${b}`);
		}
		for (const p of before.keys()) diffs.push(`- ${p}`);
		if (diffs.length) {
			changed++;
			console.log(
				`\n✗ ${name} ${route} (${diffs.length})\n  ` +
					diffs.slice(0, 12).join('\n  ') +
					(diffs.length > 12 ? `\n  … ${diffs.length - 12} more` : '')
			);
		}
	}
	await context.close();
}
await browser.close();
server.close();
console.log(
	mode === 'baseline'
		? `Baseline: ${routes.length} pages × 2 viewports`
		: `\n${changed ? changed + ' page views changed' : 'No visual change'} (${routes.length} pages × 2 viewports)`
);
