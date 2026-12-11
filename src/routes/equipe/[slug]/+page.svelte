<script lang="ts">
	import { localizeSiteLinks } from '#lib/utils.js';
	import type { PageData } from './$types';
	import * as m from '#lib/paraglide/messages.js';
	import Breadcrumb from '#lib/components/layout/Breadcrumb.svelte';
	import { marked } from 'marked';
	import SEO from '#lib/seo/SEO.svelte';
	import StructuredData from '#lib/seo/StructuredData.svelte';
	import { generatePersonSchema, generateBreadcrumbSchema } from '#lib/seo/schema-utils.js';

	let { data }: { data: PageData } = $props();
	let membre = $derived(data.membre[0]);
	let name = $derived(membre.FirstName + ' ' + membre.LastName);
	// Convert the Markdown biography to HTML.
	let biographyHtml = $derived(localizeSiteLinks(marked(membre.biography ?? '') as string));

	// Use the start of the biography as the description rather than just the name.
	const seoDescription = $derived.by(() => {
		const plain = membre.biography
			?.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
			.replace(/[#*_>`]/g, '')
			.replace(/\s+/g, ' ')
			.trim();

		const role = membre.fonction ? `${name}, ${membre.fonction}` : name;
		const lead = `${role} — Institut ACSS-PSL.`;
		return plain ? `${lead} ${plain}`.slice(0, 300) : lead;
	});

	const personSchema = $derived(
		generatePersonSchema({
			name,
			jobTitle: membre.fonction,
			affiliation: 'Institut ACSS-PSL',
			image: membre.ImageFileName ? `/images/photos_equipe/${membre.ImageFileName}` : undefined,
			url: `/equipe/${membre.Slug}`,
			email: membre.email
		})
	);

	const breadcrumbSchema = $derived(
		generateBreadcrumbSchema([
			{ name: 'Institut ACSS-PSL', url: '/' },
			{ name: m.team(), url: '/equipe' },
			{ name, url: `/equipe/${membre.Slug}` }
		])
	);
</script>

<SEO title="{name} | Institut ACSS-PSL" description={seoDescription} />
<StructuredData data={personSchema} />
<StructuredData data={breadcrumbSchema} />

<Breadcrumb
	schema={false}
	title={name}
	title_path={name}
	fonction={membre.fonction}
	email={membre.email}
	link="equipe"
	link_text={m.team()}
/>

<div class="member">
	{#if typeof membre === 'undefined'}
		<h1>Cette page n'existe pas.</h1>
	{:else}
		<div class="member-photo">
			<img
				class="portrait"
				src="/images/photos_equipe/{membre.ImageFileName}"
				alt="{membre.FirstName} {membre.LastName}"
				width="320"
				height="320"
				loading="eager"
				decoding="async"
			/>
		</div>
		<div class="equipe-bio member-bio">
			<!-- eslint-disable-next-line svelte/no-at-html-tags -- biography from the CMS, rendered at build time -->
			{@html biographyHtml}
		</div>
	{/if}
</div>

<style>
	.member {
		display: flex;
		flex-wrap: wrap;
		font-size: 0.875rem;
	}

	.member-photo,
	.member-bio {
		width: 100%;
		margin-bottom: 3rem;
		padding-left: 0.75rem;
		padding-right: 3rem;
	}

	.portrait {
		width: 20rem;
		border-radius: 0.5rem;
		object-fit: cover;
		box-shadow:
			0 4px 6px -1px rgba(0, 0, 0, 0.1),
			0 2px 4px -1px rgba(0, 0, 0, 0.06);
	}

	@media (min-width: 768px) {
		.member-photo {
			width: 33.333333%;
		}

		.member-bio {
			width: 66.666667%;
		}
	}
</style>
