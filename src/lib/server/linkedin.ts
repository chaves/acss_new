// Latest posts of the ACSS LinkedIn page, taken at build time from the extranet
// (see scripts/snapshot-linkedin.mjs). Images are served by the site itself.
export type LinkedinPost = {
	url: string;
	date: string; // ISO date (YYYY-MM-DD)
	text: string;
	image: { src: string; alt: string } | null;
	/** A PDF shared in the post, copied into the site. */
	document?: { src: string; title: string } | null;
};

const snapshots = import.meta.glob('/.generated/linkedin-posts.json', {
	eager: true,
	import: 'default'
});

/** The most recent posts first; none when the snapshot is missing (the section is optional). */
export function linkedinPosts(limit = Infinity): LinkedinPost[] {
	const posts = (Object.values(snapshots)[0] as LinkedinPost[] | undefined) ?? [];
	return [...posts].sort((a, b) => b.date.localeCompare(a.date)).slice(0, limit);
}
