<script lang="ts">
	import * as m from '#lib/paraglide/messages.js';
	import { localizeUrl } from '#lib/utils.js';
	import { EXTRANET_URL } from '#lib/constants.js';
	import { LinkedinSolid } from 'flowbite-svelte-icons';
	import { getLocale } from '#lib/paraglide/runtime.js';

	// Région Île-de-France visibility (charte de visibilité des bénéficiaires): logo on white,
	// at least 85 px wide, linked to iledefrance.fr, with the funding mention, on every page.
	const region = {
		fr: {
			text: 'Cluster de calcul financé par la Région Île-de-France',
			detail: 'Programme SESAME 2023',
			link: 'Découvrir le cluster',
			label: 'Région Île-de-France (nouvel onglet)'
		},
		en: {
			text: 'Computing cluster funded by the Île-de-France Region',
			detail: 'SESAME 2023 programme',
			link: 'Discover the cluster',
			label: 'Île-de-France Region (new tab)'
		}
	}[getLocale()];

	// Dark footer columns, in the order of the main menu.
	const columns = {
		fr: {
			tagline: 'Institut de l’Université PSL',
			follow: 'Suivre sur LinkedIn',
			activities: 'Activités',
			institute: 'L’institut',
			links: [
				[
					['Séminaires', '/seminaires'],
					['Blog', '/blog'],
					['Cluster de calcul', '/cluster'],
					['Projets et réalisations', '/cluster/projets'],
					['Formation', '/formation'],
					['Bases de données', '/donnees']
				],
				[
					['Mission', '/mission'],
					['Projets', '/projets'],
					['Équipe', '/equipe'],
					['Partenariats', '/partenariats']
				]
			]
		},
		en: {
			tagline: 'An institute of PSL University',
			follow: 'Follow on LinkedIn',
			activities: 'Activities',
			institute: 'The institute',
			links: [
				[
					['Seminars', '/seminaires'],
					['Blog', '/blog'],
					['Computing cluster', '/cluster'],
					['Projects and outputs', '/cluster/projets'],
					['Training', '/formation'],
					['Databases', '/donnees']
				],
				[
					['Mission', '/mission'],
					['Projects', '/projets'],
					['Team', '/equipe'],
					['Partnerships', '/partenariats']
				]
			]
		}
	}[getLocale()];
</script>

