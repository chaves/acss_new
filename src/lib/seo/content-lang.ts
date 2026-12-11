/**
 * Language of a piece of CMS content (post, seminar abstract, session, good-practices page).
 *
 * The CMS has no language field and nothing is translated: the same text is served under /fr and /en.
 * Each item therefore has one canonical URL, in its own language, and its text is marked with that
 * language. Deterministic at build time: counts of very common function words, English on a tie
 * (most of the content is in English).
 */

export type ContentLang = 'fr' | 'en';

const FRENCH = new Set(
	'le la les des du de et est un une pour dans que qui sur avec par pas au aux ce cette sont nous ont été leur leurs entre mais ou se sa son ses plus comme être'.split(
		' '
	)
);
const ENGLISH = new Set(
	'the and of to is in that for with on are this by from as be we an our which at it its these their has have was were not or can how between'.split(
		' '
	)
);

export function detectLang(...texts: Array<string | null | undefined>): ContentLang {
	let french = 0;
	let english = 0;
	const words = texts
		.filter(Boolean)
		.join(' ')
		.toLowerCase()
		.match(/[a-zàâçéèêëîïôûùüÿœ']+/g);
	for (const word of words ?? []) {
		if (FRENCH.has(word)) french++;
		if (ENGLISH.has(word)) english++;
	}
	return french > english ? 'fr' : 'en';
}
