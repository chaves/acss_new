<script lang="ts">
	import { localizeUrl } from '#lib/utils.js';
	import SEO from '#lib/seo/SEO.svelte';
	import StructuredData from '#lib/seo/StructuredData.svelte';
	import { generateCollectionPageSchema } from '#lib/seo/schema-utils.js';
	import * as m from '#lib/paraglide/messages.js';
	import Breadcrumb from '#lib/components/layout/Breadcrumb.svelte';
	import { formatDate, isEnglish } from '#lib/helpers/locale.js';
	import type { PageData } from './$types';

	const { data }: { data: PageData } = $props();
	const upcomingSessions = $derived(data.upcomingSessions);
	const pastSessions = $derived(data.pastSessions);
	const isEn = $derived(isEnglish());

	// Extract excerpt from content
	const getExcerpt = (content: string, maxLength: number = 200) => {
		const text = content
			.replace(/<[^>]*>/g, '')
			.replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1') // keep link/image text, drop the URL
			.replace(/[#*[\]`_~]/g, '');
		return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
	};
</script>

<SEO
	title="{m.acss_seminar_title()} | Institut ACSS-PSL"
	description={m.seo_acss_seminar_description()}
/>
<StructuredData
	data={generateCollectionPageSchema({
		name: 'ACSS-PSL Institute Research Seminar',
		description: m.seo_acss_seminar_description(),
		url: '/seminaires/acss',
		items: [...upcomingSessions, ...pastSessions].map((session) => ({
			name: session.frontmatter.title,
			url: `/seminaires/acss/${session.slug}`
		}))
	})}
/>

<Breadcrumb
	title="ACSS-PSL Institute Research Seminar"
	title_path="ACSS-PSL Institute Research Seminar"
	link="seminaires"
	link_text={m.seminars()}
/>

<div class="description">
	<div class="description-copy">
		<p>
			This seminar provides an opportunity to discuss about the activities of the institute and will
			be organized in 3 sessions throughout the 2025-2026 academic year. Its purpose is twofold:
		</p>
		<ul>
			<li>
				To invite external speakers to present original research in terms of data and/or methods
				that could enrich the Institute's research and/or initiate new research projects
			</li>
			<li>To exchange on the Institute's ongoing or upcoming projects and research.</li>
		</ul>
		<p>
			The seminar is organized by <a
				href="https://dauphine.psl.eu/recherche/cvtheque/profil/darolles-serge"
			>
				Serge Darolles
			</a>,
			<a href="https://dauphine.psl.eu/recherche/cvtheque/profil/le-fol-gaelle">Gaëlle Le Fol</a>
			&
			<a href="https://dauphine.psl.eu/recherche/cvtheque/profil/porcher-simon">Simon Porcher</a>.
		</p>
		<p>
			<em>
				To propose a presentation, please contact: <a href="mailto:simon.porcher@dauphine.psl.eu">
					simon.porcher@dauphine.psl.eu
				</a>.
			</em>
		</p>
		<p>
			<em>
				To attend, please contact: <a href="mailto:bruno.chavesferreira@dauphine.psl.eu">
					bruno.chavesferreira@dauphine.psl.eu
				</a>
			</em>
		</p>
	</div>
</div>

<!-- Upcoming Sessions -->
{#if upcomingSessions.length > 0}
	<section class="sessions-section">
		<h2 class="section-title">{isEn ? 'Upcoming Sessions' : 'Sessions à venir'}</h2>
		<div class="sessions-grid">
			{#each upcomingSessions as session (session.slug)}
				<article class="session-card upcoming">
					<a href={localizeUrl(`/seminaires/acss/${session.slug}`)} class="session-link">
						{#if session.frontmatter.image}
							<div class="session-image">
								<img
									src={session.frontmatter.image}
									alt={session.frontmatter.title}
									loading="lazy"
								/>
							</div>
						{/if}

						<div class="session-body">
							<div class="session-header">
								<h3 class="session-title">{session.frontmatter.title}</h3>
								<span class="status-badge upcoming">{isEn ? 'Upcoming' : 'À venir'}</span>
							</div>

							<div class="session-meta">
								<div class="meta-item">
									<svg
										xmlns="http://www.w3.org/2000/svg"
										class="meta-icon"
										fill="none"
										viewBox="0 0 24 24"
										stroke="currentColor"
									>
										<path
											stroke-linecap="round"
											stroke-linejoin="round"
											stroke-width="2"
											d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
										/>
									</svg>
									<span>{formatDate(session.frontmatter.date)}</span>
								</div>

								{#if session.frontmatter.time}
									<div class="meta-item">
										<svg
											xmlns="http://www.w3.org/2000/svg"
											class="meta-icon"
											fill="none"
											viewBox="0 0 24 24"
											stroke="currentColor"
										>
											<path
												stroke-linecap="round"
												stroke-linejoin="round"
												stroke-width="2"
												d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
											/>
										</svg>
										<span>{session.frontmatter.time}</span>
									</div>
								{/if}
							</div>

							<p class="session-excerpt">
								{getExcerpt(session.content)}
							</p>

							<span class="read-more">{isEn ? 'Read more' : 'En savoir plus'} →</span>
						</div>
					</a>
				</article>
			{/each}
		</div>
	</section>
{/if}

<!-- Past Sessions -->
{#if pastSessions.length > 0}
	<section class="sessions-section">
		<h2 class="section-title past">{isEn ? 'Past Sessions' : 'Sessions passées'}</h2>
		<div class="sessions-list">
			{#each pastSessions as session (session.slug)}
				<article class="session-item">
					<a href={localizeUrl(`/seminaires/acss/${session.slug}`)} class="session-item-link">
						{#if session.frontmatter.image}
							<div class="session-item-thumbnail">
								<img
									src={session.frontmatter.image}
									alt={session.frontmatter.title}
									loading="lazy"
								/>
							</div>
						{/if}
						<div class="session-item-content">
							<div class="session-item-header">
								<h3 class="session-item-title">{session.frontmatter.title}</h3>
								<span class="session-item-date">{formatDate(session.frontmatter.date)}</span>
							</div>
							<p class="session-item-excerpt">
								{getExcerpt(session.content, 150)}
							</p>
						</div>
					</a>
				</article>
			{/each}
		</div>
	</section>
{/if}

<style lang="postcss">
	.description {
		margin-bottom: 2rem;
		padding: 1rem clamp(1rem, 2vw, 1.5rem);
		border-left: 2px solid var(--acss-blue);
		background: var(--bg-secondary);
		font-size: 0.9rem;
		line-height: 1.7;
	}

	.description-copy {
		max-width: var(--reading-max, 72ch);
	}

	.description p {
		margin-top: 0.5rem;
		margin-bottom: 0.5rem;
	}

	.description ul {
		margin-left: 1.25rem;
		list-style-type: decimal;
	}

	.description ul li {
		margin-top: 0.5rem;
	}

	.description a {
		color: #b6467c;
		transition: all 0.2s ease;
	}

	.description a:hover {
		color: #9a3d65;
		text-decoration: underline;
	}

	/* Sections */
	.sessions-section {
		margin-bottom: 3rem;
	}

	.section-title {
		margin-bottom: 1rem;
		font-family: var(--font-heading);
		font-size: 1.5rem;
		font-weight: 600;
		color: var(--color-heading);
	}

	.section-title.past {
		padding-bottom: 0.75rem;
		border-bottom: 1px solid rgba(74, 108, 170, 0.16);
	}

	/* Upcoming Sessions Grid */
	.sessions-grid {
		display: grid;
		gap: 1.5rem;
	}
	@media (min-width: 768px) {
		.sessions-grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	.session-card {
		overflow: hidden;
		border: 1px solid rgba(74, 108, 170, 0.16);
		border-radius: var(--radius-md);
		background: white;
	}

	.session-card.upcoming {
		border-color: rgba(182, 70, 124, 0.3);
	}

	.session-card.upcoming:hover {
		border-color: var(--acss-red);
	}

	.session-link {
		display: block;
	}

	.session-image {
		aspect-ratio: 16 / 9;
		overflow: hidden;
	}

	.session-image img {
		height: 100%;
		width: 100%;
		object-fit: cover;
	}

	.session-body {
		padding: 1.5rem;
	}

	.session-header {
		margin-bottom: 0.75rem;
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
		gap: 0.75rem;
	}

	.session-title {
		flex: 1 1 0%;
		font-size: 1.125rem;
		font-weight: 600;
		color: rgb(51 65 85);
	}

	.status-badge {
		border-radius: 9999px;
		padding-left: 0.75rem;
		padding-right: 0.75rem;
		padding-top: 0.25rem;
		padding-bottom: 0.25rem;
		font-size: 0.75rem;
		font-weight: 600;
	}

	.status-badge.upcoming {
		background: var(--acss-red-pale);
		color: #b6467c;
		border: 1px solid rgba(182, 70, 124, 0.3);
	}

	.session-meta {
		margin-bottom: 1rem;
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
		font-size: 0.875rem;
		color: rgb(71 85 105);
	}

	.meta-item {
		display: flex;
		align-items: center;
		gap: 0.25rem;
	}

	.meta-icon {
		height: 1rem;
		width: 1rem;
	}

	.session-excerpt {
		margin-bottom: 0.75rem;
		font-size: 0.875rem;
		line-height: 1.625;
		color: rgb(71 85 105);
	}

	.read-more {
		font-weight: 600;
		color: #b6467c;
		transition: all 0.2s ease;
	}

	.read-more:hover {
		color: #9a3d65;
	}

	/* Past Sessions List */
	.sessions-list {
	}
	.sessions-list > :not([hidden]) ~ :not([hidden]) {
		margin-top: calc(1rem * calc(1 - 0));
		margin-bottom: calc(1rem * 0);
	}

	.session-item {
		padding: 1.25rem 0;
		border-bottom: 1px solid rgba(74, 108, 170, 0.16);
	}

	.session-item:hover {
		border-bottom-color: var(--acss-blue);
	}

	.session-item-link {
		display: flex;
		gap: 1rem;
	}

	.session-item-thumbnail {
		height: 6rem;
		width: 8rem;
		flex-shrink: 0;
		overflow: hidden;
		border-radius: 0.25rem;
	}

	.session-item-thumbnail img {
		height: 100%;
		width: 100%;
		object-fit: cover;
	}

	.session-item-content {
		flex: 1;
		min-width: 0;
	}

	.session-item-header {
		margin-bottom: 0.5rem;
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}
	@media (min-width: 768px) {
		.session-item-header {
			flex-direction: row;
			align-items: center;
			justify-content: space-between;
		}
	}

	.session-item-title {
		font-size: 1rem;
		font-weight: 600;
		color: rgb(51 65 85);
	}

	.session-item-date {
		font-size: 0.875rem;
		color: rgb(100 116 139);
	}

	.session-item-excerpt {
		font-size: 0.875rem;
		line-height: 1.625;
		color: rgb(71 85 105);
		overflow-wrap: anywhere;
	}
</style>
