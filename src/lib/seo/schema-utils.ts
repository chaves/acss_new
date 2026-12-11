/**
 * Utility functions for generating Schema.org structured data
 */

import { getLocale, locales } from '#lib/paraglide/runtime.js';
import { BASE_URL } from '#lib/constants.js';

/** Stable identifier of the institute, referenced by every other entity instead of a nameless copy. */
export const ORGANIZATION_ID = `${BASE_URL}/#organization`;
const LINKEDIN_URL = 'https://www.linkedin.com/company/acss-psl';
const LOGO = '/images/logos/acss_logo.svg';
/** Raster default for entities whose image must be a photo-like format (Google ignores SVG there). */
const DEFAULT_IMAGE = '/images/og-default.png';

/** Reference to the institute, for author, publisher, organizer and memberOf: type and name kept for consumers that don't resolve @id. */
const organizationRef = () => ({
	'@type': 'Organization',
	'@id': ORGANIZATION_ID,
	name: 'Institut ACSS-PSL'
});

/**
 * Absolute URL for a page, carrying the active locale prefix.
 *
 * Both `/equipe/x` and `/fr/equipe/x` resolve, but the canonical form is the
 * prefixed one, so schema URLs must match it — otherwise the same entity is
 * described under two different identifiers.
 */
export function pageUrl(path: string): string {
	const clean = path.startsWith('/') ? path : `/${path}`;
	const [, first] = clean.split('/');

	// Already prefixed by the caller — leave it alone.
	if (locales.includes(first as never)) {
		return `${BASE_URL}${clean}`.replace(/\/$/, '') || BASE_URL;
	}

	const prefixed = `${BASE_URL}/${getLocale()}${clean}`;
	return prefixed.replace(/\/$/, '');
}

/**
 * Absolute URL for a static asset. Assets are served without a locale prefix.
 */
function assetUrl(path: string): string {
	return path.startsWith('http') ? path : `${BASE_URL}${path}`;
}

/**
 * Qualify a session title with its seminar series, without repeating the series
 * name when the title already carries it.
 */
export function buildEventName(series: string, title: string): string {
	const normalise = (value: string) => value.toLowerCase().replace(/\s+/g, ' ').trim();
	return normalise(title).includes(normalise(series)) ? title : `${series}: ${title}`;
}

/**
 * Generate Organization schema: the one full description of the institute, which the
 * other entities point to through its @id.
 */
export function generateOrganizationSchema() {
	return {
		'@type': ['Organization', 'ResearchOrganization'],
		'@id': ORGANIZATION_ID,
		name: 'Institut ACSS-PSL',
		alternateName: [
			'ACSS-PSL',
			'Applied Computational Social Sciences Institute',
			'Applied Computational Social Sciences - Data-Intensive Governance'
		],
		url: pageUrl('/'),
		logo: assetUrl(LOGO),
		description:
			'Institute of Université PSL, hosted at Université Paris Dauphine-PSL, that combines social science research with data science for better governance.',
		sameAs: [LINKEDIN_URL],
		parentOrganization: {
			'@type': 'CollegeOrUniversity',
			name: 'Université PSL',
			url: 'https://psl.eu'
		},
		address: {
			'@type': 'PostalAddress',
			streetAddress: 'Place du Maréchal de Lattre de Tassigny',
			addressLocality: 'Paris',
			postalCode: '75016',
			addressCountry: 'FR'
		}
	};
}

/** A post author as the CMS returns it. */
export type ArticleAuthor = {
	FirstName?: string | null;
	LastName?: string | null;
	Slug?: string | null;
	type?: string | null;
	homepage?: string | null;
};

/** Display name of a CMS author: the CMS stores first and last names separately, sometimes with stray spaces. */
export function authorName(author: ArticleAuthor): string {
	return `${author.FirstName ?? ''} ${author.LastName ?? ''}`.replace(/\s+/g, ' ').trim();
}

/**
 * Generate BlogPosting schema. Named authors when the CMS lists them (team members link to their
 * page, others to their homepage); the institute otherwise.
 */
