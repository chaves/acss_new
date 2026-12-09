// Validated cluster projects and their research outputs, taken at build time from the extranet.
// See scripts/snapshot-projects.mjs. Only public fields are present.
export type ClusterProject = {
	id: string;
	title: string;
	applicant: string;
	institution: string;
	lab: string;
	lead: { name: string; affiliation: string } | null;
	ongoing: boolean;
};
export type ClusterOutput = { id: string; project: string | null; author: string; type: string; date: string; url: string; html: string };
// Research projects published by members of ACSS from the extranet, independent of the cluster.
export type Person = { name: string; affiliation: string };
export type ResearchProject = {
	id: string;
	name: string;
	title: string;
	summary: string;
	lead: Person;
	coLeads: Person[];
	collaborators: Person[];
	links: { label: string; url: string }[];
	publications: { label: string; url: string }[];
	startYear: number;
	endYear: number | null;
	status: 'UPCOMING' | 'ONGOING' | 'COMPLETED';
};
type Collection = { projects: ClusterProject[]; outputs: ClusterOutput[]; research?: ResearchProject[] };

export const PROJECTS_PATH = '/cluster/projets';
export const RESEARCH_PATH = '/projets';

const snapshots = import.meta.glob('/.generated/cluster-projects.json', { eager: true, import: 'default' });

export function clusterProjects(): Collection {
	const snapshot = Object.values(snapshots)[0] as Collection | undefined;
	if (!snapshot) throw new Error('Cluster projects snapshot is missing. Run pnpm content:snapshot.');
	return snapshot;
}

export function researchProjects(): ResearchProject[] {
	return clusterProjects().research ?? [];
}
