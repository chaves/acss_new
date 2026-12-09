<script lang="ts">
	import SEO from '#lib/seo/SEO.svelte';
	import StructuredData from '#lib/seo/StructuredData.svelte';
	import { pageUrl } from '#lib/seo/schema-utils.js';
	import Breadcrumb from '#lib/components/layout/Breadcrumb.svelte';
	import Link from '#lib/components/Link.svelte';
	import { getLocale } from '#lib/paraglide/runtime.js';
	import { BASE_URL } from '#lib/constants.js';
	import content from '#lib/data/research-projects.json';
	import type { Person, ResearchProject } from '#lib/server/projects.js';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
	const copy = content[getLocale()];
	const path = '/projets';

	const current = $derived(data.research.filter((project) => project.status !== 'COMPLETED'));
	const completed = $derived(data.research.filter((project) => project.status === 'COMPLETED'));

	function period(project: ResearchProject) {
		if (project.endYear && project.endYear !== project.startYear) return `${project.startYear} – ${project.endYear}`;
		if (project.endYear) return String(project.startYear);
		return `${project.status === 'UPCOMING' ? copy.from : copy.since} ${project.startYear}`;
	}
	const named = (person: Person) => (person.affiliation ? `${person.name} (${person.affiliation})` : person.name);
	const paragraphs = (text: string) => text.split(/\n\s*\n/).map((part) => part.trim()).filter(Boolean);
	const shortUrl = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
	const memberOf = (person: Person) => ({
		'@type': 'Person',
		name: person.name,
		...(person.affiliation ? { affiliation: { '@type': 'Organization', name: person.affiliation } } : {})
	});
</script>

<SEO title={`${copy.title} | Institut ACSS-PSL`} description={copy.description} />
<StructuredData
	data={{
		'@type': 'CollectionPage',
		name: copy.title,
		description: copy.description,
		url: pageUrl(path),
		inLanguage: getLocale(),
		isPartOf: { '@type': 'WebSite', name: 'Institut ACSS-PSL', url: BASE_URL },
		hasPart: data.research.map((project) => ({
			'@type': 'ResearchProject',
			name: project.title ? `${project.name} : ${project.title}` : project.name,
			url: `${pageUrl(path)}#${project.id}`,
			...(project.summary ? { description: project.summary } : {}),
			foundingDate: String(project.startYear),
			member: [project.lead, ...project.coLeads, ...project.collaborators].filter((person) => person.name).map(memberOf)
		}))
	}}
/>
<Breadcrumb title={copy.title} title_path={copy.short} />

