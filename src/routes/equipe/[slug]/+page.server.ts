import type { PageServerLoad } from './$types';
import { authors, contentEntries } from '#lib/server/content.js';
import { error } from '@sveltejs/kit';

export const prerender = true;

export const load = (async ({ params }) => {
	try {
		const membre = await authors.getBySlug(params.slug);

		if (!membre) {
			throw error(404, `Team member not found: ${params.slug}`);
		}

		return {
			membre: [membre]
		};
	} catch (err) {
		console.error('Error loading team member:', err);
		if ((err as { status?: number }).status === 404) {
			throw err;
		}
		return { membre: [] };
	}
}) satisfies PageServerLoad;

export function entries() {
	return contentEntries('AUTHOR', 'acss_engineer');
}
