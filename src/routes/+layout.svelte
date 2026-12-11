<script lang="ts">
	import type { LayoutProps } from './$types';
	import { page } from '$app/state';
	import { browser } from '$app/env';
	import { getLocale, setLocale, locales, baseLocale, isLocale } from '#lib/paraglide/runtime.js';
	import '../app.css';
	// Fonts on the critical path: Source Serif 4 600 (headings, home LCP text), 400 (lead
	// text), Montserrat variable (body). Preloading them avoids waiting for the CSS to discover
	// them. ?url resolves to the same hashed file the @fontsource CSS references.
	import serif600 from '@fontsource/source-serif-4/files/source-serif-4-latin-600-normal.woff2?url';
	import serif400 from '@fontsource/source-serif-4/files/source-serif-4-latin-400-normal.woff2?url';
	import montserratVariable from '@fontsource-variable/montserrat/files/montserrat-latin-wght-normal.woff2?url';

	import { BASE_URL } from '#lib/constants.js';
	import Navigation from '#lib/components/layout/Navigation.svelte';
	import Footer from '#lib/components/layout/Footer.svelte';

	let { children }: LayoutProps = $props();

	// Update locale when URL changes (client-side navigation)
	$effect(() => {
		if (browser) {
			const pathname = page.url.pathname;
			const [, lang] = pathname.split('/');
			const newLocale = isLocale(lang) ? lang : baseLocale;

			// Only set if different to avoid unnecessary updates
			if (getLocale() !== newLocale) {
				setLocale(newLocale);
			}
		}
	});

	// Make locale reactive
	let currentLocale = $derived(getLocale());

	// Path with the locale segment stripped, so we can rebuild it per language.
	const pathWithoutLocale = $derived.by(() => {
		const segments = page.url.pathname.split('/').filter(Boolean);
		if (segments.length && isLocale(segments[0])) {
			segments.shift();
		}
		return segments.length ? `/${segments.join('/')}` : '';
	});

	// rel="alternate" targets for every locale, plus x-default pointing at the base locale. None on
	// untranslated CMS content (one canonical URL in its own language) nor on error pages.
	const translated = $derived(!page.data.contentLang && !page.error);
	const alternates = $derived(
		locales.map((locale) => ({
			hreflang: locale,
			href: `${BASE_URL}/${locale}${pathWithoutLocale}`
		}))
	);
</script>

<svelte:head>
	{#each [serif600, serif400, montserratVariable] as font (font)}
		<link rel="preload" href={font} as="font" type="font/woff2" crossorigin="anonymous" />
	{/each}
	{#if translated}
		{#each alternates as alternate (alternate.hreflang)}
			<link rel="alternate" hreflang={alternate.hreflang} href={alternate.href} />
		{/each}
		<link
			rel="alternate"
			hreflang="x-default"
			href={`${BASE_URL}/${baseLocale}${pathWithoutLocale}`}
		/>
	{/if}
</svelte:head>

<!-- Header / Navigation -->
<Navigation lang={currentLocale} />

<!-- Main Content Area -->
<main id="main-content" class="main-content">
	<div class="container main">
		{@render children()}
	</div>
</main>

<!-- Footer -->
<Footer />

<style>
	.main-content {
		position: relative;
		min-height: calc(100vh - 200px);
		padding: clamp(1.5rem, 3.5vw, 3rem) 0 2rem;
		background: var(--bg-primary);
	}

	.container {
		position: relative;
		z-index: 1;
		max-width: var(--content-max);
		padding-inline: clamp(1rem, 3vw, 2rem);
	}
</style>
