<script lang="ts">
	import * as m from '#lib/paraglide/messages.js';
	import Link from '#lib/components/Link.svelte';
	import OptimizedImage from '#lib/components/OptimizedImage.svelte';
	import { formatDate } from '#lib/helpers/locale.js';
	import type { BlogPost } from '#lib/types/index.js';
	import type { ImageLoading } from '#lib/constants.js';

	interface Props {
		post: BlogPost;
		index: number;
		priority?: boolean;
		variant?: 'compact' | 'card' | 'featured';
		/** Heading level of the title: 3 under a section h2 (home), 2 directly under the page h1 (blog index) */
		headingLevel?: 2 | 3;
		/** Render the thumbnail; layouts that hide it should pass false so it isn't downloaded */
		showImage?: boolean;
	}

	let {
		post,
		index,
		priority = false,
		variant = 'compact',
		headingLevel = 3,
		showImage = true
	}: Props = $props();
	let formattedDate = $derived(formatDate(post.publishedAt));
	let imageLoading = $derived<ImageLoading>(priority ? 'eager' : 'lazy');
	// Upright images (covers, posters, logos) are shown whole instead of being cropped to the band
	let uprightImage = $derived(
		Boolean(post.Image?.width && post.Image?.height && post.Image.width / post.Image.height < 1.2)
	);
	let imageFetchPriority = $derived<'high' | 'low' | 'auto'>(index === 0 ? 'high' : 'auto');
	// Rendered widths measured per variant: compact 4rem; card ~360-385px; featured up to ~490px
	const imageSizes = {
		compact: '64px',
		card: '(max-width: 640px) calc(100vw - 2rem), 400px',
		featured: '(max-width: 640px) calc(100vw - 2rem), 500px'
	};
</script>

<article
	class:card-variant={variant === 'card'}
	class:featured-variant={variant === 'featured'}
	class="post-item"
>
	{#if post.Image && showImage}
		<div class="post-image-wrapper" class:contain={uprightImage}>
			<OptimizedImage
				image={post.Image}
				alt={post.Title}
				size="thumbnail"
				class="post-image"
				loading={imageLoading}
				fetchpriority={imageFetchPriority}
				sizes={imageSizes[variant]}
			/>
		</div>
	{/if}
	<div class="post-content">
		<svelte:element this={`h${headingLevel}`} class="post-title">
			<Link href="/blog/{post.Slug}">{post.Title}</Link>
		</svelte:element>
		<p class="post-meta">
			<span class="meta-label">{m.published_at()}</span>
			<time class="meta-date" datetime={post.publishedAt}>{formattedDate}</time>
		</p>
	</div>
</article>

<style>
	.post-item {
		display: flex;
		align-items: center;
		gap: 1rem;
		padding: 0.95rem 0;
		background: transparent;
		border-bottom: 1px solid rgba(74, 108, 170, 0.11);
		transition:
			transform var(--transition-fast, 150ms ease),
			border-color var(--transition-fast, 150ms ease);
	}

	.post-item:hover {
		border-color: rgba(74, 108, 170, 0.28);
	}

	.post-item.card-variant,
	.post-item.featured-variant {
		align-items: stretch;
		flex-direction: column;
		gap: 0;
		padding: 0;
		overflow: hidden;
		background: white;
		border: 1px solid rgba(74, 108, 170, 0.11);
		border-radius: var(--radius-md);
	}

	.post-item.card-variant:hover,
	.post-item.featured-variant:hover {
		border-color: rgba(74, 108, 170, 0.28);
	}

	.post-image-wrapper {
		flex-shrink: 0;
		width: 4rem;
		height: 4rem;
		border-radius: 0.5rem;
		overflow: hidden;
	}

	.card-variant .post-image-wrapper {
		width: 100%;
		height: auto;
		aspect-ratio: 2 / 1;
		border-radius: 0;
	}

	.featured-variant .post-image-wrapper {
		width: 100%;
		height: auto;
		aspect-ratio: 16 / 8.5;
		border-radius: 0;
	}

	:global(.post-item .post-image) {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.post-content {
		flex: 1;
		min-width: 0;
	}

	.card-variant .post-content,
	.featured-variant .post-content {
		display: flex;
		flex-direction: column;
		padding: 1.25rem;
	}

	.post-title {
		font-family: var(--font-heading);
		font-size: 1rem;
		font-weight: 600;
		line-height: 1.4;
		margin-bottom: 0.25rem;
	}

	.card-variant .post-title {
		font-size: 1.125rem;
		line-height: 1.45;
		margin-bottom: 0.75rem;
	}

	.featured-variant .post-title {
		max-width: 25ch;
		font-size: clamp(1.4rem, 2.4vw, 1.75rem);
		line-height: 1.2;
		letter-spacing: -0.02em;
		text-wrap: balance;
		margin-bottom: 1rem;
	}

	.card-variant .post-meta,
	.featured-variant .post-meta {
		margin-top: auto;
	}

	.post-title :global(a) {
		color: var(--color-heading, #1e293b);
	}

	.post-title :global(a:hover) {
		color: var(--acss-blue-dark, #1d4796);
		text-decoration: underline;
		text-underline-offset: 0.15em;
	}

	.post-meta {
		flex-wrap: wrap;
		font-size: 0.8125rem;
		display: flex;
		align-items: center;
		gap: 0.375rem;
	}

	.meta-label {
		color: var(--color-muted, #94a3b8);
	}

	.meta-date {
		color: var(--color-muted, #5b6474);
		font-weight: 500;
	}

	.post-image-wrapper.contain {
		padding: 0.75rem;
		background: var(--bg-secondary, #f3f5f9);
	}

	.post-image-wrapper.contain :global(.post-image) {
		object-fit: contain;
	}

	@media (min-width: 800px) {
		.post-item.featured-variant {
			display: grid;
			grid-template-columns: minmax(0, 0.8fr) minmax(19rem, 1.2fr);
			height: clamp(18rem, 27vw, 20rem);
		}

		.featured-variant .post-image-wrapper {
			height: 100%;
			min-height: 0;
			aspect-ratio: auto;
		}

		:global(.featured-variant .post-image) {
			object-fit: contain;
			padding: clamp(0.75rem, 1.5vw, 1rem);
		}

		.featured-variant .post-content {
			justify-content: center;
			min-height: 0;
			padding: clamp(1.35rem, 2.2vw, 1.75rem);
		}

		.featured-variant .post-meta {
			margin-top: 0;
		}
	}
</style>
