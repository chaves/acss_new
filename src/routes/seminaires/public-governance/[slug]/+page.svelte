<script lang="ts">
	import SEO from '#lib/seo/SEO.svelte';
	import StructuredData from '#lib/seo/StructuredData.svelte';
	import {
		generateEventSchema,
		generateBreadcrumbSchema,
		buildEventName
	} from '#lib/seo/schema-utils.js';
	import * as m from '#lib/paraglide/messages.js';
	import Breadcrumb from '#lib/components/layout/Breadcrumb.svelte';
	import SeminarSession from '#lib/components/layout/SeminarSession.svelte';
	import type { PageData } from './$types';

	const { data }: { data: PageData } = $props();
	const seminar = $derived(data.seminar);

	// Abstract makes the better description; fall back to speaker + title.
	const seoDescription = $derived(
		seminar.abstractText || `${seminar.presenter} - ${seminar.title}`
	);

	const eventSchema = $derived(
		generateEventSchema({
			name: buildEventName('Political Economy + AI Seminar', seminar.title),
			description: seoDescription,
			startDate: seminar.date,
			location: seminar.location ? { name: seminar.location } : undefined,
			presenter: seminar.presenter,
			url: `/seminaires/public-governance/${seminar.slug}`
		})
	);

	const breadcrumbSchema = $derived(
		generateBreadcrumbSchema([
			{ name: 'Institut ACSS-PSL', url: '/' },
			{ name: 'Séminaires', url: '/seminaires' },
			{ name: 'Political Economy + AI Seminar', url: '/seminaires/public-governance' },
			{ name: seminar.title, url: `/seminaires/public-governance/${seminar.slug}` }
		])
	);
</script>

<SEO
	title="Political Economy + AI: {seminar.title} | Institut ACSS-PSL"
	description={seoDescription}
	type="article"
/>
<StructuredData data={eventSchema} />
<StructuredData data={breadcrumbSchema} />

<Breadcrumb
	schema={false}
	title={seminar.title}
	title_path={seminar.title}
	link="seminaires/public-governance"
	link_text={m.public_governance()}
/>

<SeminarSession {seminar} workshop="pub" listPath="/seminaires/public-governance" />
