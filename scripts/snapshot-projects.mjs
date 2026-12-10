// Build-time only. Fetch the validated cluster projects and their research outputs from the extranet.
// The extranet exposes public fields only (titles, names, institutions) and sanitised output text.
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { withRetry, fetchText } from './retry.mjs';

const source =
	process.env.ACSS_PROJECTS_FILE ||
	process.env.ACSS_PROJECTS_URL ||
	'https://extranet.acss-psl.eu/api/cluster/projets';
const id = /^[po][0-9a-f]{10}$/;
const text = (value, max = 500) => (typeof value === 'string' ? value.trim().slice(0, max) : '');
const webUrl = (value) => {
	try {
		const url = new URL(value);
		return ['https:', 'http:'].includes(url.protocol) ? url.href : '';
	} catch {
		return '';
	}
};

function validate(value) {
	if (!value || !Array.isArray(value.projects) || !Array.isArray(value.outputs))
		throw new Error('shape');
	const projects = value.projects
		.filter((project) => id.test(project?.id) && text(project.title))
		.map((project) => ({
			id: project.id,
			title: text(project.title),
			applicant: text(project.applicant, 200),
			institution: text(project.institution, 250),
			lab: text(project.lab, 250),
			lead:
				project.lead && text(project.lead.name, 200)
					? { name: text(project.lead.name, 200), affiliation: text(project.lead.affiliation, 300) }
					: null,
			ongoing: project.ongoing === true
		}));
	const known = new Set(projects.map((project) => project.id));
	const outputs = value.outputs
		// An output belongs to a listed project, or has no project. The person who declared it is never shown.
		.filter(
			(output) =>
				id.test(output?.id) &&
				(known.has(output.project) || output.project == null) &&
				/^\d{4}-\d{2}-\d{2}$/.test(output.date) &&
				typeof output.html === 'string'
		)
		.map((output) => ({
			id: output.id,
			project: output.project ?? null,
			type: text(output.type, 40) || 'other',
			date: output.date,
			url: webUrl(output.url),
			html: output.html
		}));
	// Research projects published by members of ACSS (absent from older extranet versions).
	const person = (item) => ({
		name: text(item?.name, 200),
		affiliation: text(item?.affiliation, 300)
	});
	const people = (list) =>
		Array.isArray(list) ? list.map(person).filter((item) => item.name) : [];
	const links = (list) =>
		Array.isArray(list)
			? list
					.map((item) => ({ label: text(item?.label, 300), url: webUrl(item?.url) }))
					.filter((item) => item.label || item.url)
			: [];
	const year = (value) =>
		Number.isInteger(value) && value >= 1990 && value <= 2100 ? value : null;
	const research = (Array.isArray(value.research) ? value.research : [])
		.filter(
			(item) =>
				/^r[0-9a-f]{10}$/.test(item?.id) &&
				text(item.name, 120) &&
				year(item.startYear) &&
				['UPCOMING', 'ONGOING', 'COMPLETED'].includes(item.status)
		)
		.map((item) => ({
			id: item.id,
			name: text(item.name, 120),
			title: text(item.title, 500),
			summary: text(item.summary, 4000),
			// Older extranet versions sent one lead and co-leads.
			leads: Array.isArray(item.leads)
				? people(item.leads)
				: people([item.lead, ...(Array.isArray(item.coLeads) ? item.coLeads : [])]),
			collaborators: people(item.collaborators),
			links: links(item.links),
			publications: links(item.publications),
			startYear: year(item.startYear),
			endYear: year(item.endYear),
			status: item.status
		}));
	return { projects, outputs, research };
}

try {
	const raw = process.env.ACSS_PROJECTS_FILE
		? await readFile(source, 'utf8')
		: await withRetry('Cluster projects snapshot', () => fetchText(source));
	const collection = validate(JSON.parse(raw));
	const directory = resolve('.generated');
	await mkdir(directory, { recursive: true });
	const path = resolve(directory, 'cluster-projects.json'),
		temporary = path + '.tmp';
	await writeFile(temporary, JSON.stringify(collection) + '\n');
	await rename(temporary, path);
	console.log(
		'Cluster projects snapshot:',
		JSON.stringify({
			projects: collection.projects.length,
			outputs: collection.outputs.length,
			research: collection.research.length
		})
	);
} catch (err) {
	console.error('Cluster projects snapshot failed:', err?.message || err?.name || 'UnknownError');
	process.exitCode = 1;
}
