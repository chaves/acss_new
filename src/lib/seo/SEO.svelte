<script lang="ts">
	import { page } from '$app/state';
	import { getLocale, isLocale } from '#lib/paraglide/runtime.js';
	import { BASE_URL } from '#lib/constants.js';
	import { pageUrl } from './schema-utils';
	import { generateDescription } from '#lib/helpers/ui.js';

	interface Props {
		title: string;
		description: string;
		type?: 'website' | 'article';
		image?: string;
		url?: string;
		author?: string;
		publishedTime?: string;
		modifiedTime?: string;
		locale?: string;
		keywords?: string;
		canonical?: string;
		noindex?: boolean;
	}

	let {
		title: fullTitle,
		description: fullDescription,
		type = 'website',
		// Social networks don't render SVG previews: default to a 1200x630 PNG card
		image = '/images/og-default.png',
		url = '',
		author = 'ACSS-PSL Institute',
		publishedTime,
		modifiedTime,
		locale,
		keywords = '',
		canonical = '',
		noindex = false
	}: Props = $props();

	// Search results show about 60 characters of a title and 160 of a description. A title already
	// longer than that loses the site name rather than having it cut off; descriptions end on a word.
	const SUFFIX = ' | Institut ACSS-PSL';
	const title = $derived(
		fullTitle.length > 65 && fullTitle.endsWith(SUFFIX)
			? fullTitle.slice(0, -SUFFIX.length)
			: fullTitle
	);
	const description = $derived(generateDescription(fullDescription, 160));

	// Untranslated CMS content (posts, seminars, good practices) sets contentLang in its page data: it
	// is served under both prefixes, but its one canonical URL is the one in its own language.
	const contentLang = $derived(page.data.contentLang as 'fr' | 'en' | undefined);
	const withoutLocale = (path: string) => {
		const segments = path.split('/').filter(Boolean);
		if (segments.length && isLocale(segments[0])) segments.shift();
		return segments.length ? `/${segments.join('/')}` : '';
	};

	// Build full URLs. Without an explicit url/canonical, fall back to the current
	// route so every page gets a correct canonical without repeating it by hand.
	// pageUrl adds the locale prefix, which keeps the canonical identical to the
	// URLs used in the JSON-LD and avoids canonicalising to a redirect.
	const fullUrl = $derived(
		canonical ||
			(contentLang
				? `${BASE_URL}/${contentLang}${withoutLocale(url || page.url.pathname)}`
				: pageUrl(url || page.url.pathname))
	);
	const fullImageUrl = $derived(image.startsWith('http') ? image : `${BASE_URL}${image}`);

	// Open Graph wants a territory-qualified locale; that of the content when it has its own language.
	const ogLocale = $derived(locale ?? ((contentLang ?? getLocale()) === 'en' ? 'en_GB' : 'fr_FR'));
</script>

<svelte:head>
	<!-- Primary Meta Tags -->
	<title>{title}</title>
	<meta name="description" content={description} />
	{#if keywords}
		<meta name="keywords" content={keywords} />
	{/if}
	{#if noindex}
		<meta name="robots" content="noindex,follow" />
	{:else}
		<meta
			name="robots"
			content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1"
		/>
	{/if}
	<meta name="author" content={author} />

	<!-- Canonical URL -->
	<link rel="canonical" href={fullUrl} />

	<!-- Open Graph / Facebook -->
	<meta property="og:type" content={type} />
	<meta property="og:url" content={fullUrl} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:image" content={fullImageUrl} />
	{#if fullImageUrl.endsWith('/images/og-default.png')}
		<meta property="og:image:width" content="1200" />
		<meta property="og:image:height" content="630" />
	{/if}
	<meta property="og:locale" content={ogLocale} />
	<meta property="og:site_name" content="ACSS-PSL Institute" />
	{#if type === 'article'}
		{#if author}
			<meta property="article:author" content={author} />
		{/if}
		{#if publishedTime}
			<meta property="article:published_time" content={publishedTime} />
		{/if}
		{#if modifiedTime}
			<meta property="article:modified_time" content={modifiedTime} />
		{/if}
	{/if}

	<!-- Twitter -->
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={fullImageUrl} />
</svelte:head>
