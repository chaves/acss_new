<script lang="ts">
	import SEO from '#lib/seo/SEO.svelte';
	import { getLocale } from '#lib/paraglide/runtime.js';
	import * as m from '#lib/paraglide/messages.js';
	import Breadcrumb from '#lib/components/layout/Breadcrumb.svelte';
</script>

<SEO title="Institut ACSS-PSL : {m.partners()}" description={m.seo_partners_description()} />

<Breadcrumb title={m.partners()} title_path={m.partners()} />

<div class="editorial-page">
	{#if getLocale() == 'fr'}
		<p>
			Des partenaires sont nécessaires au développement de l’Institut, tant pour financer son
			fonctionnement général que ses projets de recherche dont ils seront les premiers
			bénéficiaires.
		</p>

		<p class="lead-in">
			SOUTENIR L’INSTITUT PSL-<span class="site_blue">AC</span><span class="site_red">SS</span> C’EST
			:
		</p>

		<ul>
			<li>
				<strong>Participer directement à la production de connaissances</strong> propres à nourrir la
				réflexion sur les enjeux sociétaux et les stratégies collectives à déployer.
			</li>

			<li>
				<strong>Contribuer à l’élaboration d’une gouvernance publique</strong> pensée à partir d’un traitement
				pointu des données pertinentes et d’un questionnement de fond sur les enjeux socio-économiques
				concernés.
			</li>

			<li>
				<strong>Profiter d’une plateforme de réflexions et d’échanges neutres</strong> s’appuyant sur
				un réseau de partenaires publics et privés potentiellement porteurs de solutions innovantes tant
				en matière de politiques publiques que de stratégie industrielle et commerciale.
			</li>

			<li>
				<strong>Bénéficier d’un réservoir de compétences mobilisables</strong> sur des questions spécifiques
				liées aux grands défis socio-économiques
			</li>

			<li>
				<strong>Bénéficier d’un abattement de l’IS</strong> à hauteur de 60% du don à la Fondation PSL.
			</li>
		</ul>
	{:else}
		<p>
			To support the development of the Institute, partners provide funding for both its operation
			and its research projects, of which these partners are the primary beneficiaries.
		</p>

		<p class="lead-in">
			SUPPORTING THE PSL-<span class="site_blue">AC</span><span class="site_red">SS</span> INSTITUTE MEANS:
		</p>
		<ul>
			<li>
				<strong>Directly participating in the production of knowledge</strong> to inform a conversation
				on social issues and the collective strategies to be deployed.
			</li>
			<li>
				<strong>Contributing to the elaboration of policies</strong> based on a thorough processing of
				the relevant data and a careful examination of the socio-economic challenges.
			</li>
			<li>
				<strong>Taking advantage of a platform supporting neutral exchanges</strong> relying on a network
				of public and private partners with the potential to provide innovative solutions both in terms
				of public policy and industrial and commercial strategy.
			</li>
			<li>
				<strong>Benefiting from a pool of skills that can be mobilised</strong> to tackle specific issues
				related to major socio-economic challenges.
			</li>
			<li>
				<strong>Benefiting from a 60% tax deduction for donations</strong> to the PSL Foundation.
			</li>
		</ul>
	{/if}
</div>

<style>
	.lead-in {
		margin-top: 1.5rem;
		font-weight: 700;
	}

	ul {
		margin-left: 1.5rem;
		list-style-type: disc;
	}

	li {
		margin-top: 0.75rem;
	}
</style>
