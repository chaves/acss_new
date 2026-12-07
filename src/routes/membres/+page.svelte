<script lang="ts">
    import SEO from '#lib/seo/SEO.svelte';
    import type { PageData } from './$types';
    import * as m from '#lib/paraglide/messages.js';
    import Breadcrumb from '#lib/components/layout/Breadcrumb.svelte';
    import { isEnglish } from '#lib/helpers/locale.js';
    let { data }: { data: PageData } = $props();
    let isEn = $derived(isEnglish());
</script>

<SEO title="Institut ACSS-PSL : {m.members()}" description={m.seo_members_description()} />

<Breadcrumb title={m.members()} title_path={m.members()} />

<!-- Grouped by broad field; the order follows the size of each group -->
<nav class="field-index" aria-label={isEn ? 'Fields' : 'Disciplines'}>
	{#each data.groups as group (group.id)}
		<a href="#{group.id}">{isEn ? group.en : group.fr} <span>{group.membres.length}</span></a>
	{/each}
</nav>

{#each data.groups as group (group.id)}
	<section class="field" id={group.id} aria-labelledby="{group.id}-title">
		<h2 class="field-title" id="{group.id}-title">{isEn ? group.en : group.fr}</h2>
		<div class="people-grid">
			{#each group.membres as membre (membre.slug)}
				<div class="person-card">
					<div class="person-layout">
						<img
							class="person-photo"
							src="/images/photos_members/{membre.photo}"
							alt="{membre.first_name} {membre.last_name}"
							width="80"
							height="80"
							loading="lazy"
							decoding="async"
						/>
						<div>
							<strong class="person-name">
								{membre.first_name}
								{membre.last_name}
							</strong>
							<p class="person-description">
								{membre.affiliations[0]}<br />
								<span class="person-discipline">{membre.disciplines[0]}</span>
							</p>
						</div>
					</div>
				</div>
			{/each}
		</div>
	</section>
{/each}

<style lang="postcss">
	.field-index {
		display: flex;
		flex-wrap: wrap;
		gap: 0.25rem 1.5rem;
		margin-bottom: 0.5rem;
	}

	.field-index a {
		display: inline-flex;
		align-items: center;
		gap: 0.375rem;
		min-height: 2.75rem;
		color: var(--color-heading);
		font-size: 0.8125rem;
		font-weight: 600;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		text-decoration: none;
	}

	.field-index span {
		color: var(--acss-red);
		font-weight: 700;
	}

	.field {
		padding-top: clamp(1.5rem, 3vw, 2.25rem);
		scroll-margin-top: 6rem;
	}

	.field-title {
		display: flex;
		align-items: center;
		gap: 1rem;
		margin: 0 0 1.25rem;
		color: var(--color-heading);
		font-family: var(--font-heading);
		font-size: clamp(1.375rem, 2.2vw, 1.75rem);
		font-weight: 600;
	}

	.field-title::after {
		content: '';
		flex: 1;
		height: 1px;
		background: rgba(20, 36, 74, 0.16);
	}

	.person-discipline {
		color: var(--color-muted);
		text-transform: uppercase;
		letter-spacing: 0.04em;
		font-size: 0.6875rem;
	}

	.people-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 20rem), 1fr));
		gap: 1rem;
	}

	.person-card {
		height: 100%;
		padding: 1.25rem;
		border: 1px solid rgba(20, 36, 74, 0.08);
		border-radius: var(--radius-md);
		background: white;
	}

	.person-layout {
		display: flex;
		align-items: center;
		gap: 1rem;
	}

	.person-photo {
		width: 5rem;
		height: 5rem;
		flex: none;
		border-radius: 50%;
		object-fit: cover;
	}

	.person-name {
		display: block;
		font-family: var(--font-heading);
		color: var(--color-heading);
	}

	.person-description {
		margin-top: 0.5rem;
		color: var(--color-body);
		font-size: 0.75rem;
		line-height: 1.5;
	}
</style>
