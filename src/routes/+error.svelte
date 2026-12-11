<script lang="ts">
	// Error pages (404 above all): a real title, not indexed, a way back. The layout leaves out the
	// hreflang alternates, which would point to the same missing address in the other language.
	import { page } from '$app/state';
	import SEO from '#lib/seo/SEO.svelte';
	import * as m from '#lib/paraglide/messages.js';
	import { localizeUrl } from '#lib/utils.js';

	const notFound = $derived(page.status === 404);
	const title = $derived(notFound ? m.error_not_found_title() : m.error_title());
</script>

<SEO title="{title} | Institut ACSS-PSL" description={title} noindex />

<div class="error-page">
	<p class="status">{page.status}</p>
	<h1>{title}</h1>
	{#if notFound}<p>{m.error_not_found_text()}</p>{/if}
	<p><a href={localizeUrl('/')}>{m.error_back_home()}</a></p>
</div>

<style>
	.error-page {
		max-width: 40rem;
		margin: 4rem auto;
		text-align: center;
	}

	.status {
		font-size: 3rem;
		font-weight: 600;
		margin: 0;
		color: var(--color-primary, #1d4796);
	}
</style>
