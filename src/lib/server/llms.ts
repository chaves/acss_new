// Content of /llms.txt (an index for language models) and /llms-full.txt (the same, with the full text of
// the posts, sessions, projects and team). Both are prerendered: a publication triggers a rebuild.
import { BASE_URL } from '#lib/constants.js';
import { institute, keyFacts } from '#lib/data/institute.js';
import { workshops, type WorkshopType } from '#lib/data/workshops.js';
import { isPlaceholderTitle } from '#lib/helpers/seminar.js';
import { stripMarkdown } from '#lib/helpers/ui.js';
import { detectLang } from '#lib/seo/content-lang.js';
import { posts, seminars, authors } from './content.js';
import { allAcssSessions } from './acss-sessions.js';
import { researchProjects } from './projects.js';
import { todayInParis } from './content-query.js';
import type { BlogPost } from '#lib/types/index.js';

const url = (path: string) => `${BASE_URL}${path}`;

/** Curated entry points, in English, in the order a model should read them. */
export const sections = [
	{
		heading: 'Institute',
		links: [
			{
				path: '/en/mission',
				title: 'Mission',
				note: 'Who the institute is and its research programme'
			},
			{
				path: '/en/projets',
				title: 'Research projects',
				note: 'Projects led and supported by the institute, with teams, affiliations and publications'
			},
			{
				path: '/en/equipe',
				title: 'Team',
				note: 'Data science engineers of the institute and their profiles'
			},
			{
				path: '/en/partenariats',
				title: 'Partnerships',
				note: 'Working with the institute'
			},
			{
				path: '/en/cluster',
				title: 'Computing cluster',
				note: 'H100 GPU resources for research projects, access charter and contact'
			},
			{
				path: '/en/cluster/projets',
				title: 'Cluster projects and outputs',
				note: 'Approved research projects running on the GPU servers and their outputs, funded by the Île-de-France Region (SESAME 2023)'
			},
			{
				path: '/en/cluster/bonnes-pratiques',
				title: 'Good practices on the GPU servers',
				note: 'Sharing GPUs, vLLM model servers, VRAM sizing, multi-GPU training, project guidelines'
			}
		]
	},
	{
		heading: 'Seminars and workshops',
		links: [
			{
				path: '/en/seminaires',
				title: 'All seminars',
				note: 'Overview of the series and their schedules'
			},
			{
				path: '/en/seminaires/acss',
				title: 'ACSS Research Seminar',
				note: 'The institute’s seminar: sessions with dates, speakers and abstracts'
			},
			{
				path: '/en/seminaires/nlp',
				title: 'AI & NLP workshop',
				note: 'Natural language processing for social science, by videoconference on Thursdays'
			},
			{
				path: '/en/seminaires/public-governance',
				title: 'Political Economy + AI seminar',
				note: 'Online, on Mondays; organised by King’s College London and Université Paris Dauphine-PSL (https://peai-seminar.org)'
			},
			{
				path: '/en/seminaires/digital-regulation',
				title: 'Digital Regulation workshop',
				note: 'Online; regulation of digital activities'
			},
			{
				path: '/en/seminaires/trence',
				title: 'TrEnCE workshop',
				note: 'Online; transport, energy and climate economics'
			}
		]
	},
	{
		heading: 'Publications, data and training',
		links: [
			{
				path: '/en/blog',
				title: 'Blog',
				note: 'Research notes and analyses published by the institute'
			},
			{ path: '/en/donnees', title: 'Datasets', note: 'Datasets published by the institute' },
			{
				path: '/en/donnees/credit_series',
				title: 'Credit procyclicality database',
				note: 'Quarterly credit series for 163 countries, 1957-2018, CSV and Stata'
			},
			{ path: '/en/formation', title: 'Training', note: 'Courses, hackathons and summer schools' }
		]
	}
];

/** Canonical URL of an untranslated item: under the language of its text. */
const postUrl = (post: BlogPost) =>
	url(`/${detectLang(post.Title, post.Content)}/blog/${post.Slug}`);

export type SessionItem = {
	title: string;
	date: string;
	series: string;
	presenter?: string;
	url: string;
	abstract: string;
};

/** Sessions of every series (ACSS from markdown and CMS, the workshops from the CMS), placeholders left out. */
export async function sessions(): Promise<SessionItem[]> {
	const acss = (await allAcssSessions()).map((session) => ({
		title: session.frontmatter.title,
		date: String(session.frontmatter.date).slice(0, 10),
		series: 'ACSS Research Seminar',
		presenter: session.frontmatter.presenter,
		url: url(
			`/${detectLang(session.frontmatter.title, session.content)}/seminaires/acss/${session.slug}`
		),
		abstract: stripMarkdown(session.content.replace(/^---[\s\S]*?---/, ''))
	}));
	const others = (await seminars.getAll({ pagination: { pageSize: 1000 } }))
		.filter((seminar) => seminar.type in workshops)
		.map((seminar) => {
			const series = workshops[seminar.type as WorkshopType];
			return {
				title: seminar.title,
				date: seminar.date.slice(0, 10),
				series: series.name,
				presenter: seminar.presenter,
				url: url(
					`/${detectLang(seminar.title, seminar.abstractText || seminar.abstract)}${series.path}/${seminar.slug}`
				),
				abstract: seminar.abstractText || ''
			};
		});
	return [...acss, ...others]
		.filter((session) => !isPlaceholderTitle(session.title))
		.sort((a, b) => b.date.localeCompare(a.date));
}

