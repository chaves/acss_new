<script lang="ts">
	// Page of one workshop session (NLP, TrEnCE, Political Economy + AI, Digital Regulation): metadata,
	// Event and breadcrumb schemas, then the session itself. The four routes only differ by their series.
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
	import { workshops, type WorkshopType } from '#lib/data/workshops.js';
	import type { Seminar } from '#lib/types/index.js';
	import { hasAbstract, isPlaceholderTitle, sessionHeading } from '#lib/helpers/seminar.js';
	import { generateDescription } from '#lib/helpers/ui.js';

	let {
		seminar,
		workshop,
		contentLang
	}: { seminar: Seminar; workshop: WorkshopType; contentLang: 'fr' | 'en' } = $props();

	const series = $derived(workshops[workshop]);
	const labels: Record<WorkshopType, () => string> = {
		nlp: m.seminaire_nlp,
		pub: m.public_governance,
		digitalReg: m.digital_regulation,
		TrEnCE: m.trence
	};

	// The speaker stands in for a title not known yet ("TBA").
	const heading = $derived(sessionHeading(seminar));

	// Abstract makes the better description; fall back to speaker + title.
	const seoDescription = $derived(
		(hasAbstract(seminar) && seminar.abstractText) || `${seminar.presenter} - ${heading}`
	);
	const url = $derived(`${series.path}/${seminar.slug}`);
	// Canonical URL, in the language of the session.
	const canonicalPath = $derived(`/${contentLang}${url}`);

	const eventSchema = $derived(
		generateEventSchema({
			name: buildEventName(series.name, heading),
			description: seoDescription,
			startDate: seminar.date,
			time: seminar.time,
			durationMinutes: 'durationMinutes' in series ? series.durationMinutes : undefined,
			online: series.online,
			onlineUrl:
				'externalLink' in series && workshop === 'pub' ? series.externalLink.url : undefined,
			location: seminar.location ? { name: seminar.location } : undefined,
			presenter: seminar.presenter,
			url: canonicalPath
		})
	);

	const breadcrumbSchema = $derived(
		generateBreadcrumbSchema([
			{ name: m.home(), url: '/' },
			{ name: m.seminars(), url: '/seminaires' },
			{ name: labels[workshop](), url: series.path },
			{ name: heading, url }
		])
	);
</script>

<SEO
	title="{series.titlePrefix}: {heading} | Institut ACSS-PSL"
	description={generateDescription(seoDescription)}
	type="article"
	noindex={isPlaceholderTitle(seminar.title)}
/>
<StructuredData data={eventSchema} />
<StructuredData data={breadcrumbSchema} />

<Breadcrumb
	schema={false}
	title={heading}
	title_path={heading}
	link={series.path.slice(1)}
	link_text={labels[workshop]()}
/>

<SeminarSession {seminar} {workshop} listPath={series.path} />
