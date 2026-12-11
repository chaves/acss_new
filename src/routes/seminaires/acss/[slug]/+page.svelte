<script lang="ts">
	import { localizeUrl, localizeSiteLinks } from '#lib/utils.js';
	import Breadcrumb from '#lib/components/layout/Breadcrumb.svelte';
	import SEO from '#lib/seo/SEO.svelte';
	import StructuredData from '#lib/seo/StructuredData.svelte';
	import {
		generateEventSchema,
		generateBreadcrumbSchema,
		buildEventName
	} from '#lib/seo/schema-utils.js';
	import * as m from '#lib/paraglide/messages.js';
	import { generateDescription } from '#lib/helpers/ui.js';
	import type { PageData } from './$types';
	import { formatDate, isEnglish } from '#lib/helpers/locale.js';

	const { data }: { data: PageData } = $props();
	const session = $derived(data.session);

	// Strip markdown/HTML from the body to build a real description instead of
	// repeating the title, which is what the page did before.
	const seoDescription = $derived.by(() => {
		const plain = session.content
			?.replace(/^---[\s\S]*?---/, '')
			.replace(/!\[[^\]]*\]\([^)]*\)/g, '')
			.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
			.replace(/[#*_>`]/g, '')
			.replace(/\s+/g, ' ')
			.trim();

		if (plain) return plain.slice(0, 300);

		return session.frontmatter.presenter
			? `${session.frontmatter.presenter} - ${session.frontmatter.title}`
			: session.frontmatter.title;
	});

	const eventSchema = $derived(
		generateEventSchema({
			name: buildEventName('ACSS Research Seminar', session.frontmatter.title),
			description: seoDescription,
			startDate: String(session.frontmatter.date),
			// Frontmatter time is a range, e.g. '12:15-13:45'.
			time: session.frontmatter.time?.split('-')[0],
			endTime: session.frontmatter.time?.split('-')[1],
			location: session.frontmatter.location ? { name: session.frontmatter.location } : undefined,
			presenter: session.frontmatter.presenter,
			image: session.frontmatter.image,
			// Canonical URL, in the language of the session.
			url: `/${data.contentLang}/seminaires/acss/${session.slug}`
		})
	);

	const breadcrumbSchema = $derived(
		generateBreadcrumbSchema([
			{ name: m.home(), url: '/' },
			{ name: m.seminars(), url: '/seminaires' },
			{ name: 'ACSS Research Seminar', url: '/seminaires/acss' },
			{ name: session.frontmatter.title, url: `/seminaires/acss/${session.slug}` }
		])
	);

	let isEn = $derived(isEnglish());
	const isPast = $derived(session.frontmatter.status === 'past');
	const longDate = $derived(
		formatDate(session.frontmatter.date, {
			weekday: 'long',
			year: 'numeric',
			month: 'long',
			day: 'numeric'
		})
	);
	const fileUrl = (file: string | { url: string }) => (typeof file === 'string' ? file : file.url);
</script>

<SEO
	title="{m.acss_seminar_title()}: {session.frontmatter.title} | Institut ACSS-PSL"
	description={generateDescription(seoDescription)}
	type="article"
	image={session.frontmatter.image}
/>
<StructuredData data={eventSchema} />
<StructuredData data={breadcrumbSchema} />

<Breadcrumb
	schema={false}
	title={session.frontmatter.title}
	title_path={session.frontmatter.title}
	link="seminaires/acss"
	link_text="ACSS Research Seminar"
/>

