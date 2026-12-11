/**
 * A session announced before its subject is known: its title is a placeholder ("TBA", "TBC (Rescheduled)").
 * Its page stays reachable but is not indexed nor listed in the sitemap, and it is not used as the home
 * page announcement while a session with a real title follows.
 */
export const isPlaceholderTitle = (title: string | null | undefined) =>
	!title?.trim() || /^\s*(?:TBA|TBC|TBD)\b/i.test(title);

/** An abstract that only says "TBA" is no abstract: nothing to show nor to use as a description. */
export const hasAbstract = (seminar: { abstractText?: string | null }) =>
	!isPlaceholderTitle(seminar.abstractText);

/**
 * The name to show for a session: its title, or the speaker while the title is a placeholder, so pages,
 * lists and structured data never lead with "TBA".
 */
export const sessionHeading = (seminar: { title?: string | null; presenter?: string | null }) =>
	isPlaceholderTitle(seminar.title) && seminar.presenter?.trim()
		? seminar.presenter.trim()
		: (seminar.title ?? '');
