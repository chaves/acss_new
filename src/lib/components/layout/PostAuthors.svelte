<script lang="ts">
	import { localizeUrl } from '#lib/utils.js';

	import * as m from '#lib/paraglide/messages.js';

	let { authors } = $props();
</script>

{#if authors?.length}
	{m.by()}
	{#each authors as author, index (`${author.FirstName} ${author.LastName}`)}
		<span class="author">
			{#if author.type === 'acss_engineer'}
				<a href={localizeUrl(`/equipe/${author.Slug}`)}>{author.FirstName} {author.LastName}</a>
			{:else if author.homepage}
				<a href={author.homepage} target="_blank" rel="noopener">
					{author.FirstName}
					{author.LastName}
				</a>
			{:else}
				{author.FirstName} {author.LastName}
			{/if}
			{#if index < authors.length - 1}
				,
			{/if}
		</span>
	{/each}
{/if}

<style>
	.author {
		margin-right: 0.75rem;
	}

	.author a {
		font-weight: 400;
	}
</style>
