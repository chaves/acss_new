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
			name: buildEventName('Digital Regulation Workshop', seminar.title),
			description: seoDescription,
			startDate: seminar.date,
			location: seminar.location ? { name: seminar.location } : undefined,
			presenter: seminar.presenter,
			url: `/seminaires/digital-regulation/${seminar.slug}`
		})
	);

	const breadcrumbSchema = $derived(
		generateBreadcrumbSchema([
			{ name: 'Institut ACSS-PSL', url: '/' },
			{ name: 'Séminaires', url: '/seminaires' },
			{ name: 'Digital Regulation Workshop', url: '/seminaires/digital-regulation' },
			{ name: seminar.title, url: `/seminaires/digital-regulation/${seminar.slug}` }
		])
	);
</script>

<SEO
	title="Digital Regulation: {seminar.title} | Institut ACSS-PSL"
	description={seoDescription}
	type="article"
/>
<StructuredData data={eventSchema} />
<StructuredData data={breadcrumbSchema} />

<Breadcrumb
	schema={false}
	title={seminar.title}
	title_path={seminar.title}
	link="seminaires/digital-regulation"
	link_text={m.digital_regulation()}
/>

<SeminarSession {seminar} workshop="digitalReg" listPath="/seminaires/digital-regulation" />