export function generateArticleSchema(article: {
	title: string;
	description: string;
	publishedAt: string;
	modifiedAt?: string;
	image?: string;
	authors?: ArticleAuthor[] | null;
	url: string;
	inLanguage?: string;
}) {
	const people = (article.authors ?? [])
		.map((author) => {
			const name = authorName(author);
			if (!name) return null;
			const url =
				author.type === 'acss_engineer' && author.Slug
					? pageUrl(`/equipe/${author.Slug}`)
					: author.homepage || undefined;
			return { '@type': 'Person', name, ...(url && { url }) };
		})
		.filter((person) => person !== null);

	// The CMS sets updatedAt a few milliseconds before publishedAt: never report a modification before publication.
	const modified =
		article.modifiedAt && article.modifiedAt > article.publishedAt
			? article.modifiedAt
			: article.publishedAt;

	return {
		'@type': 'BlogPosting',
		headline: article.title,
		description: article.description,
		image: assetUrl(article.image || DEFAULT_IMAGE),
		datePublished: article.publishedAt,
		dateModified: modified,
		...(article.inLanguage && { inLanguage: article.inLanguage }),
		author: people.length ? people : [organizationRef()],
		publisher: {
			...organizationRef(),
			logo: {
				'@type': 'ImageObject',
				url: assetUrl(LOGO)
			}
		},
		mainEntityOfPage: {
			'@type': 'WebPage',
			'@id': pageUrl(article.url)
		}
	};
}

/**
 * ISO 8601 date-time in Paris for a session date (YYYY-MM-DD…) and CMS time (HH:MM[:SS…]), with the
 * offset in force that day (+01:00 in winter, +02:00 in summer). Date only when the time is unknown.
 */
export function parisDateTime(date: string, time?: string | null, addMinutes = 0): string {
	const day = date.slice(0, 10);
	const match = time?.match(/^(\d{1,2}):(\d{2})/);
	if (!match) return day;
	const minutes = Number(match[1]) * 60 + Number(match[2]) + addMinutes;
	// Offset at noon UTC that day: the clocks change at night, never during a session.
	const noon = new Date(`${day}T12:00:00Z`);
	const name =
		new Intl.DateTimeFormat('en-US', { timeZone: 'Europe/Paris', timeZoneName: 'longOffset' })
			.formatToParts(noon)
			.find((part) => part.type === 'timeZoneName')?.value ?? 'GMT+01:00';
	const offset = name.replace('GMT', '') || '+00:00';
	const hh = String(Math.floor(minutes / 60) % 24).padStart(2, '0');
	const mm = String(minutes % 60).padStart(2, '0');
	return `${day}T${hh}:${mm}:00${offset}`;
}

/**
 * Generate Event schema. Online series get a VirtualLocation; the others the place given in the CMS,
 * or the institute.
 */
export function generateEventSchema(event: {
	name: string;
	description: string;
	/** Session date, YYYY-MM-DD or ISO. */
	startDate: string;
	/** Session start time, HH:MM[:SS], Paris time. */
	time?: string | null;
	/** Session end time, HH:MM, Paris time; otherwise derived from durationMinutes. */
	endTime?: string | null;
	/** Known length of a session of this series, to give an end time. */
	durationMinutes?: number;
	online?: boolean;
	/** Where an online series lives, when it has its own site. */
	onlineUrl?: string;
	location?: {
		name?: string;
		address?: string;
	};
	presenter?: string;
	image?: string;
	url: string;
}) {
	const url = pageUrl(event.url);
	const startDate = parisDateTime(event.startDate, event.time);
	const endDate = !startDate.includes('T')
		? undefined
		: event.endTime
			? parisDateTime(event.startDate, event.endTime)
			: event.durationMinutes
				? parisDateTime(event.startDate, event.time, event.durationMinutes)
				: undefined;

	// Seminar location is free text in the CMS and often missing; in-person series fall back to the institute.
	const location = event.online
		? { '@type': 'VirtualLocation', url: event.onlineUrl || url }
		: {
				'@type': 'Place',
				name: event.location?.name || 'Institut ACSS-PSL, Université Paris Dauphine-PSL',
				address: {
					'@type': 'PostalAddress',
					streetAddress:
						event.location?.address || 'Place du Maréchal de Lattre de Tassigny, 75016 Paris',
					addressLocality: 'Paris',
					addressCountry: 'FR'
				}
			};

	return {
		'@type': 'Event',
		name: event.name,
		description: event.description,
		startDate,
		...(endDate && { endDate }),
		eventStatus: 'https://schema.org/EventScheduled',
		eventAttendanceMode: event.online
			? 'https://schema.org/OnlineEventAttendanceMode'
			: 'https://schema.org/OfflineEventAttendanceMode',
		location,
		...(event.presenter && {
			performer: {
				'@type': 'Person',
				name: event.presenter
			}
		}),
		image: assetUrl(event.image || DEFAULT_IMAGE),
		organizer: { ...organizationRef(), url: pageUrl('/') },
		url
	};
}

/**
 * Generate Person schema
 */
