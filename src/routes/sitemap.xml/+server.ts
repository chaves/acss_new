import type { RequestHandler } from './$types';
import { posts, seminars, authors } from '#lib/server/content.js';
import { practices, PRACTICES_PATH } from '#lib/server/practices.js';
import { allAcssSessions } from '#lib/server/acss-sessions.js';
import { BASE_URL } from '#lib/constants.js';
import { detectLang, type ContentLang } from '#lib/seo/content-lang.js';
import { isPlaceholderTitle } from '#lib/helpers/seminar.js';

/**
 * lastmod only when the content gives a real modification date (Google ignores changefreq and priority, and
 * distrusts a lastmod that changes at every build). lang: untranslated CMS content, listed once under its
 * own language (its canonical URL), without alternates.
 */
type SitemapPage = { url: string; lastmod?: string; lang?: ContentLang };

// Fixed pages are found from the route files, so a new page is listed without editing this file and a
// deleted one disappears. Routes with a parameter ([slug]) come from the content below instead.
const routeFiles = import.meta.glob('/src/routes/**/+page.svelte');
const EXCLUDED = new Set<string>([
	// Add here a fixed page that must not be indexed.
]);
const staticPages: SitemapPage[] = Object.keys(routeFiles)
	.map((file) => file.slice('/src/routes'.length, -'/+page.svelte'.length) || '/')
	// Group names like (app) are not part of the URL; parameter routes are listed from the content.
	.map((route) => route.replace(/\/\([^)]+\)/g, '') || '/')
	.filter((route) => !route.includes('[') && !EXCLUDED.has(route))
	.sort()
	.map((url) => ({ url }));

// Strapi seminar type → route segment (mirrors the type checks in each [slug] loader). ACSS sessions
// come from allAcssSessions below, which merges the markdown files and the CMS.
const seminarRoutes: Record<string, string> = {
	nlp: 'nlp',
	pub: 'public-governance',
	digitalReg: 'digital-regulation',
	TrEnCE: 'trence'
};

// Languages to generate URLs for
const languages = ['en', 'fr'];

const PAGE_SIZE = 100;

// Fetch every page of a Strapi collection instead of relying on the server's default page size
async function fetchAll<T>(fetchPage: (page: number) => Promise<T[]>): Promise<T[]> {
	const all: T[] = [];
	for (let page = 1; ; page++) {
		const batch = await fetchPage(page);
		all.push(...batch);
		if (batch.length < PAGE_SIZE) return all;
	}
}

async function fetchDynamicPages(): Promise<SitemapPage[]> {
	const pagination = (page: number) => ({ pagination: { page, pageSize: PAGE_SIZE } });

	// Each source fails independently so one CMS error doesn't empty the whole sitemap
	const [postPages, seminarPages, teamPages] = await Promise.all([
		fetchAll((page) => posts.getAll(pagination(page)))
			.then((items) =>
				items.map((post) => ({
					url: `/blog/${post.Slug}`,
					lastmod: post.updatedAt || post.publishedAt,
					lang: detectLang(post.Title, post.Content)
				}))
			)
			.catch((error) => {
				console.error('Sitemap: failed to fetch posts', error);
				return [];
			}),
		fetchAll((page) => seminars.getAll({ sort: 'date:desc', ...pagination(page) }))
			.then((items) =>
				items
					.filter(
						(seminar) =>
							seminar.slug && seminarRoutes[seminar.type] && !isPlaceholderTitle(seminar.title)
					)
					.map((seminar) => ({
						url: `/seminaires/${seminarRoutes[seminar.type]}/${seminar.slug}`,
						lastmod: (seminar as { updatedAt?: string }).updatedAt,
						lang: detectLang(seminar.title, seminar.abstractText || seminar.abstract)
					}))
			)
			.catch((error) => {
				console.error('Sitemap: failed to fetch seminars', error);
				return [];
			}),
		authors
			.getTeam()
			.then((items) =>
				items.map((member) => ({
					url: `/equipe/${member.Slug.trim()}`,
					lastmod: (member as { updatedAt?: string }).updatedAt
				}))
			)
			.catch((error) => {
				console.error('Sitemap: failed to fetch team', error);
				return [];
			})
	]);

	const { revision, pages } = practices();
	const practicePages = pages.map((page) => ({
		url: `${PRACTICES_PATH}/${page.slug}`,
		lastmod: revision.date,
		lang: detectLang(page.title, page.html)
	}));

	const sessionPages = (
		await allAcssSessions().catch((error) => {
			console.error('Sitemap: failed to read ACSS sessions', error);
			return [];
		})
	).map((session) => ({
		url: `/seminaires/acss/${session.slug}`,
		lang: detectLang(session.frontmatter.title, session.content)
	}));

	return [...postPages, ...seminarPages, ...teamPages, ...sessionPages, ...practicePages];
}

// Matches the canonical URLs: the home page is /fr, not /fr/ (which redirects)
const pageUrl = (lang: string, url: string) => `${BASE_URL}/${lang}${url === '/' ? '' : url}`;

function generateSitemap(pages: SitemapPage[]) {
	// Generate URLs for each page in each language
	const urlEntries = pages
		.map((page) => {
			const lastmod = page.lastmod
				? `\n    <lastmod>${new Date(page.lastmod).toISOString()}</lastmod>`
				: '';

			if (page.lang)
				return `  <url>
    <loc>${pageUrl(page.lang, page.url)}</loc>${lastmod}
  </url>`;

			// Build alternate links for each language
			const alternates = languages
				.map(
					(lang) =>
						`    <xhtml:link rel="alternate" hreflang="${lang}" href="${pageUrl(lang, page.url)}" />`
				)
				.join('\n');

			// Create URL entry for each language variant
			return languages
				.map(
					(lang) => `  <url>
    <loc>${pageUrl(lang, page.url)}</loc>${lastmod}
${alternates}
  </url>`
				)
				.join('\n');
		})
		.join('\n');

	return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urlEntries}
</urlset>`;
}

export const GET: RequestHandler = async () => {
	const dynamicPages = await fetchDynamicPages();
	const allPages = [
		...new Map([...staticPages, ...dynamicPages].map((page) => [page.url, page])).values()
	];
	const sitemap = generateSitemap(allPages);

	return new Response(sitemap, {
		headers: {
			'Content-Type': 'application/xml',
			'Cache-Control': 'public, max-age=0, must-revalidate'
		}
	});
};

export const prerender = true;