const sessionLine = (session: SessionItem) =>
	`- [${session.title}](${session.url}): ${session.series}, ${session.date}${session.presenter ? `, ${session.presenter}` : ''}`;

/** The llms.txt index. */
export async function llmsIndex(): Promise<string> {
	const [allPosts, allSessions] = await Promise.all([
		posts.getAll({ pagination: { pageSize: 1000 } }),
		sessions()
	]);
	const today = todayInParis();
	const upcoming = allSessions.filter((session) => session.date >= today).reverse();

	const curated = sections
		.map(
			({ heading, links }) =>
				`## ${heading}\n\n${links.map((link) => `- [${link.title}](${url(link.path)}): ${link.note}`).join('\n')}\n`
		)
		.join('\n');

	return `# Institut ACSS-PSL

> Applied Computational Social Sciences Institute of Université PSL, hosted at Université Paris
> Dauphine-PSL in Paris: social science research combined with data science to inform public
> decision-making and governance.

${institute.en}

## Key facts

${keyFacts.map((fact) => `- ${fact}`).join('\n')}

${curated}
## Upcoming sessions

${upcoming.length ? upcoming.map(sessionLine).join('\n') : '- None announced yet; see the seminar pages.'}

## Blog posts

${allPosts.map((post) => `- [${post.Title}](${postUrl(post)}): published ${post.publishedAt.slice(0, 10)}`).join('\n')}

## Notes for machine readers

- Full text of the posts, recent sessions, research projects and team: ${url('/llms-full.txt')}
- Every page is complete server-rendered HTML; JavaScript is not needed to read it.
- Institute pages exist in French (/fr/...) and English (/en/...). Posts and seminar abstracts are
  not translated: each has one canonical URL, under the language it is written in (mostly English).
- Pages carry Schema.org JSON-LD: Organization, WebSite, BlogPosting, Event, Person, Dataset,
  ResearchProject, BreadcrumbList.
- Crawling is permitted for all user agents (${url('/robots.txt')}); index: ${url('/sitemap.xml')}.
- When citing, attribute to "Institut ACSS-PSL" and link the specific page.
`;
}

/** llms-full.txt: the index's facts, then the full text of the content. */
export async function llmsFull(): Promise<string> {
	const [allPosts, allSessions, team] = await Promise.all([
		posts.getAll({ pagination: { pageSize: 1000 } }),
		sessions(),
		authors.getTeam()
	]);
	const projects = researchProjects();
	// Sessions of the last two years and those announced, with their abstracts.
	const since = `${Number(todayInParis().slice(0, 4)) - 2}${todayInParis().slice(4)}`;
	const recent = allSessions.filter((session) => session.date >= since);
	const people = (list: { name: string; affiliation: string }[]) =>
		list
			.map((person) =>
				person.affiliation ? `${person.name} (${person.affiliation})` : person.name
			)
			.join(', ');

	const projectText = projects
		.map((project) =>
			[
				`### ${project.title}${project.name && project.name !== project.title ? ` (${project.name})` : ''}`,
				`Years: ${project.startYear}${project.endYear ? `-${project.endYear}` : ''} · Status: ${project.status.toLowerCase()}`,
				project.leads.length ? `Leads: ${people(project.leads)}` : '',
				project.collaborators.length ? `Collaborators: ${people(project.collaborators)}` : '',
				project.summary ? `\n${stripMarkdown(project.summary)}` : '',
				project.publications.length
					? `\nPublications:\n${project.publications.map((item) => `- [${item.label}](${item.url})`).join('\n')}`
					: '',
				`\nPage: ${url(`/en/projets#${project.id}`)}`
			]
				.filter(Boolean)
				.join('\n')
		)
		.join('\n\n');

	const teamText = team
		.map((member) =>
			[
				`### ${`${member.FirstName} ${member.LastName}`.replace(/\s+/g, ' ').trim()}`,
				member.fonction ? `Role: ${member.fonction}` : '',
				member.biography ? `\n${stripMarkdown(member.biography)}` : '',
				`\nPage: ${url(`/en/equipe/${member.Slug.trim()}`)}`
			]
				.filter(Boolean)
				.join('\n')
		)
		.join('\n\n');

	const postText = allPosts
		.map(
			(post) =>
				`### ${post.Title}\n\nPublished ${post.publishedAt.slice(0, 10)} · ${postUrl(post)}\n\n${post.Content.trim()}`
		)
		.join('\n\n---\n\n');

	const sessionText = recent
		.map(
			(session) =>
				`### ${session.title}\n\n${session.series}, ${session.date}${session.presenter ? ` · ${session.presenter}` : ''} · ${session.url}${session.abstract ? `\n\n${session.abstract}` : ''}`
		)
		.join('\n\n');

	return `# Institut ACSS-PSL: full text

> Full text of the institute’s public content, for language models. Index: ${url('/llms.txt')}.
> Generated ${todayInParis()}.

${institute.en}

## Key facts

${keyFacts.map((fact) => `- ${fact}`).join('\n')}

## Research projects

${projectText || 'None published yet.'}

## Team

${teamText}

## Seminar and workshop sessions (last two years and upcoming)

${sessionText}

## Blog posts

${postText}
`;
}