export function generatePersonSchema(person: {
	name: string;
	jobTitle?: string;
	affiliation?: string;
	/** Additional affiliations beyond the primary one. */
	affiliations?: string[];
	/** Areas of expertise — the Schema.org property for what a person works on. */
	knowsAbout?: string[];
	/** Authoritative profiles elsewhere, used to disambiguate the entity. */
	sameAs?: string[];
	image?: string;
	url: string;
	email?: string;
}) {
	const affiliationNames = [
		...(person.affiliation ? [person.affiliation] : []),
		...(person.affiliations ?? [])
	].filter((name, index, all) => name && all.indexOf(name) === index);

	const affiliation = affiliationNames.map((name) => ({
		'@type': 'Organization',
		name
	}));

	const sameAs = (person.sameAs ?? []).filter(Boolean);
	const knowsAbout = (person.knowsAbout ?? []).filter(Boolean);

	return {
		'@type': 'Person',
		name: person.name,
		...(person.jobTitle && { jobTitle: person.jobTitle }),
		...(affiliation.length && {
			affiliation: affiliation.length === 1 ? affiliation[0] : affiliation
		}),
		...(knowsAbout.length && { knowsAbout }),
		...(sameAs.length && { sameAs }),
		...(person.image && { image: assetUrl(person.image) }),
		url: pageUrl(person.url),
		...(person.email && { email: person.email }),
		memberOf: { ...organizationRef(), url: pageUrl('/') }
	};
}

/**
 * Generate Dataset schema for a dataset page: downloadable files, coverage and reference paper.
 */
export function generateDatasetSchema(dataset: {
	name: string;
	description: string;
	url: string;
	temporalCoverage?: string;
	spatialCoverage?: string;
	citation?: { name: string; url: string };
	files: Array<{ url: string; encodingFormat: string }>;
	keywords?: string[];
}) {
	return {
		'@type': 'Dataset',
		name: dataset.name,
		description: dataset.description,
		url: pageUrl(dataset.url),
		isAccessibleForFree: true,
		creator: organizationRef(),
		publisher: organizationRef(),
		...(dataset.temporalCoverage && { temporalCoverage: dataset.temporalCoverage }),
		...(dataset.spatialCoverage && { spatialCoverage: dataset.spatialCoverage }),
		...(dataset.keywords?.length && { keywords: dataset.keywords }),
		...(dataset.citation && {
			citation: { '@type': 'CreativeWork', name: dataset.citation.name, url: dataset.citation.url }
		}),
		distribution: dataset.files.map((file) => ({
			'@type': 'DataDownload',
			contentUrl: assetUrl(file.url),
			encodingFormat: file.encodingFormat
		}))
	};
}

/**
 * Generate BreadcrumbList schema
 */
export function generateBreadcrumbSchema(breadcrumbs: Array<{ name: string; url: string }>) {
	return {
		'@type': 'BreadcrumbList',
		itemListElement: breadcrumbs.map((crumb, index) => ({
			'@type': 'ListItem',
			position: index + 1,
			name: crumb.name,
			item: pageUrl(crumb.url)
		}))
	};
}

/**
 * Generate WebSite schema.
 *
 * No SearchAction: the site has no /search route, and declaring a search endpoint
 * that 404s makes the rest of the markup less trustworthy. Add one back only if a
 * real search page ships.
 */
export function generateWebSiteSchema() {
	return {
		'@type': 'WebSite',
		name: 'Institut ACSS-PSL',
		alternateName: 'Applied Computational Social Sciences - Data-Intensive Governance',
		description: 'Applied Computational Social Sciences - Data-Intensive Governance',
		url: pageUrl('/'),
		inLanguage: locales as unknown as string[],
		publisher: organizationRef()
	};
}

/**
 * Generate CollectionPage schema for listing pages (blog, seminar series, team),
 * with an ItemList pointing at each detail page.
 */
export function generateCollectionPageSchema(collection: {
	name: string;
	description: string;
	url: string;
	items: Array<{ name: string; url: string }>;
}) {
	return {
		'@type': 'CollectionPage',
		name: collection.name,
		description: collection.description,
		url: pageUrl(collection.url),
		inLanguage: getLocale(),
		isPartOf: { '@type': 'WebSite', name: 'Institut ACSS-PSL', url: pageUrl('/') },
		mainEntity: {
			'@type': 'ItemList',
			numberOfItems: collection.items.length,
			itemListElement: collection.items.map((item, index) => ({
				'@type': 'ListItem',
				position: index + 1,
				name: item.name,
				url: pageUrl(item.url)
			}))
		}
	};
}
