<script lang="ts">
	import Icon from '#lib/components/Icon.svelte';
	import { page } from '$app/state';
	import { isLocale } from '#lib/paraglide/runtime.js';
	import * as m from '#lib/paraglide/messages.js';
	import LanguageSwitch from './LanguageSwitch.svelte';
	import { EXTRANET_URL } from '#lib/constants.js';
	import MenuFR from '#lib/data/menu_fr.json';
	import MenuEN from '#lib/data/menu_en.json';

	interface MenuItem {
		title: string;
		path?: string;
		children?: MenuItem[];
	}

	const { lang } = $props();
	let menu = $derived((lang === 'en' ? MenuEN : MenuFR) as MenuItem[]);
	let mobileMenuOpen = $state(false);
	let openDropdown = $state<string | null>(null);
	let openNestedDropdown = $state<string | null>(null);

	// Get canonical path without language prefix for activeUrl matching
	let activeUrl = $derived.by(() => {
		const pathname = page.url.pathname;
		const [, firstSegment, ...rest] = pathname.split('/');
		if (isLocale(firstSegment)) {
			return '/' + rest.join('/');
		}
		return pathname;
	});

	function localizeUrl(path: string | undefined) {
		return `/${lang}${path ?? ''}`;
	}

	function toggleMobileMenu() {
		mobileMenuOpen = !mobileMenuOpen;
		if (!mobileMenuOpen) {
			openDropdown = null;
		}
	}

	function closeMobileMenu() {
		mobileMenuOpen = false;
		openDropdown = null;
		openNestedDropdown = null;
	}

	function toggleDropdown(itemTitle: string) {
		if (openDropdown === itemTitle) {
			openDropdown = null;
			openNestedDropdown = null;
		} else {
			openDropdown = itemTitle;
			openNestedDropdown = null;
		}
	}

	function toggleNestedDropdown(itemTitle: string) {
		openNestedDropdown = openNestedDropdown === itemTitle ? null : itemTitle;
	}

	const matches = (path: string) =>
		activeUrl === path || (path !== '/' && activeUrl.startsWith(path));
	// Sibling entries can share a prefix (/cluster and /cluster/bonnes-pratiques): only the most
	// specific matching sibling is active. A parent entry stays active on its own sub-pages.
	const siblingGroups = (items: MenuItem[]): string[][] => [
		items.flatMap((item) => (item.path ? [item.path] : [])),
		...items.flatMap((item) => siblingGroups(item.children ?? []))
	];
	let shadowed = $derived(
		new Set(
			siblingGroups(menu).flatMap((group) =>
				group.filter((path) =>
					group.some((other) => other !== path && other.startsWith(path + '/') && matches(other))
				)
			)
		)
	);

	function isActive(path: string | undefined): boolean {
		return !!path && matches(path) && !shadowed.has(path);
	}
</script>

<svelte:window
	onkeydown={(event) => {
		if (event.key === 'Escape' && mobileMenuOpen) {
			closeMobileMenu();
		}
	}}
/>

