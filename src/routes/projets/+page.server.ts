import type { PageServerLoad } from './$types';
import { researchProjects } from '#lib/server/projects.js';

export const load: PageServerLoad = () => ({ research: researchProjects() });
