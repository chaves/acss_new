import type { RequestHandler } from './$types';
import { llmsFull } from '#lib/server/llms.js';

// Full text of the public content for language models, linked from /llms.txt; built with the site.
export const prerender = true;

export const GET: RequestHandler = async () =>
	new Response(await llmsFull(), {
		headers: { 'Content-Type': 'text/plain; charset=utf-8' }
	});
