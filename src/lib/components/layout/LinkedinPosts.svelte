<script lang="ts">
	import Icon from '#lib/components/Icon.svelte';
	import { formatDate, isEnglish } from '#lib/helpers/locale.js';
	import type { LinkedinPost } from '#lib/server/linkedin.js';

	let { posts }: { posts: LinkedinPost[] } = $props();
	let isEn = $derived(isEnglish());
</script>

<section class="linkedin-section band" aria-labelledby="linkedin-title">
	<div class="linkedin-header">
		<h2 class="linkedin-title" id="linkedin-title">
			<Icon name="linkedin" class="linkedin-title-icon" />
			<span>{isEn ? 'On LinkedIn' : 'Sur LinkedIn'}</span>
		</h2>
		<a
			class="linkedin-follow"
			href="https://www.linkedin.com/company/acss-psl"
			target="_blank"
			rel="noopener noreferrer"
		>
			{isEn ? 'Follow ACSS-PSL' : 'Suivre ACSS-PSL'}
		</a>
	</div>

	<ul class="linkedin-list">
		{#each posts as post (post.url)}
			<li class="linkedin-post">
				{#if post.image}
					<img
						class={['linkedin-image', post.document && 'linkedin-page']}
						src={post.image.src}
						alt={post.image.alt}
						loading="lazy"
						decoding="async"
					/>
				{/if}
				<time class="linkedin-date" datetime={post.date}>{formatDate(post.date)}</time>
				<p class="linkedin-text">{post.text}</p>
				{#if post.document}
					<a class="linkedin-document" href={post.document.src} target="_blank" rel="noopener">
						<Icon name="document" class="linkedin-document-icon" />
						<span>{post.document.title || 'Document'} <small>(PDF)</small></span>
					</a>
				{/if}
				<a class="linkedin-link" href={post.url} target="_blank" rel="noopener noreferrer">
					{isEn ? 'Read on LinkedIn' : 'Lire sur LinkedIn'}
					<span class="sr-only">{isEn ? '(opens LinkedIn)' : '(ouvre LinkedIn)'}</span>
				</a>
			</li>
		{/each}
	</ul>
</section>

<style>
	.linkedin-section {
		padding: clamp(2.5rem, 5vw, 4rem) 0;
	}

	.linkedin-header {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem 1.5rem;
		margin-bottom: 1.25rem;
	}

	.linkedin-title {
		display: flex;
		align-items: center;
		gap: 0.625rem;
		margin: 0;
		color: var(--color-heading, #14244a);
		font-family: var(--font-heading);
		font-size: clamp(1.5rem, 2.4vw, 2rem);
		font-weight: 600;
	}

	.linkedin-title :global(.linkedin-title-icon) {
		width: 1.5rem;
		height: 1.5rem;
	}

	.linkedin-follow {
		display: inline-flex;
		align-items: center;
		min-height: 2.75rem;
		color: var(--acss-blue-dark, #1d4796);
		font-size: 0.875rem;
		font-weight: 600;
		text-decoration: none;
	}

	.linkedin-follow:hover {
		color: var(--acss-red-dark, #9a3d65);
		text-decoration: underline;
		text-underline-offset: 0.2em;
	}

	.linkedin-list {
		display: grid;
		/* Three posts on the home page: three columns, like the blog cards below */
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: clamp(1rem, 2vw, 1.5rem);
		margin: 0;
		padding: 0;
		list-style: none;
	}

	@media (max-width: 767px) {
		.linkedin-list {
			grid-template-columns: 1fr;
		}
	}

	.linkedin-post {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
		min-width: 0;
		padding: 1rem 1.125rem;
		border: 1px solid rgba(74, 108, 170, 0.12);
		border-radius: var(--radius-lg);
		background: var(--bg-primary, #fff);
	}

	.linkedin-image {
		width: 100%;
		aspect-ratio: 1.91 / 1;
		object-fit: cover;
		border-radius: 0.375rem;
	}

	/* First page of a PDF: show its top, where the title is */
	.linkedin-page {
		object-position: top;
		border: 1px solid var(--border-color, #e2e8f0);
	}

	.linkedin-date {
		color: var(--color-muted, #64748b);
		font-size: 0.75rem;
		font-weight: 600;
	}

	.linkedin-text {
		display: -webkit-box;
		-webkit-line-clamp: 6;
		line-clamp: 6;
		-webkit-box-orient: vertical;
		overflow: hidden;
		margin: 0;
		color: var(--color-body, #475569);
		font-size: 0.875rem;
		line-height: 1.55;
		white-space: pre-line;
		overflow-wrap: anywhere;
	}

	.linkedin-document {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		align-self: flex-start;
		color: var(--acss-blue-dark, #1d4796);
		font-size: 0.875rem;
		font-weight: 600;
		text-decoration: underline;
		text-underline-offset: 0.15em;
	}

	.linkedin-document small {
		font-weight: 500;
		color: var(--color-muted, #5b6474);
	}

	.linkedin-document :global(.linkedin-document-icon) {
		flex: none;
		width: 1.125rem;
		height: 1.125rem;
	}

	.linkedin-link {
		margin-top: auto;
		padding-top: 0.25rem;
		color: var(--acss-blue-dark, #1d4796);
		font-size: 0.8125rem;
		font-weight: 600;
		text-decoration: none;
	}

	.linkedin-link:hover {
		color: var(--acss-red-dark, #9a3d65);
		text-decoration: underline;
		text-underline-offset: 0.2em;
	}
</style>
