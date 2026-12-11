import { sequence, type Handle } from '@sveltejs/kit/hooks';
import { building } from '$app/env';
import { baseLocale, isLocale, setLocale } from '#lib/paraglide/runtime.js';

const handleParaglide: Handle = async ({ event, resolve }) => {
	const pathname = event.url.pathname;

	// Don't redirect favicon files, manifest files, or other root assets
	const isRootAsset =
		pathname.startsWith('/favicon') ||
		pathname.startsWith('/apple-touch-icon') ||
		pathname.startsWith('/site.webmanifest') ||
		pathname.startsWith('/browserconfig.xml') ||
		pathname.startsWith('/safari-pinned-tab.svg') ||
		pathname.startsWith('/robots.txt') ||
		pathname.startsWith('/sitemap.xml') ||
		pathname.match(/^\/.*\.(ico|png|svg|xml|webmanifest|txt)$/);

	if (isRootAsset) {
		return resolve(event);
	}

	// The member and platform pages and the 2024 job advert were removed (December 2026): their addresses,
	// still indexed and linked from elsewhere, move permanently to the presentation of the institute.
	const removed = pathname.match(/^(?:\/(en|fr))?\/(?:membres|plateforme|candidate)(?:\/.*)?$/);
	if (removed) {
		return new Response(null, {
			status: 301,
			headers: { location: `/${removed[1] || baseLocale}/mission` }
		});
	}

	// Pages live under a language prefix. The root and unprefixed page addresses (older links, typed
	// URLs) move permanently, in one hop, to the default language: during prerendering these become
	// Vercel redirects, so no unprefixed copy of a page is served. Files (an extension) and build
	// assets are left alone; only reads are redirected.
	const [, first] = pathname.split('/');
	const isPage =
		!isLocale(first) &&
		!/\.[a-z0-9]+$/i.test(pathname) &&
		!/^\/(?:_app|images|files|data|css)(?:\/|$)/.test(pathname);
	if (isPage && (event.request.method === 'GET' || event.request.method === 'HEAD')) {
		const target = pathname === '/' ? '' : pathname.replace(/\/$/, '');
		return new Response(null, {
			status: 308,
			headers: { location: `/${baseLocale}${target}${building ? '' : event.url.search}` }
		});
	}

	// Get the language from the URL path
	const [, lang] = event.url.pathname.split('/');
	const languageTag = isLocale(lang) ? lang : baseLocale;

	// Set the locale for this request (Paraglide JS 2.0 uses request context)
	setLocale(languageTag);

	return resolve(event, {
		transformPageChunk: ({ html }) => {
			// Replace placeholders in app.html
			return html.replace('%lang%', languageTag).replace('%textDirection%', 'ltr');
		}
	});
};

// Security and cache headers of the responses rendered by the function (the newsletter page). Prerendered
// pages and static files are served by Vercel without running this hook: theirs are set in vercel.json.
const handleHeaders: Handle = async ({ event, resolve }) => {
	const response = await resolve(event);

	// Security headers
	response.headers.set('X-Frame-Options', 'SAMEORIGIN');
	response.headers.set('X-Content-Type-Options', 'nosniff');
	response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
	response.headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');

	if (event.request.method !== 'GET' && event.request.method !== 'HEAD') {
		response.headers.set('Cache-Control', 'private, no-store');
		return response;
	}

	// Cache control headers for static assets
	const pathname = event.url.pathname;
	const isStaticAsset =
		pathname.startsWith('/images/') ||
		pathname.startsWith('/files/') ||
		pathname.startsWith('/favicon') ||
		pathname.startsWith('/apple-touch-icon') ||
		pathname.startsWith('/site.webmanifest') ||
		pathname.startsWith('/browserconfig.xml') ||
		pathname.startsWith('/safari-pinned-tab.svg') ||
		pathname.match(/^\/(en|fr)\/images\//) ||
		pathname.match(/^\/(en|fr)\/files\//) ||
		pathname.match(/\.(jpg|jpeg|png|webp|svg|ico|woff|woff2|ttf|eot|xml|webmanifest)$/);

	if (isStaticAsset) {
		// Cache images and fonts for 1 year
		response.headers.set('Cache-Control', 'public, max-age=31536000, immutable');
	} else if (pathname.startsWith('/_app/') || pathname.includes('/_app/')) {
		// Cache built assets with hash for 1 year
		response.headers.set('Cache-Control', 'public, max-age=31536000, immutable');
	} else if (!response.headers.has('cache-control')) {
		// Cache HTML pages with revalidation
		response.headers.set('Cache-Control', 'public, max-age=0, must-revalidate');
	}

	return response;
};

export const handle: Handle = sequence(handleParaglide, handleHeaders);
