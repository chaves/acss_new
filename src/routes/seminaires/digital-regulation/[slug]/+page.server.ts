import type { PageServerLoad } from './$types';
import { seminars, contentEntries } from '#lib/server/content.js';
import { error } from '@sveltejs/kit';
import { detectLang } from '#lib/seo/content-lang.js';

export const prerender = true;

export const load = (async ({ params }) => {
	const seminar = await seminars.getBySlug(params.slug);

	if (!seminar || seminar.type !== 'digitalReg') {
		throw error(404, 'Seminar not found');
	}

	return {
		seminar,
		contentLang: detectLang(seminar.title, seminar.abstractText || seminar.abstract)
	};
}) satisfies PageServerLoad;

export function entries() {
	return contentEntries('SEMINAR', 'digitalReg');
}
