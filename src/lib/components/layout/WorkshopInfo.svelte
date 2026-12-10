<script lang="ts">
	import { workshops, type WorkshopType } from '#lib/data/workshops.js';

	interface Props {
		type: WorkshopType;
		showRegistration?: boolean;
		variant?: 'card' | 'section';
	}

	let { type, showRegistration = true, variant = 'card' }: Props = $props();

	const workshop = $derived(workshops[type]);
</script>

<div class="workshop-info" class:card={variant === 'card'} class:section={variant === 'section'}>
	<div class="workshop-copy">
		{#if variant === 'section'}
			<h3>About this workshop</h3>
		{/if}

		{#each workshop.description as paragraph}
			<p>{paragraph}</p>
		{/each}

		{#if 'externalLink' in workshop}
			<p class="external-link">
				More information can be found on the website of the <a
					href={workshop.externalLink.url}
					target="_blank"
					rel="noopener noreferrer">{workshop.externalLink.text}</a
				>.
			</p>
		{/if}

		{#if 'schedule' in workshop}
			<p class="schedule">
				<strong>Periodicity:</strong>
				{workshop.schedule}.
			</p>
		{/if}

		{#if showRegistration}
			{#if workshop.registration.type === 'form'}
				<p class="registration">
					<strong>
						To attend, <a href={workshop.registration.url} target="_blank" rel="noopener noreferrer"
							>{workshop.registration.text}</a
						>.
					</strong>
				</p>
			{:else if workshop.registration.type === 'customWithLinks'}
				<div class="custom-registration">
					<p>
						If you would like to present, attend, or have any question about seminar, please contact
						{#each workshop.registration.contacts as contact, i}
							{#if i > 0}
								{i === workshop.registration.contacts.length - 1 ? ' or ' : ', '}
							{/if}
							{contact.name} (<a href="mailto:{contact.email}">{contact.email}</a>)
						{/each}
					</p>
					{#if 'registrationPageUrl' in workshop.registration}
						<p class="registration-page">
							Register on <a href={workshop.registration.registrationPageUrl}>this page</a> to receive
							our emails about upcoming presentations.
						</p>
					{/if}
				</div>
			{/if}
		{/if}
	</div>
</div>

<style lang="postcss">
	/* The card variant is a compact info box: its copy fills the card.
	   Only the wider section variant gets the centred reading measure. */
	.workshop-info.section .workshop-copy {
		max-width: var(--reading-max, 72ch);
		margin-inline: auto;
	}

	.workshop-info.card {
		margin-bottom: 2rem;
		padding: 1rem clamp(1rem, 2vw, 1.5rem);
		border: 0;
		border-left: 2px solid var(--acss-blue, #4a6caa);
		border-radius: 0;
		background: var(--bg-secondary, #f8fafc);
		box-shadow: none;
		font-size: 0.9rem;
		line-height: 1.7;
	}

	.workshop-info.section {
		margin-top: 2rem;
		padding: clamp(1.25rem, 3vw, 2rem);
		border-top: 1px solid rgba(74, 108, 170, 0.16);
		background: var(--bg-secondary, #f8fafc);
		line-height: 1.7;
	}

	.workshop-info.section h3 {
		@apply mb-3 text-lg font-semibold text-gray-800;
	}

	p {
		@apply my-2 text-gray-600;
	}

	.schedule {
		@apply mt-4 rounded-lg bg-white/50 p-3;
	}

	.workshop-info.card .schedule {
		@apply mt-2 rounded-none bg-transparent p-0;
	}

	.registration {
		@apply mt-2;
	}

	.registration a {
		@apply text-blue-600;
	}

	.external-link {
		@apply mt-2;
	}

	.external-link a {
		@apply text-blue-600;
	}

	.custom-registration {
		@apply mt-4;
	}

	.custom-registration p {
		@apply my-2;
	}

	.custom-registration a {
		@apply text-blue-600;
	}

	.registration-page {
		@apply mt-3 italic text-gray-500;
	}

	.registration-page a {
		@apply text-blue-600;
	}
</style>
