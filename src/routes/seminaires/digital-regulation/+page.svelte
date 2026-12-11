<script lang="ts">
	import { sessionHeading } from '#lib/helpers/seminar.js';
	import SEO from '#lib/seo/SEO.svelte';
	import StructuredData from '#lib/seo/StructuredData.svelte';
	import { generateCollectionPageSchema } from '#lib/seo/schema-utils.js';
	import type { PageProps } from './$types';
	import * as m from '#lib/paraglide/messages.js';
	import SeminarItem from '#lib/components/layout/SeminarItem.svelte';
	import Breadcrumb from '#lib/components/layout/Breadcrumb.svelte';
	import WorkshopInfo from '#lib/components/layout/WorkshopInfo.svelte';
	import { isEnglish } from '#lib/helpers/locale.js';

	let { data }: PageProps = $props();
</script>

<SEO
	title="{m.digital_regulation()} | Institut ACSS-PSL"
	description={m.seo_digital_regulation_description()}
/>
<StructuredData
	data={generateCollectionPageSchema({
		name: m.digital_regulation(),
		description: m.seo_digital_regulation_description(),
		url: '/seminaires/digital-regulation',
		items: [...data.seminars_upcoming, ...data.seminars_past]
			.filter((seminar) => seminar.slug)
			.map((seminar) => ({
				name: sessionHeading(seminar),
				url: `/seminaires/digital-regulation/${seminar.slug}`
			}))
	})}
/>

<Breadcrumb
	title={m.digital_regulation()}
	title_path="Digital Regulation"
	link="seminaires"
	link_text={m.seminars()}
/>

<WorkshopInfo type="digitalReg" variant="card" />

{#if data.seminars_upcoming.length > 0}
	<h2>{isEnglish() ? 'Upcoming sessions' : 'Sessions à venir'}</h2>

	<div class="sessions-grid">
		{#each data.seminars_upcoming as seminar (seminar.id)}
			<SeminarItem {seminar} type="digitalReg" abstract={false} />
		{/each}
	</div>
{/if}

{#if data.seminars_past.length > 0}
	<h2 class="past-title">{isEnglish() ? 'Past sessions' : 'Sessions passées'}</h2>

	<div class="sessions-grid">
		{#each data.seminars_past as seminar (seminar.id)}
			<SeminarItem {seminar} type="digitalReg" abstract={false} />
		{/each}
	</div>
{/if}

<style lang="postcss">
	h2 {
		margin-bottom: 0.25rem;
		font-family: var(--font-heading);
		font-size: 1.5rem;
		font-weight: 600;
		color: var(--color-heading);
	}

	h2.past-title {
		margin-top: 2.5rem;
	}

	.sessions-grid {
		display: grid;
	}
</style>
