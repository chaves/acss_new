import type { PageServerLoad } from './$types';
import { posts } from '#lib/server/content.js';

export const prerender = true;

export const load = (async ({ setHeaders }) => {
	setHeaders({
		'cache-control': 'public, max-age=0, must-revalidate'
	});

	// Every post: the default page of 10 would leave the older ones reachable only through the sitemap.
	const allPosts = await posts.getAll({ pagination: { pageSize: 1000 } });
	return { posts: allPosts };
}) satisfies PageServerLoad;