{#snippet accessLinks()}
	<a
		href={localizeUrl('/lettre-d-information')}
		class="utility-link"
		title={m.subscribe_letter()}
		onclick={closeMobileMenu}
	>
		<svg
			class="utility-icon"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			stroke-width="1.6"
			stroke-linecap="round"
			stroke-linejoin="round"
			aria-hidden="true"
		>
			<rect x="3" y="5" width="18" height="14" rx="2" />
			<path d="m3 7 9 6 9-6" />
		</svg>
		<span>{lang === 'en' ? 'Newsletter' : 'Lettre d’information'}</span>
	</a>
	<a
		href="https://www.linkedin.com/company/acss-psl"
		class="utility-link"
		target="_blank"
		rel="noopener noreferrer"
		onclick={closeMobileMenu}
	>
		<Icon name="linkedin" class="utility-icon" />
		<span>LinkedIn</span>
	</a>
	<a href={EXTRANET_URL} class="utility-link" onclick={closeMobileMenu}>
		<svg
			class="utility-icon"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			stroke-width="1.6"
			stroke-linecap="round"
			stroke-linejoin="round"
			aria-hidden="true"
		>
			<circle cx="12" cy="12" r="9" />
			<circle cx="12" cy="9" r="3" />
			<path d="M5.6 18.3a7 7 0 0 1 12.8 0" />
		</svg>
		<span>Extranet</span>
	</a>
{/snippet}

<!-- Top bar: secondary links on a dark band, scrolls away; the header below stays sticky -->
<div class="topbar">
	<div class="topbar-inner">
		<p class="topbar-tagline">
			Applied Computational Social Sciences <span aria-hidden="true">·</span>
			{lang === 'en' ? 'PSL University institute' : 'Institut de l’Université PSL'}
		</p>
		<div class="topbar-links">
			{@render accessLinks()}
			<div class="topbar-lang">
				<LanguageSwitch reduced dark />
			</div>
		</div>
	</div>
</div>

<header class="header">
	<nav
		class="nav-container"
		aria-label={lang === 'en' ? 'Main navigation' : 'Navigation principale'}
	>
		<!-- Logo -->
		<a href={localizeUrl('/')} class="logo-link">
			<img
				src="/images/logos/acss_logo.svg"
				class="logo"
				alt="ACSS-PSL Institute Logo"
				loading="eager"
				decoding="async"
				fetchpriority="high"
				width="386"
				height="75"
			/>
		</a>

		<!-- Desktop Navigation -->
		<div class="desktop-nav">
			<ul class="nav-list">
				{#each menu as item (item.title)}
					{#if item.children}
						<li class="nav-item dropdown-wrapper">
							<button class="nav-link dropdown-trigger" type="button" aria-haspopup="true">
								{item.title}
								<Icon name="chevron-down" class="chevron" />
							</button>
							<div class="dropdown-menu">
								{#each item.children as child (child.title)}
									{#if child.children}
										<div class="nested-dropdown-wrapper">
											<a
												href={localizeUrl(child.path)}
												class="dropdown-item nested-trigger"
												class:active={isActive(child.path)}
											>
												{child.title}
												<Icon name="chevron-down" class="nested-chevron" />
											</a>
											<div class="nested-dropdown-menu">
												{#each child.children as nestedChild (nestedChild.title)}
													<a
														href={localizeUrl(nestedChild.path)}
														class="nested-dropdown-item"
														class:active={isActive(nestedChild.path)}
													>
														{nestedChild.title}
													</a>
												{/each}
											</div>
										</div>
									{:else}
										<a
											href={localizeUrl(child.path)}
											class="dropdown-item"
											class:active={isActive(child.path)}
										>
											{child.title}
										</a>
									{/if}
								{/each}
							</div>
						</li>
					{:else}
						<li class="nav-item">
							<a
								href={localizeUrl(item.path)}
								class="nav-link"
								class:active={isActive(item.path)}
								aria-current={isActive(item.path) ? 'page' : undefined}
							>
								{item.title}
							</a>
						</li>
					{/if}
				{/each}
			</ul>
		</div>

		<!-- Mobile Menu Button -->
		<button
			class="mobile-menu-button"
			onclick={toggleMobileMenu}
			aria-label={lang === 'en' ? 'Open menu' : 'Ouvrir le menu'}
			aria-expanded={mobileMenuOpen}
			aria-controls="mobile-navigation"
		>
			<Icon name="bars" class="menu-icon" />
		</button>
	</nav>
</header>

<!-- Mobile Menu Overlay -->
{#if mobileMenuOpen}
	<div
		class="mobile-overlay"
		role="button"
		tabindex="0"
		aria-label={lang === 'en' ? 'Close menu' : 'Fermer le menu'}
		onclick={closeMobileMenu}
		onkeydown={(e) => (e.key === 'Enter' || e.key === ' ' ? closeMobileMenu() : null)}
	></div>
	<div
		class="mobile-menu"
		id="mobile-navigation"
		role="dialog"
		aria-modal="true"
		aria-label={lang === 'en' ? 'Navigation menu' : 'Menu de navigation'}
	>
		<!-- Mobile Menu Header -->
		<div class="mobile-menu-header">
			<img
				src="/images/logos/acss_logo.svg"
				class="mobile-logo"
				alt="ACSS-PSL"
				width="386"
				height="75"
			/>
			<button
				class="mobile-close-button"
				onclick={closeMobileMenu}
				aria-label={lang === 'en' ? 'Close menu' : 'Fermer le menu'}
			>
				<Icon name="close" class="menu-icon" />
			</button>
		</div>

		<!-- Mobile Menu Content -->
		<nav class="mobile-nav-content">
			<ul class="mobile-nav-list">
				{#each menu as item (item.title)}
					{#if item.children}
						<li class="mobile-nav-item">
							<button
								class="mobile-nav-link mobile-dropdown-trigger"
								onclick={() => toggleDropdown(item.title)}
								type="button"
							>
								{item.title}
								<Icon
									name="chevron-down"
									class={openDropdown === item.title ? 'mobile-chevron open' : 'mobile-chevron'}
								/>
							</button>
							{#if openDropdown === item.title}
								<ul class="mobile-dropdown">
									{#each item.children as child (child.title)}
										{#if child.children}
											<li>
												<button
													class="mobile-dropdown-item mobile-nested-trigger"
													onclick={() => toggleNestedDropdown(child.title)}
													type="button"
												>
													{child.title}
													<Icon
														name="chevron-down"
														class={openNestedDropdown === child.title
															? 'mobile-nested-chevron open'
															: 'mobile-nested-chevron'}
													/>
												</button>
												{#if openNestedDropdown === child.title}
													<ul class="mobile-nested-dropdown">
														{#each child.children as nestedChild (nestedChild.title)}
															<li>
																<a
																	href={localizeUrl(nestedChild.path)}
																	class="mobile-nested-dropdown-item"
																	class:active={isActive(nestedChild.path)}
																	onclick={closeMobileMenu}
																>
																	{nestedChild.title}
																</a>
															</li>
														{/each}
													</ul>
												{/if}
											</li>
										{:else}
											<li>
												<a
													href={localizeUrl(child.path)}
													class="mobile-dropdown-item"
													class:active={isActive(child.path)}
													onclick={closeMobileMenu}
												>
													{child.title}
												</a>
											</li>
										{/if}
									{/each}
								</ul>
							{/if}
						</li>
					{:else}
						<li class="mobile-nav-item">
							<a
								href={localizeUrl(item.path)}
								class="mobile-nav-link"
								class:active={isActive(item.path)}
								aria-current={isActive(item.path) ? 'page' : undefined}
								onclick={closeMobileMenu}
							>
								{item.title}
							</a>
						</li>
					{/if}
				{/each}
			</ul>

			<div class="mobile-utilities">
				{@render accessLinks()}
			</div>
			<div class="mobile-lang-switch">
				<LanguageSwitch reduced />
			</div>
		</nav>
	</div>
{/if}

<style>
	:global(.menu-icon) {
		width: 1.75rem;
		height: 1.75rem;
	}

	/* ==================== Header ==================== */
	.header {
		position: sticky;
		top: 0;
		z-index: 50;
		background: white;
		border-bottom: 1px solid rgba(20, 36, 74, 0.1);
		box-shadow:
			0 1px 0 rgba(20, 36, 74, 0.03),
			0 8px 24px -20px rgba(20, 36, 74, 0.35);
	}

	/* ==================== Top bar (desktop) ==================== */
	.topbar {
		display: none;
		background: var(--bg-ink, #14244a);
		color: rgba(255, 255, 255, 0.72);
	}

	.topbar-inner {
		max-width: var(--content-max, 1280px);
		margin: 0 auto;
		padding: 0 2rem;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 2rem;
		min-height: 2.5rem;
	}

	.topbar-tagline {
		margin: 0;
		font-size: 0.75rem;
		letter-spacing: 0.02em;
	}

	.topbar-tagline span {
		margin-inline: 0.375rem;
		color: var(--acss-red, #b6467c);
	}

	.topbar-links {
		display: flex;
		align-items: center;
		gap: 1.5rem;
	}

	.topbar .utility-link {
		color: rgba(255, 255, 255, 0.82);
	}

	.topbar .utility-link:hover {
		color: white;
	}

	.topbar .utility-link:focus-visible {
		outline-color: white;
	}

	.topbar-lang {
		padding-left: 1.25rem;
		border-left: 1px solid rgba(255, 255, 255, 0.2);
	}

	.nav-container {
		max-width: var(--content-max, 1280px);
		margin: 0 auto;
		padding: 1rem 1.5rem;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
	}

	/* ==================== Logo ==================== */
	.logo-link {
		display: flex;
		align-items: center;
		width: 16.75rem;
		max-width: calc(100% - 3.75rem);
		flex-shrink: 0;
		transition: opacity 0.2s;
	}

	.logo-link:hover {
		opacity: 0.8;
	}

	.logo {
		display: block;
		width: 100%;
		height: auto;
	}

	/* ==================== Desktop Navigation ==================== */
	.desktop-nav {
		display: none;
	}

	.nav-list {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		list-style: none;
		margin: 0;
		padding: 0;
	}

	.nav-item {
		position: relative;
	}

	.nav-link {
		display: flex;
		align-items: center;
		padding: 0.625rem 0.75rem;
		font-size: 0.875rem;
		font-weight: 500;
		color: var(--color-heading, #14244a);
		text-decoration: none;
		border-radius: 0;
		transition: all 0.2s ease-in-out;
		border: none;
		background: none;
		cursor: pointer;
		font-family: inherit;
		white-space: nowrap;
	}

	.nav-link:hover {
		color: var(--acss-blue-dark, #1d4796);
		box-shadow: inset 0 -2px rgba(29, 71, 150, 0.25);
	}

	.nav-link.active {
		color: var(--acss-blue-dark, #1d4796);
		font-weight: 600;
		border-radius: 0;
		box-shadow: inset 0 -2px var(--acss-red, #b6467c);
	}

	/* ==================== Dropdown (Desktop) ==================== */
	.dropdown-wrapper:hover .dropdown-menu,
	.dropdown-wrapper:focus-within .dropdown-menu {
		opacity: 1;
		visibility: visible;
		transform: translateY(0);
	}

	.dropdown-trigger {
		display: flex;
		align-items: center;
		gap: 0.25rem;
	}

	.dropdown-wrapper :global(.chevron) {
		width: 1rem;
		height: 1rem;
		transition: transform 0.2s;
	}

	.dropdown-wrapper:hover :global(.chevron) {
		transform: rotate(180deg);
	}

	.dropdown-menu {
		position: absolute;
		top: 100%;
		left: 0;
		margin-top: 0.5rem;
		background: white;
		border-radius: var(--radius-md);
		box-shadow: 0 12px 32px -12px rgba(20, 36, 74, 0.25);
		padding: 0.5rem;
		min-width: 16rem;
		opacity: 0;
		visibility: hidden;
		transform: translateY(-10px);
		transition: all 0.3s ease-in-out;
		border: 1px solid #e2e8f0;
	}

	.nav-item:last-child .dropdown-menu {
		left: auto;
		right: 0;
	}

	.dropdown-item {
		display: block;
		padding: 0.625rem 0.875rem;
		font-size: 0.875rem;
		color: #334155;
		text-decoration: none;
		border-radius: 0.5rem;
		transition: all 0.2s;
		white-space: nowrap;
	}

	.dropdown-item:hover {
		background: var(--bg-secondary, #f3f5f9);
		color: var(--acss-blue-dark, #1d4796);
	}

	.dropdown-item.active {
		background: var(--bg-secondary, #f3f5f9);
		color: var(--color-heading, #14244a);
		font-weight: 600;
		box-shadow: inset 2px 0 var(--acss-red, #b6467c);
	}

	/* ==================== Nested Dropdown (Desktop) ==================== */
	.nested-dropdown-wrapper {
		position: relative;
	}

	.nested-dropdown-wrapper:hover .nested-dropdown-menu,
	.nested-dropdown-wrapper:focus-within .nested-dropdown-menu {
		opacity: 1;
		visibility: visible;
		transform: translateX(0);
	}

	.nested-trigger {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
	}

	.nested-dropdown-wrapper :global(.nested-chevron) {
		width: 0.875rem;
		height: 0.875rem;
		transform: rotate(-90deg);
		transition: transform 0.2s;
	}

	.nested-dropdown-wrapper:hover :global(.nested-chevron) {
		transform: rotate(0deg);
	}

	.nested-dropdown-menu {
		position: absolute;
		left: auto;
		right: 100%;
		top: 0;
		margin-right: 0.5rem;
		background: white;
		border-radius: var(--radius-md);
		box-shadow: 0 12px 32px -12px rgba(20, 36, 74, 0.25);
		padding: 0.5rem;
		min-width: 14rem;
		opacity: 0;
		visibility: hidden;
		transform: translateX(10px);
		transition: all 0.3s ease-in-out;
		border: 1px solid #e2e8f0;
	}

	.nested-dropdown-item {
		display: block;
		padding: 0.625rem 0.875rem;
		font-size: 0.875rem;
		color: #334155;
		text-decoration: none;
		border-radius: 0.5rem;
		transition: all 0.2s;
		white-space: nowrap;
	}

	.nested-dropdown-item:hover {
		background: var(--bg-secondary, #f3f5f9);
		color: var(--acss-blue-dark, #1d4796);
	}

	.nested-dropdown-item.active {
		background: var(--bg-secondary, #f3f5f9);
		color: var(--color-heading, #14244a);
		font-weight: 600;
		box-shadow: inset 2px 0 var(--acss-red, #b6467c);
	}

	/* ==================== Utility Navigation ==================== */

	.utility-link {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		min-height: 2rem;
		color: var(--color-muted, #64748b);
		font-size: 0.75rem;
		font-weight: 500;
		text-decoration: none;
		white-space: nowrap;
		transition: color 0.2s;
	}

	.utility-link:hover {
		color: var(--acss-blue-dark, #1d4796);
		text-decoration: underline;
		text-underline-offset: 0.25em;
	}

	.utility-link:focus-visible {
		outline: 2px solid var(--acss-blue, #4a6caa);
		outline-offset: 4px;
		border-radius: 0.125rem;
	}

	.utility-icon,
	.utility-link :global(.utility-icon) {
		width: 1rem;
		height: 1rem;
		flex-shrink: 0;
	}

	/* ==================== Mobile Menu Button ==================== */
	.mobile-menu-button {
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 0.5rem;
		color: #1d4796;
		background: none;
		border: none;
		cursor: pointer;
		border-radius: 0.5rem;
		transition: background 0.2s;
	}

	.mobile-menu-button:hover {
		background: #f1f5f9;
	}

	.mobile-menu-button:active {
		transform: scale(0.95);
	}

	/* ==================== Mobile Overlay ==================== */
	.mobile-overlay {
		position: fixed;
		inset: 0;
		background: rgba(0, 0, 0, 0.5);
		z-index: 60;
		animation: fadeIn 0.3s ease-in-out;
	}

	@keyframes fadeIn {
		from {
			opacity: 0;
		}
		to {
			opacity: 1;
		}
	}

	/* ==================== Mobile Menu ==================== */
	.mobile-menu {
		position: fixed;
		top: 0;
		right: 0;
		bottom: 0;
		width: 85%;
		max-width: 400px;
		background: white;
		z-index: 70;
		overflow-y: auto;
		animation: slideIn 0.3s ease-in-out;
		box-shadow: -4px 0 24px rgba(0, 0, 0, 0.15);
	}

	@keyframes slideIn {
		from {
			transform: translateX(100%);
		}
		to {
			transform: translateX(0);
		}
	}

	.mobile-menu-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 1.5rem;
		border-bottom: 1px solid #e2e8f0;
		background: #f8fafc;
	}

	.mobile-logo {
		width: 12.875rem;
		max-width: calc(100% - 3.5rem);
		height: auto;
	}

	.mobile-close-button {
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 0.5rem;
		color: #b84c7c;
		background: white;
		border: none;
		cursor: pointer;
		border-radius: 0.5rem;
		transition: all 0.2s;
		box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
	}

	.mobile-close-button:hover {
		background: #fef2f2;
		transform: rotate(90deg);
	}

	.mobile-close-button:active {
		transform: rotate(90deg) scale(0.9);
	}

	/* ==================== Mobile Navigation Content ==================== */
	.mobile-nav-content {
		padding: 1rem;
	}

	.mobile-nav-list {
		list-style: none;
		margin: 0;
		padding: 0;
	}

	.mobile-nav-item {
		margin-bottom: 0.5rem;
	}

	.mobile-nav-link {
		display: flex;
		align-items: center;
		justify-content: space-between;
		width: 100%;
		padding: 1rem;
		font-size: 1rem;
		font-weight: 500;
		color: #334155;
		text-decoration: none;
		border-radius: var(--radius-lg);
		transition: all 0.2s;
		background: #f8fafc;
		border: 2px solid transparent;
	}

	.mobile-nav-link:hover {
		background: #f1f5f9;
		border-color: #e2e8f0;
		transform: translateX(4px);
	}

	.mobile-nav-link.active {
		background: #1d4796;
		color: white;
		font-weight: 600;
	}

	.mobile-dropdown-trigger {
		font-family: inherit;
		border: none;
		cursor: pointer;
		text-align: left;
	}

	:global(.mobile-chevron) {
		width: 1.25rem;
		height: 1.25rem;
		transition: transform 0.3s ease-in-out;
	}

	:global(.mobile-chevron.open) {
		transform: rotate(180deg);
	}

	/* ==================== Mobile Dropdown ==================== */
	.mobile-dropdown {
		list-style: none;
		margin: 0.5rem 0 0 0;
		padding: 0;
		animation: expandDown 0.3s ease-in-out;
	}

	@keyframes expandDown {
		from {
			opacity: 0;
			transform: translateY(-10px);
		}
		to {
			opacity: 1;
			transform: translateY(0);
		}
	}

	.mobile-dropdown-item {
		display: block;
		padding: 0.875rem 1rem 0.875rem 2rem;
		font-size: 0.9375rem;
		color: #64748b;
		text-decoration: none;
		border-radius: var(--radius-lg);
		transition: all 0.2s;
		background: white;
		margin-bottom: 0.25rem;
		border-left: 3px solid transparent;
	}

	.mobile-dropdown-item:hover {
		background: #f1f5f9;
		color: #1d4796;
		border-left-color: #1d4796;
		transform: translateX(4px);
	}

	.mobile-dropdown-item.active {
		background: #eff6ff;
		color: #1d4796;
		font-weight: 600;
		border-left-color: #1d4796;
	}

	/* ==================== Mobile Nested Dropdown ==================== */
	.mobile-nested-trigger {
		display: flex;
		align-items: center;
		justify-content: space-between;
		width: 100%;
		font-family: inherit;
		border: none;
		cursor: pointer;
		text-align: left;
	}

	:global(.mobile-nested-chevron) {
		width: 1rem;
		height: 1rem;
		transition: transform 0.3s ease-in-out;
		flex-shrink: 0;
	}

	:global(.mobile-nested-chevron.open) {
		transform: rotate(180deg);
	}

	.mobile-nested-dropdown {
		list-style: none;
		margin: 0.5rem 0 0 0;
		padding: 0;
		animation: expandDown 0.3s ease-in-out;
	}

	.mobile-nested-dropdown-item {
		display: block;
		padding: 0.875rem 1rem 0.875rem 2.5rem;
		font-size: 0.875rem;
		color: #64748b;
		text-decoration: none;
		border-radius: var(--radius-lg);
		transition: all 0.2s;
		background: #f8fafc;
		margin-bottom: 0.25rem;
		border-left: 3px solid transparent;
	}

	.mobile-nested-dropdown-item:hover {
		background: #e0e7ff;
		color: #1d4796;
		border-left-color: #1d4796;
		transform: translateX(4px);
	}

	.mobile-nested-dropdown-item.active {
		background: #dbeafe;
		color: #1d4796;
		font-weight: 600;
		border-left-color: #1d4796;
	}

	/* ==================== Utility Navigation (Mobile) ==================== */
	.mobile-utilities {
		display: flex;
		flex-wrap: wrap;
		gap: 0.25rem 1.25rem;
		margin-top: 1rem;
		padding: 1rem 1rem 0;
		border-top: 1px solid #e2e8f0;
	}

	.mobile-utilities .utility-link {
		min-height: 2.75rem;
		font-size: 0.8125rem;
	}

	.mobile-lang-switch {
		display: flex;
		margin: 0.75rem 1rem 0;
		padding-top: 0.75rem;
		border-top: 1px solid #e2e8f0;
	}

	/* ==================== Responsive ==================== */
	@media (min-width: 768px) {
		.logo-link {
			width: 19.3rem;
		}
	}

	@media (min-width: 1024px) {
		.nav-container {
			padding: 1.25rem 2rem;
		}

		.nav-link {
			font-size: 0.9375rem;
			padding: 0.5rem 0.75rem;
		}

		.dropdown-menu {
			min-width: 16rem;
		}

		.dropdown-item {
			font-size: 0.9375rem;
		}
	}

	@media (min-width: 1280px) {
		.nav-container {
			gap: 2rem;
			padding-block: 0.875rem;
		}

		.topbar {
			display: block;
		}

		.desktop-nav {
			display: flex;
			flex: 1;
			justify-content: flex-end;
			min-width: 0;
		}

		.nav-list {
			gap: 0.25rem;
		}

		.mobile-menu-button {
			display: none;
		}
	}
</style>
