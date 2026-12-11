import type { PageServerLoad } from './$types';
import { posts, seminars } from '#lib/server/content.js';
import { upcomingAcssSessions } from '#lib/server/acss-sessions.js';
import { todayInParis } from '#lib/server/content-query.js';
import { linkedinPosts } from '#lib/server/linkedin.js';
import { isPlaceholderTitle } from '#lib/helpers/seminar.js';

export const prerender = true;

export const load = (async ({ setHeaders }) => {
	setHeaders({
		'cache-control': 'public, max-age=0, must-revalidate'
	});

	const linkedin = linkedinPosts(3);

	try {
		// Run all API requests and markdown loading concurrently
		const [upcomingSeminars, recentPosts, acssSessions] = await Promise.all([
			seminars.getUpcoming(5),
			posts.getRecent(6),
			upcomingAcssSessions()
		]);

		// Find the next upcoming seminar across all categories
		// Use start of today so seminars happening today are still shown
		const now = new Date(todayInParis() + 'T00:00:00Z');

		// All upcoming seminars, every category, in one shape for the announcement card
		type Upcoming = {
			type: 'acss' | 'nlp' | 'pub' | 'digitalReg' | 'TrEnCE';
			date: Date;
			id: number | null;
			slug: string;
			title: string;
			day: string;
			time: string | undefined;
			location: string | undefined;
			presenter: string | undefined;
			registration: (typeof acssSessions)[number]['frontmatter']['registration'] | null;
		};
		const allUpcoming: Upcoming[] = [];

		for (const session of acssSessions) {
			const sessionDate = new Date(session.frontmatter.date);
			if (sessionDate >= now) {
				const { title, date, time, location, presenter, registration } = session.frontmatter;
				allUpcoming.push({
					type: 'acss',
					date: sessionDate,
					id: null,
					slug: session.slug,
					title,
					day: date,
					time,
					location,
					presenter,
					registration
				});
			}
		}

		// NLP, Public Governance, Digital Regulation and TrEnCE seminars
		for (const seminar of upcomingSeminars) {
			const seminarDate = new Date(seminar.date);
			if (seminarDate >= now) {
				allUpcoming.push({
					type: seminar.type as Upcoming['type'],
					date: seminarDate,
					id: seminar.id,
					slug: seminar.slug,
					title: seminar.title,
					day: seminar.date,
					time: seminar.time,
					location: seminar.location,
					presenter: seminar.presenter,
					registration: null
				});
			}
		}

		// Sort by date ascending; the announcement is the first session with a real title (a "TBA" one
		// only when nothing else is scheduled).
		allUpcoming.sort((a, b) => a.date.getTime() - b.date.getTime());
		const nextSeminar =
			allUpcoming.find((seminar) => !isPlaceholderTitle(seminar.title)) ?? allUpcoming[0] ?? null;

		// Filter out the next seminar from the seminars list to avoid duplication
		// Only filter if nextSeminar is not ACSS (since seminars list only contains NLP and Public Governance)
		const filteredSeminars =
			nextSeminar && nextSeminar.type !== 'acss'
				? upcomingSeminars.filter((s) => s.id !== nextSeminar.id)
				: upcomingSeminars;

		return {
			seminars: filteredSeminars,
			posts: recentPosts,
			nextSeminar,
			linkedin
		};
	} catch (error) {
		// Log the error for debugging
		console.error('Error loading homepage data:', error);
		// Return empty arrays in case of error
		return {
			seminars: [],
			posts: [],
			nextSeminar: null,
			linkedin
		};
	}
}) satisfies PageServerLoad;
