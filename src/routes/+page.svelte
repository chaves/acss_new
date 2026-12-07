<script lang="ts">
	import Link from '#lib/components/Link.svelte';
	import SeminarItem from '#lib/components/layout/SeminarItem.svelte';
	import PostItem from '#lib/components/layout/PostItem.svelte';
	import LinkedinPosts from '#lib/components/layout/LinkedinPosts.svelte';
	import SEO from '#lib/seo/SEO.svelte';
	import StructuredData from '#lib/seo/StructuredData.svelte';
	import { generateOrganizationSchema, generateWebSiteSchema } from '#lib/seo/schema-utils.js';
	import { formatDate, getOGLocale, isEnglish } from '#lib/helpers/locale.js';
	import { formatTime } from '#lib/utils.js';
	import { LinkedinSolid } from 'flowbite-svelte-icons';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	let currentLocale = $derived(getOGLocale());
	let isEn = $derived(isEnglish());

	const organizationSchema = generateOrganizationSchema();
	const websiteSchema = generateWebSiteSchema();
</script>

<SEO
	title="Institut ACSS-PSL : Applied Computational Social Sciences"
	description="Expertise in social sciences research coupled with data science capabilities to increase research relevance, inform decision-making, and foster better collective governance."
	type="website"
	locale={currentLocale}
	keywords="computational social sciences, data science, governance, PSL, research institute"
/>

<StructuredData data={organizationSchema} />
<StructuredData data={websiteSchema} />

