// Build-time only. Fetch the latest posts of the ACSS LinkedIn page from the extranet, which reads them
// through the LinkedIn API. Images and shared PDFs are copied into the site, so visitors load nothing from LinkedIn.
// Optional section: if the extranet cannot be reached, the home page is built without it.
import { createHash } from 'node:crypto';
import { mkdir, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { withRetry, fetchText } from './retry.mjs';

const source =
	process.env.ACSS_LINKEDIN_FILE ||
	process.env.ACSS_LINKEDIN_URL ||
	'https://extranet.acss-psl.eu/api/linkedin/posts';
const POST_URL =
	/^https:\/\/www\.linkedin\.com\/feed\/update\/urn:li:(?:share|ugcPost):\d{10,25}\/$/;
const LINKEDIN_HOSTS = /^(?:media\.licdn\.com|[a-z0-9-]+\.licdn\.com)$/;
// PDF thumbnails are made by the extranet (LinkedIn gives none for documents).
const IMAGE_HOSTS = /^(?:media\.licdn\.com|[a-z0-9-]+\.licdn\.com|extranet\.acss-psl\.eu)$/;
const TYPES = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/gif': 'gif' };
const MAX_IMAGE = 8 * 1024 * 1024;
const MAX_DOCUMENT = 40 * 1024 * 1024;
const imageDir = resolve('static/images/linkedin-feed');

function validate(value) {
	if (!value || !Array.isArray(value.posts)) throw new Error('shape');
	return value.posts
		.filter(
			(post) =>
				typeof post?.url === 'string' &&
				POST_URL.test(post.url) &&
				/^\d{4}-\d{2}-\d{2}$/.test(post.date) &&
				typeof post.text === 'string' &&
				post.text.trim()
		)
		.slice(0, 6)
		.map((post) => ({
			url: post.url,
			date: post.date,
			text: post.text.trim().slice(0, 3000),
			image:
				post.image && typeof post.image.src === 'string'
					? {
							src: post.image.src,
							alt: typeof post.image.alt === 'string' ? post.image.alt.trim().slice(0, 500) : ''
						}
					: null,
			document:
				post.document && typeof post.document.src === 'string'
					? {
							src: post.document.src,
							title:
								typeof post.document.title === 'string'
									? post.document.title.trim().slice(0, 300)
									: ''
						}
					: null
		}));
}

async function copyImage(src) {
	const url = new URL(src);
	if (url.protocol !== 'https:' || !IMAGE_HOSTS.test(url.hostname)) return null;
	const response = await fetch(url, { signal: AbortSignal.timeout(20000) });
	const type = (response.headers.get('content-type') || '').split(';')[0].trim();
	if (!response.ok || !TYPES[type]) return null;
	const bytes = Buffer.from(await response.arrayBuffer());
	if (!bytes.length || bytes.length > MAX_IMAGE) return null;
	const name = `${createHash('sha256').update(bytes).digest('hex').slice(0, 20)}.${TYPES[type]}`;
	await writeFile(resolve(imageDir, name), bytes);
	return `/images/linkedin-feed/${name}`;
}

// The PDF itself, so the site links to its own copy (LinkedIn's address expires after a few days).
async function copyDocument(src) {
	const url = new URL(src);
	if (url.protocol !== 'https:' || !LINKEDIN_HOSTS.test(url.hostname)) return null;
	const response = await fetch(url, { signal: AbortSignal.timeout(60000) });
	if (!response.ok || Number(response.headers.get('content-length') || 0) > MAX_DOCUMENT) {
		await response.body?.cancel();
		return null;
	}
	const bytes = Buffer.from(await response.arrayBuffer());
	if (bytes.length > MAX_DOCUMENT || bytes.subarray(0, 5).toString() !== '%PDF-') return null;
	const name = `${createHash('sha256').update(bytes).digest('hex').slice(0, 20)}.pdf`;
	await writeFile(resolve(imageDir, name), bytes);
	return `/images/linkedin-feed/${name}`;
}

let posts;
try {
	const raw = process.env.ACSS_LINKEDIN_FILE
		? await readFile(source, 'utf8')
		: await withRetry('LinkedIn snapshot', () => fetchText(source));
	posts = validate(JSON.parse(raw));
	await rm(imageDir, { recursive: true, force: true });
	await mkdir(imageDir, { recursive: true });
	for (const post of posts) {
		if (!post.image) continue;
		const src = await copyImage(post.image.src).catch(() => null);
		post.image = src ? { src, alt: post.image.alt } : null;
	}
	for (const post of posts) {
		if (!post.document) continue;
		const src = await copyDocument(post.document.src).catch(() => null);
		post.document = src ? { src, title: post.document.title } : null;
	}
} catch (err) {
	console.warn(
		'LinkedIn snapshot skipped:',
		err?.message || err?.name || 'UnknownError',
		'(the home page is built without LinkedIn posts)'
	);
	posts = [];
}
const directory = resolve('.generated');
await mkdir(directory, { recursive: true });
const path = resolve(directory, 'linkedin-posts.json'),
	temporary = path + '.tmp';
await writeFile(temporary, JSON.stringify(posts) + '\n');
await rename(temporary, path);
console.log(
	'LinkedIn snapshot:',
	JSON.stringify({
		posts: posts.length,
		images: posts.filter((post) => post.image).length,
		documents: posts.filter((post) => post.document).length
	})
);
