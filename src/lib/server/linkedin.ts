// ACSS posts on LinkedIn, listed by hand in src/lib/data/linkedin-posts.json and shown on the home page.
// Read at build time only: a malformed entry stops the build instead of publishing a broken card.
import entries from '#lib/data/linkedin-posts.json';

export type LinkedinPost = {
	url: string;
	date: string; // ISO date (YYYY-MM-DD), read from the post identifier
	text: string;
	image: { src: string; alt: string } | null;
};

type Entry = { url?: unknown; text?: unknown; image?: unknown; imageAlt?: unknown };

// Public post addresses: /posts/<page>_<slug>-activity-<id>-<suffix> or /feed/update/urn:li:activity:<id>.
const POST_PATTERNS = [
	/^\/posts\/[^/]+-(?:activity|share|ugcPost)-(\d{16,20})-[^/]*\/?$/,
	/^\/feed\/update\/urn:li:(?:activity|share|ugcPost):(\d{16,20})\/?$/
];
const MAX_TEXT = 3000;

/** The post identifier embeds its creation time: the first 41 bits are milliseconds since 1970. */
export function postDate(id: string): string {
	const time = Number(BigInt(id) >> 22n);
	const date = new Date(time);
	if (!(time > Date.UTC(2015, 0, 1)) || time > Date.now() + 86_400_000)
		throw new Error(`LinkedIn post ${id}: identifier does not carry a valid date.`);
	return date.toISOString().slice(0, 10);
}

/** Validates one entry and returns its public card, with the address stripped of tracking parameters. */
export function parseLinkedinPost(entry: Entry, index = 0): LinkedinPost {
	const where = `linkedin-posts.json, entry ${index + 1}`;
	if (typeof entry.url !== 'string') throw new Error(`${where}: "url" is required.`);
	let url: URL;
	try {
		url = new URL(entry.url.trim());
	} catch {
		throw new Error(`${where}: "url" is not a valid address.`);
	}
	if (url.protocol !== 'https:' || !/^(?:[a-z]{2,3}\.|www\.)?linkedin\.com$/.test(url.hostname))
		throw new Error(`${where}: "url" must be a https://www.linkedin.com post address.`);
	const id = POST_PATTERNS.map(
		(pattern) => pattern.exec(decodeURIComponent(url.pathname))?.[1]
	).find(Boolean);
	if (!id)
		throw new Error(
			`${where}: "url" is not a LinkedIn post address (copy it with "Copy link to post").`
		);

	const text = typeof entry.text === 'string' ? entry.text.replace(/\r\n?/g, '\n').trim() : '';
	if (!text) throw new Error(`${where}: "text" is required.`);
	if (text.length > MAX_TEXT)
		throw new Error(`${where}: "text" is longer than ${MAX_TEXT} characters.`);

	let image: LinkedinPost['image'] = null;
	if (entry.image !== undefined && entry.image !== '') {
		if (
			typeof entry.image !== 'string' ||
			!/^\/images\/linkedin\/[\w.-]+\.(?:jpe?g|png|webp)$/i.test(entry.image)
		)
			throw new Error(`${where}: "image" must be a file in static/images/linkedin/.`);
		if (typeof entry.imageAlt !== 'string' || !entry.imageAlt.trim())
			throw new Error(`${where}: "imageAlt" must describe the image.`);
		image = { src: entry.image, alt: entry.imageAlt.trim() };
	}

	return { url: `https://www.linkedin.com${url.pathname}`, date: postDate(id), text, image };
}

/** The most recent posts first. Duplicated addresses stop the build. */
export function linkedinPosts(limit = Infinity): LinkedinPost[] {
	const posts = (entries as Entry[]).map(parseLinkedinPost);
	const seen = new Set<string>();
	for (const post of posts) {
		if (seen.has(post.url)) throw new Error(`linkedin-posts.json: ${post.url} is listed twice.`);
		seen.add(post.url);
	}
	return posts.sort((a, b) => b.date.localeCompare(a.date)).slice(0, limit);
}
