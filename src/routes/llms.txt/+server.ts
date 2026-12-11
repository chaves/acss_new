import type { RequestHandler } from './$types';
import { llmsIndex } from '#lib/server/llms.js';

// Index for language models (https://llmstxt.org), built with the site: a publication triggers a rebuild.
export const prerender = true;

export const GET: RequestHandler = async () =>
	new Response(await llmsIndex(), {
		headers: { 'Content-Type': 'text/plain; charset=utf-8' }
	});
