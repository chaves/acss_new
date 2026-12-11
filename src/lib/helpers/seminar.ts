/**
 * A session announced before its subject is known: its title is a placeholder ("TBA", "TBC (Rescheduled)").
 * Its page stays reachable but is not indexed nor listed in the sitemap, and it is not used as the home
 * page announcement while a session with a real title follows.
 */
export const isPlaceholderTitle = (title: string | null | undefined) =>
	!title?.trim() || /^\s*(?:TBA|TBC|TBD)\b/i.test(title);
