<script lang="ts">
	import { LinkedinSolid } from 'flowbite-svelte-icons';
	import { formatDate, isEnglish } from '#lib/helpers/locale.js';
	import type { LinkedinPost } from '#lib/server/linkedin.js';

	let { posts }: { posts: LinkedinPost[] } = $props();
	let isEn = $derived(isEnglish());
</script>

<section class="linkedin-section" aria-labelledby="linkedin-title">
	<div class="linkedin-header">
		<h2 class="linkedin-title" id="linkedin-title">
			<LinkedinSolid class="linkedin-title-icon" aria-hidden="true" />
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
					<img class="linkedin-image" src={post.image.src} alt={post.image.alt} loading="lazy" decoding="async" />
				{/if}
				<time class="linkedin-date" datetime={post.date}>{formatDate(post.date)}</time>
				<p class="linkedin-text">{post.text}</p>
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
		margin: 0 0 1.5rem;
		padding: clamp(1.25rem, 3vw, 2rem);
		border: 1px solid rgba(74, 108, 170, 0.12);
		border-radius: var(--radius-lg, 1.25rem);
		background: var(--bg-secondary, #f8fafc);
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
		color: var(--acss-blue-dark, #1d4796);
		font-family: var(--font-heading, 'Quicksand', sans-serif);
		font-size: clamp(1.35rem, 2vw, 1.75rem);
		font-weight: 700;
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
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 18rem), 1fr));
		gap: 1rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.linkedin-post {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
		min-width: 0;
		padding: 1rem 1.125rem;
		border: 1px solid rgba(74, 108, 170, 0.12);
		border-radius: 0.625rem;
		background: var(--bg-primary, #fff);
	}

	.linkedin-image {
		width: 100%;
		aspect-ratio: 1.91 / 1;
		object-fit: cover;
		border-radius: 0.375rem;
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
