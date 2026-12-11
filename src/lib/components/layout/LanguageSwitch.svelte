<script lang="ts">
	import { locales, getLocale, isLocale } from '#lib/paraglide/runtime.js';
	import { page } from '$app/state';

	interface Props {
		reduced?: boolean;
		/** Light text, for the dark top bar */
		dark?: boolean;
	}

	let { reduced = false, dark = false }: Props = $props();

	// Make current language reactive
	let currentLang = $derived(getLocale());

	/**
	 * The same page in another language: the language prefix of the URL replaced. Real links, so
	 * crawlers can follow them; data-sveltekit-reload keeps the full page load the switch relied on.
	 */
	function pathIn(language: string) {
		const [, first, ...rest] = page.url.pathname.split('/');
		const path = isLocale(first) ? rest.join('/') : [first, ...rest].join('/');
		return `/${language}${path ? `/${path}` : ''}`;
	}

	const labels = {
		en: 'English',
		fr: 'Français'
	};

	const shortLabels = {
		en: 'EN',
		fr: 'FR'
	};
</script>

<div class="languageSwitcher" class:reduced class:dark>
	<!-- Language buttons -->
	<div class="language-buttons">
		{#each locales as langTag (langTag)}
			<a
				href={pathIn(langTag)}
				hreflang={langTag}
				lang={langTag}
				data-sveltekit-reload
				class="lang-button"
				class:active={currentLang === langTag}
				class:inactive={currentLang !== langTag}
				aria-label={labels[langTag]}
				aria-current={currentLang === langTag ? 'true' : undefined}
			>
				{shortLabels[langTag]}
			</a>
		{/each}
	</div>
</div>

<style>
	.languageSwitcher {
		display: flex;
		align-items: center;
	}

	.language-buttons {
		display: flex;
		gap: 0.25rem;
		background: #f1f5f9;
		border-radius: 0.5rem;
		padding: 0.25rem;
	}

	.lang-button {
		font-size: 0.875rem;
		font-weight: 600;
		cursor: pointer;
		border: none;
		padding: 0.5rem 0.875rem;
		border-radius: 0.375rem;
		transition: all 0.2s ease-in-out;
		font-family: inherit;
		min-width: 2.5rem;
		text-align: center;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		text-decoration: none;
	}

	.lang-button.active {
		background: #1d4796;
		color: white;
		box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
	}

	.lang-button.inactive {
		background: transparent;
		color: #64748b;
	}

	.lang-button.inactive:hover {
		background: white;
		color: #1d4796;
	}

	.lang-button.inactive:active {
		transform: scale(0.95);
	}

	/* Mobile optimization */
	@media (max-width: 768px) {
		.languageSwitcher {
			gap: 0.375rem;
		}

		.lang-button {
			padding: 0.625rem 1rem;
			font-size: 1rem;
			min-width: 3rem;
		}

		.language-buttons {
			padding: 0.375rem;
		}
	}
	/* A text treatment for the header's utility row. */
	.reduced .language-buttons {
		gap: 0.125rem;
		padding: 0;
		background: transparent;
	}

	.reduced .lang-button {
		min-width: 2rem;
		min-height: 2rem;
		padding: 0.25rem 0.375rem;
		border-bottom: 2px solid transparent;
		border-radius: 0;
		background: transparent;
		box-shadow: none;
		font-size: 0.75rem;
	}

	.reduced .lang-button.active {
		color: var(--acss-blue-dark, #1d4796);
		border-bottom-color: currentColor;
	}

	.reduced .lang-button.inactive:hover {
		color: var(--acss-blue-dark, #1d4796);
		background: #f8fafc;
	}

	.dark .lang-button.inactive {
		color: rgba(255, 255, 255, 0.62);
	}

	.dark .lang-button.active,
	.dark .lang-button.inactive:hover {
		color: white;
		background: transparent;
	}

	.dark .lang-button.active {
		border-bottom-color: var(--acss-red, #b6467c);
	}

	@media (max-width: 1279px) {
		.reduced .lang-button {
			min-width: 2.75rem;
			min-height: 2.75rem;
		}
	}
</style>
