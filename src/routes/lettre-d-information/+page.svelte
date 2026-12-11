<script lang="ts">
	import SEO from '#lib/seo/SEO.svelte';
	import { enhance } from '$app/forms';
	import { untrack } from 'svelte';
	import type { PageProps } from './$types';
	import type { ActionResult } from '$app/forms';
	let { form }: PageProps = $props();
	import Breadcrumb from '#lib/components/layout/Breadcrumb.svelte';
	import * as m from '#lib/paraglide/messages.js';

	type FormState = 'idle' | 'submitting' | 'success' | 'error';

	let firstName = $state(untrack(() => form?.values?.firstName || ''));
	let lastName = $state(untrack(() => form?.values?.lastName || ''));
	let institution = $state(untrack(() => form?.values?.institution || ''));
	let email = $state(untrack(() => form?.values?.email || ''));

	let formState: FormState = $state(
		untrack(() => (form?.success ? 'success' : form?.code ? 'error' : 'idle'))
	);
	let errors = $state<Record<string, string>>(
		untrack(() => (form as { errors?: Record<string, string> } | null)?.errors || {})
	);
	let errorMessage = $state(
		untrack(() => (form?.code === 'duplicate' ? m.email_already_registered() : ''))
	);

	/**
	 * Validate email format
	 */
	function isValidEmail(email: string): boolean {
		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		return emailRegex.test(email);
	}

	/**
	 * Validate form fields
	 */
	function validateForm(): boolean {
		errors = {};

		if (!firstName.trim()) {
			errors.firstName = m.first_name_required();
		}

		if (!lastName.trim()) {
			errors.lastName = m.last_name_required();
		}

		if (!institution.trim()) {
			errors.institution = m.institution_required();
		}

		if (!email.trim()) {
			errors.email = m.email_required();
		} else if (!isValidEmail(email)) {
			errors.email = m.email_invalid();
		}

		return Object.keys(errors).length === 0;
	}

	function beginSubmit({ cancel }: { cancel: () => void }) {
		if (!validateForm()) {
			cancel();
			return;
		}
		formState = 'submitting';
		errorMessage = '';
		return async ({
			result,
			update
		}: {
			result: ActionResult;
			update: (options: { reset: boolean }) => Promise<void>;
		}) => {
			await update({ reset: false });
			const data =
				result.type === 'success' || result.type === 'failure'
					? (result.data as
							{ success?: boolean; code?: string; errors?: Record<string, string> } | undefined)
					: undefined;
			if (result.type === 'success' && data?.success) {
				formState = 'success';
				firstName = '';
				lastName = '';
				institution = '';
				email = '';
			} else {
				formState = 'error';
				errors = data?.errors || {};
				errorMessage =
					data?.code === 'duplicate' ? m.email_already_registered() : m.subscription_error();
			}
		};
	}

	// Get localized page title
	const pageTitle = $derived(m.newsletter_title());
</script>

<SEO title="{pageTitle} | Institut ACSS-PSL" description={m.seo_newsletter_description()} />

<Breadcrumb title={pageTitle} title_path={pageTitle} fonction={m.newsletter_description()} />

