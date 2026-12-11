/** Today's date in Paris, as YYYY-MM-DD: the seminars take place in France, whatever the machine's time zone. */
export function todayInParis(now = new Date()) {
	const parts = Object.fromEntries(
		new Intl.DateTimeFormat('en-GB', {
			timeZone: 'Europe/Paris',
			year: 'numeric',
			month: '2-digit',
			day: '2-digit'
		})
			.formatToParts(now)
			.map((part) => [part.type, part.value])
	);
	return `${parts.year}-${parts.month}-${parts.day}`;
}