<!-- Laid out like the workshop sessions (SeminarSession.svelte): dateline, body, slides. -->
<article class="session" lang={data.contentLang}>
	<header class="session-head">
		{#if session.frontmatter.status}
			<p class="eyebrow">
				{isPast
					? isEn
						? 'Past session'
						: 'Séance passée'
					: isEn
						? 'Upcoming session'
						: 'Prochaine séance'}
			</p>
		{/if}
		<p class="session-dateline">
			<time datetime={session.frontmatter.date}>{longDate}</time>
			{#if session.frontmatter.time}<span>{session.frontmatter.time}</span>{/if}
			{#if session.frontmatter.location}<span>{session.frontmatter.location}</span>{/if}
		</p>
		{#if session.frontmatter.organizers}
			<p class="session-organizers">
				{isEn ? 'Organised by' : 'Organisé par'}
				{#each session.frontmatter.organizers as organizer, i (organizer.name)}{i > 0
						? ', '
						: ' '}<a href={organizer.url} target="_blank" rel="noopener noreferrer">
						{organizer.name}
					</a>{/each}
			</p>
		{/if}
	</header>

	{#if session.frontmatter.image}
		<img
			class="session-image"
			src={session.frontmatter.image}
			alt={session.frontmatter.title}
			fetchpriority="high"
			decoding="async"
		/>
	{/if}

	<div class="session-section session-content prose">
		<!-- eslint-disable-next-line svelte/no-at-html-tags -- session Markdown from this repository -->
		{@html localizeSiteLinks(session.html)}
	</div>

	{#if session.frontmatter.presentations?.length}
		<section class="session-section" aria-labelledby="slides-title">
			<h2 id="slides-title">{isEn ? 'Slides' : 'Supports de présentation'}</h2>
			<ul class="slides">
				{#each session.frontmatter.presentations as presentation (fileUrl(presentation.file))}
					<li>
						<a href={fileUrl(presentation.file)} download target="_blank" rel="noopener noreferrer">
							<span class="slide-title">{presentation.title}</span>
							<span class="slide-speaker">{presentation.speaker}</span>
							<span class="slide-format">PDF ↓</span>
						</a>
					</li>
				{/each}
			</ul>
		</section>
	{/if}

	{#if session.frontmatter.contact_present || session.frontmatter.contact_attend || session.frontmatter.registration}
		<section class="session-section session-contacts">
			{#if session.frontmatter.registration}
				<p>
					<a
						href={session.frontmatter.registration}
						class="cta"
						target="_blank"
						rel="noopener noreferrer"
					>
						{isEn ? 'Register for this session' : 'S’inscrire à cette séance'}
					</a>
				</p>
			{/if}
			{#if session.frontmatter.contact_present}
				<p>
					{isEn ? 'To propose a presentation:' : 'Pour proposer une présentation :'}
					<a href="mailto:{session.frontmatter.contact_present}">
						{session.frontmatter.contact_present}
					</a>
				</p>
			{/if}
			{#if session.frontmatter.contact_attend}
				<p>
					{isEn ? 'To attend:' : 'Pour assister :'}
					<a href="mailto:{session.frontmatter.contact_attend}">
						{session.frontmatter.contact_attend}
					</a>
				</p>
			{/if}
		</section>
	{/if}

	<p class="session-back">
		<a href={localizeUrl('/seminaires/acss')}>
			← {isEn ? 'All ACSS sessions' : 'Toutes les séances ACSS'}
		</a>
	</p>
</article>

<style>
	.session {
		max-width: 46rem;
	}

	.session-head {
		padding-bottom: 1.5rem;
	}

	.session-dateline {
		display: flex;
		flex-wrap: wrap;
		gap: 0.25rem 0;
		margin: 0;
		color: var(--color-body);
		font-size: 0.9375rem;
	}

	.session-dateline > * + *::before {
		content: '·';
		margin-inline: 0.625rem;
		color: var(--acss-red);
	}

	.session-dateline time::first-letter {
		text-transform: uppercase;
	}

	.session-organizers {
		margin: 0.75rem 0 0;
		color: var(--color-muted);
		font-size: 0.875rem;
	}

	.session-image {
		display: block;
		width: 100%;
		height: auto;
		/* The session visuals are 16:9: the space is reserved before the image loads. */
		aspect-ratio: 16 / 9;
		max-height: 26rem;
		object-fit: cover;
		border-radius: var(--radius-sm);
	}

	.session-section {
		padding-block: 1.75rem;
		border-bottom: 1px solid rgba(20, 36, 74, 0.12);
	}

	.session-section h2 {
		margin: 0 0 1rem;
		color: var(--color-heading);
		font-family: var(--font-heading);
		font-size: 1.375rem;
		font-weight: 600;
	}

	.session-content {
		max-width: none;
	}

	.slides {
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.slides li + li {
		border-top: 1px solid rgba(20, 36, 74, 0.08);
	}

	.slides a {
		display: grid;
		grid-template-columns: minmax(0, 1fr) auto;
		gap: 0.125rem 1rem;
		padding: 0.75rem 0;
		text-decoration: none;
	}

	.slide-title {
		color: var(--color-heading);
		font-weight: 600;
	}

	.slide-speaker {
		grid-column: 1;
		color: var(--color-muted);
		font-size: 0.8125rem;
	}

	.slide-format {
		grid-column: 2;
		grid-row: 1 / 3;
		align-self: center;
		color: var(--acss-blue-dark);
		font-size: 0.75rem;
		font-weight: 700;
		letter-spacing: 0.08em;
	}

	.slides a:hover .slide-title {
		text-decoration: underline;
		text-underline-offset: 0.2em;
	}

	.session-contacts p {
		margin: 0;
		color: var(--color-body);
		font-size: 0.9375rem;
	}

	.session-contacts p + p {
		margin-top: 0.5rem;
	}

	.session-contacts .cta {
		margin-bottom: 0.75rem;
	}

	.session-back {
		margin: 1.75rem 0 0;
		font-size: 0.875rem;
		font-weight: 600;
	}
</style>
