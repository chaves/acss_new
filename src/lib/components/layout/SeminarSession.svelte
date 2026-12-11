<script lang="ts">
	import { page } from '$app/state';
	// Body of a workshop session page (NLP, TrEnCE, Political Economy + AI, Digital Regulation),
	// laid out like an article: dateline, speaker, abstract, slides, workshop notes.
	// The page itself keeps its SEO, structured data and breadcrumb (which holds the title).
	import { localizeUrl, localizeSiteUrl, formatTime } from '#lib/utils.js';
	import { formatDate, isEnglish } from '#lib/helpers/locale.js';
	import { todayInParis } from '#lib/helpers/date.js';
	import { hasAbstract } from '#lib/helpers/seminar.js';
	import WorkshopInfo from '#lib/components/layout/WorkshopInfo.svelte';
	import type { WorkshopType } from '#lib/data/workshops.js';
	import type { Seminar } from '#lib/types/index.js';

	interface Props {
		seminar: Seminar;
		workshop: WorkshopType;
		/** Path of the series page, e.g. /seminaires/nlp */
		listPath: string;
	}

	let { seminar, workshop, listPath }: Props = $props();
	let isEn = $derived(isEnglish());

	// Only mark as past the day after the session
	const isPast = $derived(seminar.date.slice(0, 10) < todayInParis());

	const longDate = $derived(
		formatDate(seminar.date, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
	);
	const fileUrl = (file: string | { url: string }) => (typeof file === 'string' ? file : file.url);
</script>

<article class="session" lang={page.data.contentLang}>
	<header class="session-head">
		<p class="eyebrow">
			{isPast
				? isEn
					? 'Past session'
					: 'Séance passée'
				: isEn
					? 'Upcoming session'
					: 'Prochaine séance'}
		</p>
		<p class="session-dateline">
			<time datetime={seminar.date}>{longDate}</time>
			{#if seminar.time}<span>{formatTime(seminar.time)}</span>{/if}
			{#if seminar.location}<span>{seminar.location}</span>{/if}
		</p>
		<p class="session-speaker">{seminar.presenter}</p>
		{#if seminar.homepage}
			<a
				class="session-homepage"
				href={localizeSiteUrl(seminar.homepage)}
				target="_blank"
				rel="noopener noreferrer"
			>
				{seminar.homepage}
			</a>
		{/if}
	</header>

	{#if seminar.abstractHtml && hasAbstract(seminar)}
		<section class="session-section" aria-labelledby="abstract-title">
			<h2 id="abstract-title">{isEn ? 'Abstract' : 'Résumé'}</h2>
			<!-- eslint-disable-next-line svelte/no-at-html-tags -- abstract rendered from the CMS at build time -->
			<div class="session-abstract">{@html seminar.abstractHtml}</div>
		</section>
	{/if}

	{#if seminar.presentations?.length}
		<section class="session-section" aria-labelledby="slides-title">
			<h2 id="slides-title">{isEn ? 'Slides' : 'Supports de présentation'}</h2>
			<ul class="slides">
				{#each seminar.presentations as presentation (fileUrl(presentation.file))}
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

	<section class="session-section">
		<WorkshopInfo type={workshop} variant="section" showRegistration={!isPast} />
	</section>

	<p class="session-back">
		<a href={localizeUrl(listPath)}>← {isEn ? 'All sessions' : 'Toutes les séances'}</a>
	</p>
</article>

<style>
	.session {
		max-width: 46rem;
	}

	.session-head {
		padding-bottom: 1.75rem;
		border-bottom: 1px solid rgba(20, 36, 74, 0.12);
	}

	.session-dateline {
		display: flex;
		flex-wrap: wrap;
		gap: 0.25rem 0;
		margin: 0;
		color: var(--color-body);
		font-size: 0.9375rem;
	}

	/* Middle dots between date, time and place */
	.session-dateline > * + *::before {
		content: '·';
		margin-inline: 0.625rem;
		color: var(--acss-red);
	}

	.session-dateline time::first-letter {
		text-transform: uppercase;
	}

	.session-speaker {
		margin: 1rem 0 0;
		color: var(--color-heading);
		font-family: var(--font-heading);
		font-size: clamp(1.25rem, 2.2vw, 1.5rem);
		font-weight: 600;
		line-height: 1.3;
	}

	.session-homepage {
		display: inline-block;
		margin-top: 0.25rem;
		font-size: 0.8125rem;
		overflow-wrap: anywhere;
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

	.session-abstract {
		color: var(--color-body);
		line-height: 1.75;
	}

	.session-abstract :global(p + p) {
		margin-top: 1rem;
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

	/* WorkshopInfo brings its own frame; inside the article it reads as plain text */
	.session-section :global(.workshop-info.section) {
		margin: 0;
		padding: 0;
		border: 0;
		background: none;
	}

	.session-back {
		margin: 1.75rem 0 0;
		font-size: 0.875rem;
		font-weight: 600;
	}
</style>
