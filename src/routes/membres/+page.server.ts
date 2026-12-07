import type { PageServerLoad } from './$types';
import Membres from '#lib/data/membres.json';

type Membre = (typeof Membres)[number];

// Broad fields used to group the member researchers, from their first listed discipline.
const FIELDS = [
	{ id: 'economics', fr: 'Économie', en: 'Economics', match: /ECONOMIC/i },
	{ id: 'management', fr: 'Gestion', en: 'Management', match: /MANAGEMENT/i },
	{ id: 'finance', fr: 'Finance', en: 'Finance', match: /FINANCE/i },
	{ id: 'quantitative', fr: 'Mathématiques et informatique', en: 'Mathematics and computer science', match: /MATHEMATIC|COMPUTER/i },
	{ id: 'cognitive', fr: 'Sciences cognitives', en: 'Cognitive sciences', match: /COGNITIVE/i },
	{ id: 'social', fr: 'Sociologie et philosophie', en: 'Sociology and philosophy', match: /SOCIOLOG|PHILOSOPH/i }
] as const;
const OTHER = { id: 'other', fr: 'Autres disciplines', en: 'Other fields' };

export const load = (async () => {
	const groups = [...FIELDS, OTHER].map(({ id, fr, en }) => ({ id, fr, en, membres: [] as Membre[] }));
	for (const membre of Membres) {
		const discipline = membre.disciplines[0] ?? '';
		const index = FIELDS.findIndex((field) => field.match.test(discipline));
		groups[index === -1 ? groups.length - 1 : index].membres.push(membre);
	}
	// Largest fields first; the catch-all group always last
	const fields = groups.slice(0, -1).sort((a, b) => b.membres.length - a.membres.length);
	return {
		groups: [...fields, groups[groups.length - 1]].filter((group) => group.membres.length > 0)
	};
}) satisfies PageServerLoad;