<div class="research-page">
	<section class="intro">
		<p class="lead">{copy.lead}</p>
	</section>

	{#snippet card(project: ResearchProject)}
		<li id={project.id} class="project" class:completed={project.status === 'COMPLETED'}>
			<p class="meta">
				<span class="status status-{project.status.toLowerCase()}">{copy.status[project.status]}</span>
				<span>{period(project)}</span>
			</p>
			<h3>{project.name}</h3>
			{#if project.title}<p class="subtitle">{project.title}</p>{/if}
			{#if project.lead.name}<p class="lead-line"><span>{copy.leadLabel}</span> {named(project.lead)}</p>{/if}
			{#each paragraphs(project.summary) as paragraph, i (i)}<p class="summary">{paragraph}</p>{/each}
			{#if project.coLeads.length || project.collaborators.length}
				<dl class="people">
					{#if project.coLeads.length}<div><dt>{copy.coLeadsLabel}</dt><dd>{project.coLeads.map(named).join(' · ')}</dd></div>{/if}
					{#if project.collaborators.length}<div><dt>{copy.collaboratorsLabel}</dt><dd>{project.collaborators.map(named).join(' · ')}</dd></div>{/if}
				</dl>
			{/if}
			{#if project.publications.length || project.links.length}
				<div class="refs">
					{#each [{ label: copy.publicationsLabel, items: project.publications }, { label: copy.linksLabel, items: project.links }] as group (group.label)}
						{#if group.items.length}
							<div>
								<p class="refs-title">{group.label}</p>
								<ul>
									{#each group.items as item, i (i)}
										<li>
											{#if item.url}<a href={item.url} target="_blank" rel="noopener noreferrer">{item.label || shortUrl(item.url)} ↗</a>{:else}{item.label}{/if}
										</li>
									{/each}
								</ul>
							</div>
						{/if}
					{/each}
				</div>
			{/if}
		</li>
	{/snippet}

	{#if data.research.length}
		{#if current.length}
			<section aria-labelledby="current-title">
				<h2 id="current-title">{copy.ongoingTitle}</h2>
				<ul class="project-grid">
					{#each current as project (project.id)}{@render card(project)}{/each}
				</ul>
			</section>
		{/if}
		{#if completed.length}
			<section aria-labelledby="completed-title">
				<h2 id="completed-title">{copy.completedTitle}</h2>
				<ul class="project-grid">
					{#each completed as project (project.id)}{@render card(project)}{/each}
				</ul>
			</section>
		{/if}
	{:else}
		<p class="empty">{copy.empty}</p>
	{/if}

	<aside class="cluster" aria-labelledby="cluster-title">
		<h2 id="cluster-title">{copy.clusterTitle}</h2>
		<p>{copy.clusterText}</p>
		<Link href="/cluster/projets" class="cluster-link">{copy.clusterLink} →</Link>
	</aside>
</div>

<style>
	.research-page {
		display: grid;
		gap: clamp(2.5rem, 5vw, 3.75rem);
		color: var(--color-body);
	}
	p {
		margin: 0;
		line-height: 1.8;
	}
	h2 {
		margin: 0 0 1.25rem;
		font-family: var(--font-heading);
		font-size: clamp(1.3rem, 2.2vw, 1.65rem);
		font-weight: 600;
		color: var(--color-heading);
	}
	.lead {
		max-width: 72ch;
		font-size: clamp(1.08rem, 1.7vw, 1.25rem);
		line-height: 1.65;
		font-weight: 500;
		color: var(--color-heading);
	}
	.project-grid {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 1.1rem;
		align-items: start;
	}
	.project {
		display: grid;
		gap: 0.6rem;
		align-content: start;
		padding: 1.5rem 1.6rem;
		border: 1px solid #d5deec;
		border-top: 3px solid var(--acss-red);
		border-radius: 0.4rem 0.4rem 0.9rem 0.9rem;
		background: #fff;
		scroll-margin-top: 8rem;
	}
	.project.completed {
		border-top-color: var(--acss-blue-dark);
	}
	.project:target {
		box-shadow: 0 0 0 3px #e9b9cf;
	}
	.meta {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.4rem 0.9rem;
		font-size: 0.8rem;
		color: var(--color-muted);
	}
	.status {
		padding: 0.15rem 0.6rem;
		border-radius: 0.35rem;
		font-weight: 700;
	}
	.status-ongoing {
		background: #fbeef4;
		color: var(--acss-red-dark);
	}
	.status-upcoming {
		background: #eef3fb;
		color: var(--acss-blue-dark);
	}
	.status-completed {
		background: #edf0f4;
		color: #4b5a70;
	}
	h3 {
		margin: 0;
		font-family: var(--font-heading);
		font-size: 1.35rem;
		font-weight: 600;
		line-height: 1.3;
		color: var(--color-heading);
	}
	.subtitle {
		margin-top: -0.3rem;
		font-size: 0.95rem;
		line-height: 1.55;
		font-weight: 500;
		color: var(--color-heading);
	}
	.lead-line {
		font-size: 0.88rem;
		line-height: 1.6;
	}
	.lead-line span,
	.people dt,
	.refs-title {
		font-weight: 600;
		color: var(--color-heading);
	}
	.summary {
		font-size: 0.93rem;
		line-height: 1.75;
	}
	.people {
		display: grid;
		gap: 0.45rem;
		margin: 0.2rem 0 0;
		padding-top: 0.7rem;
		border-top: 1px solid #e3e9f2;
		font-size: 0.85rem;
		line-height: 1.6;
	}
	.people dd {
		margin: 0;
	}
	.refs {
		display: grid;
		gap: 0.5rem;
		font-size: 0.85rem;
	}
	.refs ul {
		margin: 0.15rem 0 0;
		padding-left: 1.1rem;
		line-height: 1.6;
		overflow-wrap: anywhere;
	}
	.refs a,
	.research-page :global(.cluster-link) {
		color: var(--acss-blue-dark);
		text-decoration: underline;
		text-underline-offset: 0.2em;
	}
	.empty,
	.cluster {
		padding: 1.25rem 1.4rem;
		border-radius: var(--radius-lg);
		background: var(--bg-secondary);
		font-size: 0.92rem;
	}
	.cluster {
		display: grid;
		gap: 0.5rem;
		border-left: 3px solid var(--acss-red);
		border-radius: 0 0.7rem 0.7rem 0;
	}
	.cluster h2 {
		margin: 0;
		font-size: 1.15rem;
	}
	.research-page :global(.cluster-link) {
		justify-self: start;
		font-weight: 600;
	}
	a:focus-visible,
	.research-page :global(.cluster-link:focus-visible) {
		outline: 3px solid var(--acss-red);
		outline-offset: 3px;
	}
	@media (max-width: 820px) {
		.project-grid {
			grid-template-columns: minmax(0, 1fr);
		}
	}
</style>
