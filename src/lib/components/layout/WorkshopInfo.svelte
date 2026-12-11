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

		{#each workshop.description as paragraph, index (index)}
			<p>{paragraph}</p>
		{/each}

		{#if 'externalLink' in workshop}
			<p class="external-link">
				More information can be found on the website of the <a
					href={workshop.externalLink.url}
					target="_blank"
					rel="noopener noreferrer"
				>
					{workshop.externalLink.text}
				</a>.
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
						To attend, <a
							href={workshop.registration.url}
							target="_blank"
							rel="noopener noreferrer"
						>
							{workshop.registration.text}
						</a>.
					</strong>
				</p>
			{:else if workshop.registration.type === 'customWithLinks'}
				<div class="custom-registration">
					<p>
						If you would like to present, attend, or have any question about seminar, please contact
						{#each workshop.registration.contacts as contact, i (contact.email)}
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
		margin-bottom: 0.75rem;
		font-size: 1.125rem;
		font-weight: 600;
		color: rgb(31 41 55);
	}

	p {
		margin-top: 0.5rem;
		margin-bottom: 0.5rem;
		color: rgb(75 85 99);
	}

	.schedule {
		margin-top: 1rem;
		border-radius: 0.5rem;
		background-color: rgb(255 255 255 / 0.5);
		padding: 0.75rem;
	}

	.workshop-info.card .schedule {
		margin-top: 0.5rem;
		border-radius: 0px;
		background-color: transparent;
		padding: 0px;
	}

	.registration {
		margin-top: 0.5rem;
	}

	.registration a {
		color: rgb(29 71 150);
	}

	.external-link {
		margin-top: 0.5rem;
	}

	.external-link a {
		color: rgb(29 71 150);
	}

	.custom-registration {
		margin-top: 1rem;
	}

	.custom-registration p {
		margin-top: 0.5rem;
		margin-bottom: 0.5rem;
	}

	.custom-registration a {
		color: rgb(29 71 150);
	}

	.registration-page {
		margin-top: 0.75rem;
		font-style: italic;
		color: rgb(107 114 128);
	}

	.registration-page a {
		color: rgb(29 71 150);
	}
</style>