<!-- Featured Announcement - Next Seminar (any category) -->
{#if data.nextSeminar}
	{@const seminar = data.nextSeminar}
	{@const isAcss = seminar.type === 'acss'}
	{@const isNlp = seminar.type === 'nlp'}
	{@const isPub = seminar.type === 'pub'}
	{@const isDigitalReg = seminar.type === 'digitalReg'}
	{@const title = isAcss ? seminar.data.frontmatter.title : seminar.data.title}
	{@const date = isAcss ? seminar.data.frontmatter.date : seminar.data.date}
	{@const time = isAcss ? seminar.data.frontmatter.time : seminar.data.time}
	{@const location = isAcss ? seminar.data.frontmatter.location : seminar.data.location}
	{@const presenter = isAcss ? seminar.data.frontmatter.presenter : seminar.data.presenter}
	{@const registration = isAcss ? seminar.data.frontmatter.registration : null}
	{@const detailUrl = isAcss
		? `/seminaires/acss/${seminar.data.slug}`
		: isNlp
			? `/seminaires/nlp/${seminar.data.slug}`
			: isPub
				? `/seminaires/public-governance/${seminar.data.slug}`
				: isDigitalReg
					? `/seminaires/digital-regulation/${seminar.data.slug}`
					: `/seminaires/trence/${seminar.data.slug}`}
	{@const badgeEn = isAcss
		? 'Upcoming ACSS Research Seminar'
		: isNlp
			? 'Upcoming AI & NLP Workshop'
			: isPub
				? 'Upcoming Political Economy + AI Seminar'
				: isDigitalReg
					? 'Upcoming Digital Regulation Workshop'
					: 'Upcoming TrEnCE Workshop'}
	{@const badgeFr = isAcss
		? 'Prochain séminaire de recherche ACSS'
		: isNlp
			? 'Prochain atelier IA & NLP'
			: isPub
				? 'Prochain séminaire Political Economy + AI'
				: isDigitalReg
					? 'Prochain atelier Digital Regulation'
					: 'Prochain atelier TrEnCE'}
	<div class="announcement-card band">
		<div class="announcement-text">
			<p class="announcement-badge">{isEn ? badgeEn : badgeFr}</p>
			<h2 class="announcement-title" title={title}>
				<Link href={detailUrl} class="announcement-title-link">{title}</Link>
			</h2>
			{#if presenter}
				<p class="announcement-presenter">{presenter}</p>
			{/if}
			<div class="announcement-details">
				<div class="detail-item">
					<svg class="detail-icon" aria-hidden="true" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
						/>
					</svg>
					<span>{formatDate(date)}</span>
				</div>
				{#if time}
					<div class="detail-item">
						<svg class="detail-icon" aria-hidden="true" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
							/>
						</svg>
						<span>{formatTime(time)}</span>
					</div>
				{/if}
				{#if location}
					<div class="detail-item">
						<svg class="detail-icon" aria-hidden="true" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
							/>
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
							/>
						</svg>
						<span>{location}</span>
					</div>
				{/if}
			</div>
		</div>
		<div class="announcement-buttons">
			<Link href={detailUrl} class="cta">
				{isEn ? 'View details' : 'Voir les détails'}
				<svg class="detail-icon" aria-hidden="true" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="M17 8l4 4m0 0l-4 4m4-4H3"
					/>
				</svg>
			</Link>
			{#if registration}
				<a href={registration} class="cta cta-outline" target="_blank" rel="noopener noreferrer">
					{isEn ? 'Register' : "S’inscrire"}
				</a>
			{/if}
		</div>
	</div>
{/if}

<!-- Main Content Grid -->
<div class="content-grid">
	<!-- Mission Card -->
	<div class="mission-card">
		<h1 class="mission-title">
			Applied Computational Social Sciences (ACSS)
			<span class="mission-subtitle">Paris Sciences et Lettres (PSL) Institute</span>
		</h1>

		<div class="accent-line-sm"></div>

		{#if isEn}
			<h2 class="mission-description">
				Expertise in <span class="site_blue">social sciences</span> research coupled with
				<span class="site_red">data science</span> capabilities in order to:
			</h2>
			<ul class="mission-list">
				<li>
					<span class="list-marker"></span>
					<span>Increase the relevance of academic research to the challenges facing society</span>
				</li>
				<li>
					<span class="list-marker"></span>
					<span>Shed some light on governmental and private sectors decision-making</span>
				</li>
				<li>
					<span class="list-marker"></span>
					<span>Foster better collective governance</span>
				</li>
			</ul>
		{:else}
			<h2 class="mission-description">
				Une expertise de recherche en <span class="site_blue">sciences sociales</span>
				articulée avec des capacités en
				<span class="site_red">sciences des données</span> pour :
			</h2>
			<ul class="mission-list">
				<li>
					<span class="list-marker"></span>
					<span>Renforcer la pertinence de la recherche académique sur les grandes problématiques sociétales</span>
				</li>
				<li>
					<span class="list-marker"></span>
					<span>Éclairer la décision publique et privée</span>
				</li>
				<li>
					<span class="list-marker"></span>
					<span>Favoriser une meilleure gouvernance collective</span>
				</li>
			</ul>
		{/if}

		<!-- Presentation Menu Links -->
		<nav class="presentation-links" aria-label="Presentation">
			<Link href="/mission" class="presentation-link">
				<span>{isEn ? 'Mission' : 'Mission'}</span>
				<span class="presentation-arrow" aria-hidden="true">→</span>
			</Link>
			<Link href="/plateforme" class="presentation-link">
				<span>{isEn ? 'Platform' : 'Plateforme'}</span>
				<span class="presentation-arrow" aria-hidden="true">→</span>
			</Link>
			<Link href="/membres" class="presentation-link">
				<span>{isEn ? 'Members' : 'Membres'}</span>
				<span class="presentation-arrow" aria-hidden="true">→</span>
			</Link>
			<Link href="/equipe" class="presentation-link">
				<span>{isEn ? 'Team' : 'Équipe'}</span>
				<span class="presentation-arrow" aria-hidden="true">→</span>
			</Link>
			<Link href="/partenariats" class="presentation-link">
				<span>{isEn ? 'Partnerships' : 'Partenariats'}</span>
				<span class="presentation-arrow" aria-hidden="true">→</span>
			</Link>
		</nav>

		<figure class="mission-network">
			<picture>
				<!-- Hidden on phones: a 1px placeholder avoids downloading the map at all -->
				<source
					media="(max-width: 767px)"
					srcset="data:image/gif;base64,R0lGODlhAQABAIAAAAAAACH5BAEAAAAALAAAAAABAAEAAAIBRAA7"
				/>
				<source
					type="image/webp"
					srcset="/images/home_graphs/reseau-communautes-640.webp 640w, /images/home_graphs/reseau-communautes-960.webp 960w, /images/home_graphs/reseau-communautes-1280.webp 1280w"
					sizes="(max-width: 1023px) calc(100vw - 5rem), 500px"
				/>
				<img
					src="/images/home_graphs/reseau-communautes-960.jpg"
					width="960"
					height="809"
					alt={isEn
						? 'Network map of Twitter communities: clusters of accounts (medical-institutional, national media, sovereigntist protest, left-wing critique, Quebec/Canada…) with their share of the conversation'
						: 'Carte de réseau des communautés Twitter : clusters de comptes (médico-institutionnel, médias nationaux, contestataire souverainiste, critique de gauche, Québec/Canada…) et leur part de la conversation'}
					loading="eager"
					fetchpriority="high"
					decoding="async"
				/>
			</picture>
			<figcaption>
				{isEn
					? 'Map of the eight main communities in the French-language retweet network during the Covid-19 pandemic'
					: 'Cartographie des huit principales communautés du réseau de retweets francophone pendant la pandémie de Covid-19'}
				<span class="mission-network-credit">{isEn ? 'By' : 'Par'} Olivier Caron</span>
			</figcaption>
		</figure>
	</div>

	<!-- Blog Card -->
	<div class="blog-card band">
		<div class="blog-card-header">
			<h2 class="section-title">
				<span class="title-text">Blog</span>
				<span class="title-accent"></span>
			</h2>
			<a
				href="https://www.linkedin.com/company/acss-psl"
				class="linkedin-card"
				target="_blank"
				rel="noopener noreferrer"
				aria-label="LinkedIn ACSS-PSL"
			>
				<LinkedinSolid class="linkedin-icon" />
				<span>
					<strong>LinkedIn</strong>
					<small>ACSS-PSL</small>
				</span>
				<svg class="linkedin-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 17L17 7M7 7h10v10" />
				</svg>
			</a>
		</div>

		{#if data.posts.length > 0}
			<div class="production-wall">
				<div class="home-featured-publication">
					<PostItem post={data.posts[0]} index={0} variant="featured" priority={true} />
				</div>
				<div class="home-publication-grid">
					{#each data.posts.slice(1) as post, index}
						<PostItem {post} index={index + 1} priority={index < 2} showImage={false} />
					{/each}
				</div>
			</div>
		{:else}
			<p class="no-content">{isEn ? 'No posts found' : 'Aucun article trouvé'}</p>
		{/if}

		{#if data.posts.length > 0}
			<div class="view-all-wrapper">
				<Link href="/blog" class="cta">
					{isEn ? 'View all posts' : 'Voir tous les articles'}
					<svg class="arrow-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d="M17 8l4 4m0 0l-4 4m4-4H3"
						/>
					</svg>
				</Link>
			</div>
		{/if}
	</div>
</div>

<!-- Seminars Section - Full Width (hidden if no upcoming seminars) -->
{#if data.seminars.length > 0}
	<div class="seminars-wrapper">
		<div class="seminars-card band band-white">
			<h2 class="section-title">
				<span class="title-text">
					{isEn ? 'Next sessions' : 'Sessions suivantes'}
				</span>
				<span class="title-accent"></span>
			</h2>
			<div class="seminars-list">
				{#each data.seminars as seminar, index}
					<SeminarItem {seminar} {index} abstract={false} />
				{/each}
			</div>
		</div>
	</div>
{/if}

<!-- Latest ACSS posts on LinkedIn, listed in src/lib/data/linkedin-posts.json -->
{#if data.linkedin.length > 0}
	<LinkedinPosts posts={data.linkedin} />
{/if}

<style>
	/* ==================== Announcement Card ==================== */
	.announcement-card {
		display: grid;
		gap: 1rem 2.5rem;
		/* Sits directly under the header, like a dateline */
		margin: calc(-1 * clamp(1.5rem, 3.5vw, 3rem)) 0 clamp(2rem, 4vw, 3rem);
		padding: clamp(1.5rem, 3vw, 2.25rem) 0;
		border-bottom: 1px solid rgba(20, 36, 74, 0.08);
	}

	.announcement-text {
		min-width: 0;
		overflow-wrap: anywhere;
	}

	.announcement-badge {
		margin: 0 0 0.5rem;
		color: var(--acss-red-dark, #9a3d65);
		font-size: 0.75rem;
		font-weight: 700;
		letter-spacing: 0.12em;
		line-height: 1.5;
		text-transform: uppercase;
	}

	.announcement-title {
		display: -webkit-box;
		-webkit-line-clamp: 2;
		line-clamp: 2;
		-webkit-box-orient: vertical;
		overflow: hidden;
		margin: 0;
		font-family: var(--font-heading);
		font-size: clamp(1.25rem, 2.2vw, 1.625rem);
		font-weight: 600;
		line-height: 1.3;
		text-wrap: balance;
	}

	.announcement-title :global(.announcement-title-link) {
		color: var(--acss-blue-dark, #1d4796);
		text-decoration: none;
	}

	.announcement-title :global(.announcement-title-link:hover) {
		text-decoration: underline;
		text-underline-offset: 0.2em;
	}

	.announcement-presenter {
		margin: 0.25rem 0 0;
		color: var(--color-heading, #1e293b);
		font-size: 0.875rem;
		line-height: 1.5;
	}

	.announcement-details {
		display: flex;
		flex-wrap: wrap;
		gap: 0.375rem 1rem;
		margin-top: 0.5rem;
		color: var(--color-body, #475569);
		font-size: 0.8125rem;
		line-height: 1.5;
	}

	.detail-item {
		display: flex;
		align-items: baseline;
		gap: 0.375rem;
		min-width: 0;
	}

	.detail-icon {
		width: 1rem;
		height: 1rem;
		flex-shrink: 0;
		align-self: center;
	}

	.announcement-buttons {
		display: flex;
		align-items: center;
		flex-wrap: wrap;
		gap: 0.25rem 1rem;
	}

	.announcement-buttons :global(.announcement-link) {
		display: inline-flex;
		align-items: center;
		gap: 0.375rem;
		min-height: 2.75rem;
		color: var(--acss-blue-dark, #1d4796);
		font-size: 0.8125rem;
		font-weight: 600;
		text-decoration: underline;
		text-underline-offset: 0.25em;
	}

	.announcement-buttons :global(.announcement-link:hover) {
		color: var(--acss-red, #b6467c);
	}

	.announcement-card :global(a:focus-visible) {
		outline: 2px solid var(--acss-blue-dark, #1d4796);
		outline-offset: 4px;
		border-radius: 0.125rem;
	}

	@media (min-width: 768px) {
		.announcement-card {
			grid-template-columns: minmax(0, 1fr) auto;
			align-items: center;
		}

		.announcement-buttons {
			flex-direction: column;
			align-items: flex-start;
		}
	}

	:global(.view-all-link) {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		min-height: 2.75rem;
		color: var(--acss-blue-dark, #1d4796);
		font-size: 0.875rem;
		font-weight: 600;
		text-decoration: none;
	}

	:global(.view-all-link:hover) {
		color: var(--acss-red-dark, #9a3d65);
		text-decoration: underline;
		text-underline-offset: 0.2em;
	}

	:global(.view-all-link:hover *) {
		color: currentColor;
	}

	:global(.view-all-link::after) {
		display: none !important;
	}

	:global(.arrow-icon) {
		width: 1rem;
		height: 1rem;
		transition: transform 0.3s ease;
		color: currentColor;
	}

	:global(.view-all-link:hover .arrow-icon) {
		transform: translateX(4px);
		color: currentColor;
	}


	/* ==================== Content Grid ==================== */
	.content-grid {
		display: grid;
		grid-template-columns: 1fr;
		align-items: start;
		gap: clamp(1.5rem, 4vw, 3rem);
		margin: 0 0 2rem;
	}

	@media (min-width: 1024px) {
		.content-grid .mission-card {
			display: grid;
			grid-template-columns: minmax(0, 1.08fr) minmax(24rem, 0.92fr);
			column-gap: clamp(2rem, 5vw, 4.5rem);
			align-items: start;
		}

		.content-grid .mission-network {
			grid-column: 2;
			grid-row: 1 / 6;
			align-self: center;
		}
	}

	/* ==================== Mission Card ==================== */
	.mission-card {
		background: white;
		padding: clamp(0.25rem, 1vw, 1rem) 0;
	}

	.mission-title {
		font-family: var(--font-heading);
		font-size: clamp(2rem, 3.6vw, 3.1rem);
		font-weight: 600;
		color: var(--color-heading, #14244a);
		line-height: 1.08;
		letter-spacing: -0.015em;
		margin-bottom: 1.25rem;
		text-wrap: balance;
	}

	.mission-subtitle {
		display: block;
		font-family: var(--font-body);
		font-size: 0.8125rem;
		font-weight: 700;
		color: var(--acss-red-dark, #9a3d65);
		letter-spacing: 0.12em;
		line-height: 1.45;
		text-transform: uppercase;
		margin-top: 1rem;
	}

	.accent-line-sm {
		height: 2px;
		width: 48px;
		background: var(--acss-red, #b6467c);
		margin-bottom: 1.5rem;
	}

	.mission-description {
		font-family: var(--font-heading);
		font-size: clamp(1.25rem, 1.9vw, 1.5rem);
		font-weight: 400;
		color: var(--color-heading, #14244a);
		line-height: 1.45;
		margin-bottom: 1.5rem;
	}

	.mission-list {
		list-style: none;
		padding: 0;
		margin: 0;
	}

	.mission-list li {
		display: flex;
		align-items: flex-start;
		gap: 0.75rem;
		padding: 0.75rem 0;
		font-size: 1rem;
		color: var(--color-body, #475569);
		border-bottom: 1px solid rgba(74, 108, 170, 0.08);
	}

	.mission-list li:last-child {
		border-bottom: none;
	}

	.list-marker {
		width: 14px;
		height: 1px;
		background: var(--acss-red, #b6467c);
		flex-shrink: 0;
		margin-top: 0.8rem;
	}

	/* ==================== Presentation Links ==================== */
	.presentation-links {
		display: flex;
		flex-wrap: wrap;
		gap: 0.25rem 1.75rem;
		margin-top: 1.75rem;
		padding-top: 1.25rem;
		border-top: 1px solid rgba(20, 36, 74, 0.12);
	}

	:global(.presentation-link) {
		display: inline-flex;
		align-items: center;
		gap: 0.375rem;
		min-height: 2.75rem;
		color: var(--color-heading, #14244a);
		font-size: 0.8125rem;
		font-weight: 600;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		text-decoration: none;
	}

	.presentation-arrow {
		color: var(--acss-red, #b6467c);
		transition: transform var(--transition-fast, 150ms ease);
	}

	:global(.presentation-link:hover) .presentation-arrow {
		transform: translateX(3px);
	}

	:global(.presentation-link:hover) {
		text-decoration: underline;
		text-underline-offset: 0.2em;
	}

	:global(.presentation-link::after) {
		display: none !important;
	}


	/* ==================== Blog Card ==================== */
	.blog-card {
		padding: clamp(2.5rem, 5vw, 4rem) 0;
	}

	.blog-card-header {
		display: grid;
		grid-template-columns: minmax(0, 1fr) auto;
		align-items: start;
		gap: 1.5rem;
		margin-bottom: clamp(1.25rem, 2vw, 1.75rem);
	}

	.blog-card-header .section-title {
		margin: 0;
		align-self: center;
	}

	.blog-card-header .title-text {
		font-size: clamp(1.875rem, 3vw, 2.5rem);
		line-height: 1.1;
	}

	.linkedin-card {
		display: inline-grid;
		grid-template-columns: auto auto auto;
		align-items: center;
		gap: 0.5rem;
		min-height: 2.75rem;
		color: var(--acss-blue-dark, #1d4796);
		text-decoration: none;
	}

	.linkedin-card:hover {
		color: var(--acss-red-dark, #9a3d65);
	}

	.linkedin-card :global(.linkedin-icon) {
		width: 1.25rem;
		height: 1.25rem;
	}

	.linkedin-card span {
		display: flex;
		flex-direction: column;
		line-height: 1.1;
	}

	.linkedin-card strong {
		font-family: var(--font-heading);
		font-size: 0.95rem;
	}

	.linkedin-card small {
		margin-top: 0.2rem;
		font-size: 0.68rem;
		font-weight: 600;
		letter-spacing: 0.04em;
		color: var(--color-muted, #64748b);
	}

	.linkedin-arrow {
		width: 1rem;
		height: 1rem;
	}

	.section-title {
		display: flex;
		align-items: center;
		gap: 1rem;
		margin-bottom: 1.5rem;
	}

	.title-text {
		font-family: var(--font-heading);
		font-size: clamp(1.5rem, 2.4vw, 2rem);
		font-weight: 600;
		color: var(--color-heading, #14244a);
	}

	/* A thin rule after the heading, as in print */
	.title-accent {
		flex: 1;
		height: 1px;
		background: rgba(20, 36, 74, 0.16);
	}

	.production-wall {
		display: grid;
		grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr);
		align-items: stretch;
		gap: clamp(1rem, 2.5vw, 2rem);
	}

	.home-featured-publication {
		height: 100%;
	}

	.production-wall .home-featured-publication :global(.post-item.featured-variant) {
		height: 100%;
		box-shadow: none;
	}

	.home-publication-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.75rem;
	}

	.home-publication-grid :global(.post-item) {
		min-height: 6.5rem;
		padding: 0.85rem;
		border: 1px solid rgba(74, 108, 170, 0.11);
		border-radius: 0.8rem;
		background: white;
	}

	.home-publication-grid :global(.post-item:hover) {
		background: var(--bg-accent, #eef3fb);
		border-color: rgba(74, 108, 170, 0.24);
	}

	.home-publication-grid :global(.post-title a) {
		color: var(--color-heading, #1e293b);
	}

	.home-publication-grid :global(.post-title) {
		font-size: 0.9rem;
		line-height: 1.3;
		margin-bottom: 0.4rem;
	}

	.home-publication-grid :global(.post-meta) {
		font-size: 0.75rem;
	}

	.home-publication-grid :global(.meta-label) {
		color: var(--color-muted, #94a3b8);
	}

	.home-publication-grid :global(.meta-date) {
		color: var(--acss-blue, #4a6caa);
	}

	.home-publication-grid :global(.post-image-wrapper) {
		display: none;
	}

	.view-all-wrapper {
		margin-top: clamp(1.75rem, 3vw, 2.5rem);
	}

	.view-all-wrapper :global(.view-all-link) {
		width: 100%;
		justify-content: center;
	}

	.no-content {
		color: var(--color-muted, #94a3b8);
		font-style: italic;
		text-align: center;
		padding: 2rem;
	}

	@media (max-width: 1100px) {
		.production-wall {
			grid-template-columns: 1fr;
		}
	}

	@media (max-width: 640px) {
		.blog-card-header {
			grid-template-columns: 1fr;
			gap: 1rem;
		}

		.blog-card-header .title-accent {
			display: none;
		}

		.linkedin-card {
			width: 100%;
			grid-template-columns: auto 1fr auto;
		}

		.home-publication-grid {
			grid-template-columns: 1fr;
		}

		.home-publication-grid :global(.post-item) {
			min-height: 0;
		}
	}

	/* ==================== Mission Visuals ==================== */
	.mission-card {
		display: flex;
		flex-direction: column;
	}

	/* Single network map: shown whole (no crop) so the clusters stay readable */
	.mission-network {
		width: 100%;
		margin: 1.5rem 0 0;
		padding-top: 1.5rem;
		border-top: 1px solid rgba(74, 108, 170, 0.1);
	}

	.mission-network img {
		display: block;
		width: 100%;
		height: auto;
		border-radius: 0.75rem;
	}

	.mission-network figcaption {
		margin-top: 0.75rem;
		font-size: 0.875rem;
		line-height: 1.5;
		color: var(--color-body, #475569);
	}

	.mission-network-credit {
		display: block;
		margin-top: 0.25rem;
		font-style: italic;
	}

	/* Cluster labels are unreadable at phone width */
	@media (max-width: 767px) {
		.mission-network {
			display: none;
		}
	}

	@media (min-width: 1024px) {
		.content-grid .mission-network {
			margin-top: 0;
			padding-top: 0;
			border-top: 0;
		}
	}

	/* ==================== Seminars Wrapper ==================== */
	.seminars-wrapper {
		margin: 0 0 1.5rem;
	}

	/* ==================== Seminars Card ==================== */
	.seminars-card {
		padding: clamp(2.5rem, 5vw, 4rem) 0 clamp(1rem, 2vw, 1.5rem);
	}

	.seminars-list {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

</style>