<div class="newsletter-shell">
	<div class="newsletter-card">
		{#if formState === 'success'}
			<div class="notice success">
				<div class="notice-row">
					<svg class="notice-icon" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
						<path
							fill-rule="evenodd"
							d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
							clip-rule="evenodd"
						/>
					</svg>
					<p class="notice-text">{m.subscription_success()}</p>
				</div>
			</div>
		{:else}
			<form method="POST" use:enhance={beginSubmit} class="newsletter-form">
				<div class="sr-only" aria-hidden="true">
					<label for="website">Website</label><input
						id="website"
						name="website"
						tabindex="-1"
						autocomplete="off"
					/>
				</div>
				{#if formState === 'error'}
					<div class="notice error">
						<div class="notice-row">
							<svg class="notice-icon" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
								<path
									fill-rule="evenodd"
									d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
									clip-rule="evenodd"
								/>
							</svg>
							<p class="notice-text">{errorMessage || m.subscription_error()}</p>
						</div>
					</div>
				{/if}

				<!-- First Name -->
				<div>
					<label for="firstName" class="field-label">
						{m.first_name()}
						<span class="required">*</span>
					</label>
					<input
						type="text"
						id="firstName"
						name="firstName"
						maxlength="150"
						bind:value={firstName}
						class="form-input"
						class:invalid={errors.firstName}
						disabled={formState === 'submitting'}
						required
					/>
					{#if errors.firstName}
						<p class="field-error">{errors.firstName}</p>
					{/if}
				</div>

				<!-- Last Name -->
				<div>
					<label for="lastName" class="field-label">
						{m.last_name()}
						<span class="required">*</span>
					</label>
					<input
						type="text"
						id="lastName"
						name="lastName"
						maxlength="150"
						bind:value={lastName}
						class="form-input"
						class:invalid={errors.lastName}
						disabled={formState === 'submitting'}
						required
					/>
					{#if errors.lastName}
						<p class="field-error">{errors.lastName}</p>
					{/if}
				</div>

				<!-- Institution -->
				<div>
					<label for="institution" class="field-label">
						{m.institution()}
						<span class="required">*</span>
					</label>
					<input
						type="text"
						id="institution"
						name="institution"
						maxlength="300"
						bind:value={institution}
						class="form-input"
						class:invalid={errors.institution}
						disabled={formState === 'submitting'}
						required
					/>
					{#if errors.institution}
						<p class="field-error">{errors.institution}</p>
					{/if}
				</div>

				<!-- Email -->
				<div>
					<label for="email" class="field-label">
						{m.email()}
						<span class="required">*</span>
					</label>
					<input
						type="email"
						id="email"
						name="email"
						maxlength="254"
						bind:value={email}
						class="form-input"
						class:invalid={errors.email}
						disabled={formState === 'submitting'}
						required
					/>
					{#if errors.email}
						<p class="field-error">{errors.email}</p>
					{/if}
				</div>

				<!-- Submit Button -->
				<div>
					<button type="submit" disabled={formState === 'submitting'} class="submit-button">
						{#if formState === 'submitting'}
							<span class="submitting">
								<svg
									class="spinner"
									xmlns="http://www.w3.org/2000/svg"
									fill="none"
									viewBox="0 0 24 24"
								>
									<circle
										opacity="0.25"
										cx="12"
										cy="12"
										r="10"
										stroke="currentColor"
										stroke-width="4"
									></circle>
									<path
										opacity="0.75"
										fill="currentColor"
										d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
									></path>
								</svg>
								{m.subscribing()}
							</span>
						{:else}
							{m.submit()}
						{/if}
					</button>
				</div>
			</form>
		{/if}
	</div>
</div>

<style>
	.newsletter-shell {
		max-width: 42rem;
		margin-inline: auto;
	}

	.newsletter-card {
		padding: clamp(1.5rem, 5vw, 3rem);
		border: 1px solid rgba(74, 108, 170, 0.12);
		border-radius: var(--radius-lg);
		background: white;
	}

	.form-input {
		appearance: none;
		width: 100%;
		font-size: 1rem;
		line-height: 1.5rem;
		padding: 0.75rem 1rem;
		border: 1px solid rgba(71, 85, 105, 0.3);
		border-radius: var(--radius-sm);
		background: white;
		transition: border-color var(--transition-fast);
	}

	.form-input:focus {
		outline: 2px solid transparent;
		outline-offset: 2px;
		box-shadow: 0 0 0 1px #1d4796;
		border-color: var(--acss-blue);
	}

	.form-input.invalid {
		border-color: rgb(239 68 68);
	}

	.newsletter-form > :not([hidden]) ~ :not([hidden]) {
		margin-top: 1.5rem;
	}

	.notice {
		padding: 1rem;
		border: 1px solid;
		border-radius: 0.5rem;
	}

	.notice.success {
		margin-bottom: 1.5rem;
		border-color: rgb(187 247 208);
		background-color: rgb(240 253 244);
		color: rgb(34 197 94);
	}

	.notice.error {
		border-color: rgb(254 202 202);
		background-color: rgb(254 242 242);
		color: rgb(239 68 68);
	}

	.notice-row {
		display: flex;
		align-items: flex-start;
	}

	.notice-icon {
		flex-shrink: 0;
		width: 1.25rem;
		height: 1.25rem;
		margin-top: 0.125rem;
		margin-right: 0.75rem;
	}

	.success .notice-text {
		color: rgb(22 101 52);
		font-weight: 500;
	}

	.error .notice-text {
		color: rgb(153 27 27);
	}

	.field-label {
		display: block;
		margin-bottom: 0.5rem;
		color: rgb(55 65 81);
		font-size: 0.875rem;
		font-weight: 500;
	}

	.required {
		color: rgb(239 68 68);
	}

	.field-error {
		margin-top: 0.25rem;
		color: rgb(220 38 38);
		font-size: 0.875rem;
	}

	.submitting {
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.spinner {
		width: 1.25rem;
		height: 1.25rem;
		margin-left: -0.25rem;
		margin-right: 0.75rem;
		color: white;
		animation: spin 1s linear infinite;
	}

	@keyframes spin {
		to {
			transform: rotate(360deg);
		}
	}

	.submit-button {
		width: 100%;
		padding: 0.85rem 1.5rem;
		border-radius: var(--radius-sm);
		background: var(--acss-blue-dark);
		color: white;
		font-weight: 700;
		transition: background var(--transition-fast);
	}

	.submit-button:hover {
		background: var(--acss-blue);
	}

	.submit-button:disabled {
		cursor: not-allowed;
		opacity: 0.55;
	}
</style>