<footer class="footer">
	<div class="footer-content">
		<div class="footer-container">
			<!-- Partners Section -->
			<div class="partners-section">
				<h3 class="partners-title">{m.partners()}</h3>

				<div class="partners-grid">
					<a
						href="https://www.cnrs.fr/"
						class="partner-link"
						target="_blank"
						rel="noopener noreferrer"
					>
						<img
							class="partner-logo"
							src="/images/logos_autres/cnrs.png"
							alt="CNRS - Centre National de la Recherche Scientifique"
							loading="lazy"
							decoding="async"
							width="89"
							height="89"
						/>
					</a>
					<a
						href="https://dauphine.psl.eu/"
						class="partner-link"
						target="_blank"
						rel="noopener noreferrer"
					>
						<img
							class="partner-logo"
							src="/images/logos_autres/logo_bleu_dauphine.png"
							alt="Université Paris Dauphine-PSL"
							loading="lazy"
							decoding="async"
							width="1001"
							height="143"
						/>
					</a>
					<a
						href="https://insp.gouv.fr/"
						class="partner-link"
						target="_blank"
						rel="noopener noreferrer"
					>
						<img
							class="partner-logo"
							src="/images/logos_autres/Logo_INSP.png"
							alt="INSP - Institut National du Service Public"
							loading="lazy"
							decoding="async"
							width="150"
							height="93"
						/>
					</a>
					<a
						href="https://www.minesparis.psl.eu/"
						class="partner-link"
						target="_blank"
						rel="noopener noreferrer"
					>
						<img
							class="partner-logo"
							src="/images/logos_autres/mines.png"
							alt="Mines Paris - PSL"
							loading="lazy"
							decoding="async"
							width="131"
							height="98"
						/>
					</a>
					<a
						href="https://institutnicod.ens.psl.eu/"
						class="partner-link"
						target="_blank"
						rel="noopener noreferrer"
					>
						<img
							class="partner-logo"
							src="/images/logos_autres/nicod.png"
							alt="Institut Jean Nicod"
							loading="lazy"
							decoding="async"
							width="150"
							height="150"
						/>
					</a>
				</div>
			</div>

			<section class="region-band" aria-label={region.text}>
				<a
					class="region-logo"
					href="https://www.iledefrance.fr"
					target="_blank"
					rel="noopener"
					aria-label={region.label}
				>
					<img
						src="/images/logos_autres/region-ile-de-france.svg"
						alt="Région Île-de-France"
						width="150"
						height="55"
						loading="lazy"
						decoding="async"
					/>
				</a>
				<p class="region-text"><strong>{region.text}</strong><span>{region.detail}</span></p>
				<a class="region-link" href={localizeUrl('/cluster')}
					>{region.link} <span aria-hidden="true">→</span></a
				>
			</section>
		</div>
	</div>

	<!-- Dark band: identity and site map -->
	<div class="footer-dark">
		<div class="footer-container">
			<div class="footer-columns">
				<div class="footer-identity">
					<a href={localizeUrl('/')} class="footer-logo" aria-label="ACSS-PSL">
						<img
							src="/images/logos/acss_logo.svg"
							alt=""
							width="200"
							height="40"
							loading="lazy"
							decoding="async"
						/>
					</a>
					<p class="footer-name">Applied Computational Social Sciences</p>
					<p class="footer-tagline">{columns.tagline}</p>
					<a
						href="https://www.linkedin.com/company/acss-psl"
						class="footer-follow"
						target="_blank"
						rel="noopener noreferrer"
					>
						<LinkedinSolid class="footer-social-icon" aria-hidden="true" />
						<span>{columns.follow}</span>
					</a>
				</div>
				{#each [columns.activities, columns.institute] as heading, index (heading)}
					<nav class="footer-nav" aria-label={heading}>
						<h2 class="footer-heading">{heading}</h2>
						<ul>
							{#each columns.links[index] as [label, path] (path)}
								<li><a href={localizeUrl(path)}>{label}</a></li>
							{/each}
						</ul>
					</nav>
				{/each}
			</div>

			<!-- Bottom Bar -->
			<div class="footer-bottom">
				<p class="copyright">
					{m.copyright({ year: new Date().getFullYear() })}
					<br />
					{m.site_made_by()}
				</p>
				<div class="footer-links">
					<a href={EXTRANET_URL} class="footer-link">Extranet</a>
					<a href={localizeUrl('/lettre-d-information')} class="footer-link">
						{m.subscribe_letter()}
					</a>
					<a href={localizeUrl('/confidentialite')} class="footer-link">
						{getLocale() === 'fr' ? 'Confidentialité' : 'Privacy'}
					</a>
					<a href="mailto:bruno.chavesferreira@dauphine.psl.eu" class="footer-link contact">
						Contact
					</a>
				</div>
			</div>
		</div>
	</div>
</footer>

<style>
	/* Light band first: partner logos and the Région Île-de-France mention need a white
	   background (regional charter). The site map sits in the dark band below. */
	.footer {
		margin-top: clamp(2rem, 4vw, 3rem);
		background: var(--bg-primary, #fff);
		border-top: 1px solid rgba(20, 36, 74, 0.1);
	}

	.footer-content {
		padding: 2rem 0 0.5rem;
	}

	.footer-container {
		max-width: var(--content-max, 1280px);
		margin-inline: auto;
		padding-inline: clamp(1rem, 3vw, 2rem);
	}

	.region-band {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.75rem 1.5rem;
		margin-bottom: 1.5rem;
		padding: 0.75rem 1.25rem;
		border: 1px solid rgba(74, 108, 170, 0.14);
		border-radius: var(--radius-lg);
		background: #fff;
	}

	.region-logo {
		display: block;
		line-height: 0;
	}

	.region-logo img {
		width: 150px;
		height: auto;
	}

	.region-text {
		flex: 1;
		min-width: 14rem;
		margin: 0;
		display: flex;
		flex-direction: column;
		gap: 0.1rem;
		line-height: 1.5;
	}

	.region-text strong {
		font-size: 0.92rem;
		color: var(--color-heading, #1e293b);
	}

	.region-text span {
		font-size: 0.75rem;
		color: var(--color-muted, #64748b);
	}

	.region-link {
		font-size: 0.82rem;
		font-weight: 600;
		color: var(--acss-blue-dark, #1d4796);
		text-decoration: none;
	}

	.region-link:hover {
		text-decoration: underline;
		text-underline-offset: 0.2em;
	}

	.region-band a:focus-visible {
		outline: 3px solid var(--acss-red, #b6467c);
		outline-offset: 3px;
	}

	.partners-section {
		display: flex;
		flex-direction: column;
		gap: 1rem;
		padding-bottom: 1.5rem;
	}

	.partners-title {
		font-size: 0.75rem;
		font-weight: 600;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		color: var(--color-muted, #64748b);
	}

	.partners-grid {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.75rem clamp(1rem, 3vw, 2.5rem);
	}

	.partner-link {
		display: flex;
		align-items: center;
		justify-content: center;
		min-height: 3.25rem;
		padding: 0.25rem;
		opacity: 0.85;
		transition: opacity 150ms ease;
	}

	.partner-link:hover {
		opacity: 1;
	}

	.partner-logo {
		width: auto;
		height: 2.75rem;
		max-width: 10rem;
		object-fit: contain;
		filter: none;
		opacity: 1;
	}

	/* ==================== Dark band ==================== */
	.footer-dark {
		padding: clamp(2.5rem, 5vw, 3.5rem) 0 1.25rem;
		background: var(--bg-ink, #14244a);
		color: rgba(255, 255, 255, 0.78);
		border-top: 3px solid var(--acss-red, #b6467c);
	}

	.footer-columns {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 2rem;
		padding-bottom: 2rem;
	}

	.footer-logo {
		display: inline-block;
		line-height: 0;
	}

	/* The colour logo rendered in white on the dark band */
	.footer-logo img {
		width: 10rem;
		height: auto;
		filter: brightness(0) invert(1);
	}

	.footer-name {
		margin: 1rem 0 0.125rem;
		color: #fff;
		font-family: var(--font-heading);
		font-size: 1.125rem;
		line-height: 1.35;
	}

	.footer-tagline {
		margin: 0 0 1.25rem;
		font-size: 0.8125rem;
	}

	.footer-follow {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		min-height: 2.5rem;
		padding: 0.375rem 0.875rem;
		border: 1px solid rgba(255, 255, 255, 0.35);
		border-radius: var(--radius-sm, 0.375rem);
		color: #fff;
		font-size: 0.8125rem;
		font-weight: 600;
		text-decoration: none;
		transition: background-color 150ms ease;
	}

	.footer-follow:hover {
		background: rgba(255, 255, 255, 0.1);
	}

	.footer-follow :global(.footer-social-icon) {
		width: 1rem;
		height: 1rem;
	}

	.footer-heading {
		margin: 0 0 0.875rem;
		padding-bottom: 0.625rem;
		border-bottom: 1px solid rgba(255, 255, 255, 0.18);
		color: #fff;
		font-family: var(--font-body);
		font-size: 0.75rem;
		font-weight: 700;
		letter-spacing: 0.12em;
		text-transform: uppercase;
	}

	.footer-nav ul {
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.footer-nav a {
		display: inline-flex;
		align-items: center;
		min-height: 2rem;
		color: rgba(255, 255, 255, 0.82);
		font-size: 0.875rem;
		text-decoration: none;
	}

	.footer-nav a:hover {
		color: #fff;
		text-decoration: underline;
		text-underline-offset: 0.2em;
	}

	.footer-dark a:focus-visible {
		outline: 2px solid #fff;
		outline-offset: 3px;
	}

	.footer-bottom {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 1rem 2rem;
		padding-top: 1.25rem;
		border-top: 1px solid rgba(255, 255, 255, 0.18);
	}

	.copyright {
		color: rgba(255, 255, 255, 0.7);
		font-size: 0.75rem;
		line-height: 1.8;
	}

	.footer-links {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.25rem 1.25rem;
	}

	.footer-link {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		min-height: 2rem;
		color: rgba(255, 255, 255, 0.78);
		font-size: 0.75rem;
		font-weight: 500;
		text-decoration: none;
	}

	.footer-link:hover {
		color: #fff;
		text-decoration: underline;
		text-underline-offset: 0.2em;
	}

	@media (min-width: 768px) {
		.footer-columns {
			grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr) minmax(0, 1fr);
			gap: clamp(2rem, 5vw, 4rem);
		}

		.partners-section {
			flex-direction: row;
			align-items: center;
			gap: 2.5rem;
		}

		.partners-grid {
			flex: 1;
			justify-content: space-between;
		}
	}

	@media (max-width: 767px) {
		.footer-link {
			min-height: 2.75rem;
		}
	}
</style>
