<script lang="ts">
	import SEO from '#lib/seo/SEO.svelte';
	import { getLocale } from '#lib/paraglide/runtime.js';
	import * as m from '#lib/paraglide/messages.js';
	import Breadcrumb from '#lib/components/layout/Breadcrumb.svelte';
	import StructuredData from '#lib/seo/StructuredData.svelte';
	import { ORGANIZATION_ID, pageUrl } from '#lib/seo/schema-utils.js';
	import { institute } from '#lib/data/institute.js';
</script>

<SEO title="{m.mission()} | Institut ACSS-PSL" description={m.seo_mission_description()} />

<StructuredData
	data={{
		'@type': 'AboutPage',
		name: m.mission(),
		url: pageUrl('/mission'),
		inLanguage: getLocale(),
		about: { '@type': 'Organization', '@id': ORGANIZATION_ID, name: 'Institut ACSS-PSL' }
	}}
/>

<Breadcrumb title={m.mission()} title_path={m.mission()} />

<div class="editorial-page">
	<!-- Who the institute is, stated plainly (shared with llms.txt). -->
	<p class="institute">{institute[getLocale()]}</p>

	{#if getLocale() == 'fr'}
		<p>
			La <span class="site_blue">transformation numérique</span> rend possible la collecte et le
			traitement à <span class="site_blue">large échelle</span>
			de <span class="site_blue">données hétérogènes</span> induisant une évolution significative des
			sciences sociales en permettant de dépasser les limites des méthodes d’observation traditionnelles.
		</p>

		<p>
			Les <span class="site_blue">sciences des données</span> sont non seulement porteuses
			d’avancées scientifiques dans le domaine des
			<span class="site_red">sciences sociales</span>
			mais les connaissances mises au point et les capacités d’observation développées peuvent être
			<span class="site_red">utiles aux acteurs économiques, politiques et sociaux</span>
			pour mieux comprendre les transformations en cours et les maîtriser.
		</p>

		<p>
			<span class="site_red">Cette capacité de recherche en sciences sociales</span> - économie,
			gestion, sociologie, sciences politiques et sciences comportementales - s’articule à une
			<span class="site_blue">équipe d’ingénieurs</span>
			en sciences des données, mais aussi à un <span class="site_blue">centre de calcul</span> et des
			moyens de stockage sécurisés et massifs.
		</p>

		<p>
			Ces moyens constituent le coeur d’une <strong>plateforme</strong> favorisant les
			<strong>synergies</strong>
			entre acteurs sociaux, économiques, et politiques qui mutualisent leurs savoir-faire afin de réaliser
			des avancées scientifiques et de développer des connaissances et outils
			<strong>utiles pour la décision ou le débat public</strong>, en particulier autour des
			<strong>thématiques</strong> suivantes :
		</p>

		<ul>
			<li>
				les menaces pesant sur la <strong>cohésion sociale et politique</strong> et les moyens d’y remédier
				;
			</li>
			<li>
				la <strong>transition écologique</strong> et la quête de modèles de développement plus durables
				;
			</li>
			<li>
				la <strong>transformation numérique</strong> et les modèles organisationnels et de gouvernance
				qu’elle porte ;
			</li>
			<li>
				les défis de l’<strong>efficacité économique</strong> et de la concurrence dans une économie globalisée.
			</li>
		</ul>

		<p>
			Dans tous ces domaines, s’expriment également une demande de pratiques de gouvernance
			renouvelées de la part tant des citoyens que des acteurs économiques et sociaux ainsi que la
			nécessité de reconstruire un ordre international.
		</p>
	{:else}
		<p>
			The <span class="site_blue">digital revolution</span> makes it possible to collect and process
			massive amounts of
			<span class="site_blue">heterogeneous data</span>, removing the limitations of traditional
			observation methods and preparing the ground for significant progress in the
			<span class="site_blue">social sciences</span>.
		</p>

		<p>
			<span class="site_blue">Data sciences</span> not only contribute to advances in the
			<span class="site_blue">social sciences</span>, but the knowledge and
			<span class="site_blue">observation capacities</span> developed can be useful for
			<span class="site_blue">helping economic, political, and social actors</span> better understand
			and steer the transformations under way.
		</p>

		<p>
			<span class="site_red">This research capacity in the social sciences</span>
			(economics, management, sociology, political science, and behavioural sciences) hinges on a team
			of <span class="site_blue">data science engineers</span>, a
			<span class="site_blue">computing centre</span>, and massive, secure data storage capacity.
		</p>
		<p>
			These resources form the core of a <strong>platform</strong> that promotes
			<strong>synergies</strong>
			between social, economic, and political actors who pool their know-how in order to make scientific
			advances and develop knowledge and tools
			<strong>useful for decision-making or public debate</strong>, in particular on the
			<strong>following subjects</strong>:
		</p>
		<ul>
			<li>
				<strong>threats to social and political cohesion</strong> and the tools to resolve them
			</li>
			<li>
				<strong>the ecologic transition</strong> and the quest for more sustainable development models
			</li>
			<li>
				<strong>the digital transformation</strong> and the associated organisational and governance models
			</li>
			<li>
				<strong>the challenges of economic efficiency</strong> and competition in a global economy.
			</li>
		</ul>
		<p>
			In all these areas, citizens and economic and social actors are also expressing a demand for <strong>
				a renewal of governance practices
			</strong> and a need for a redesign of the international order.
		</p>
	{/if}
</div>

<style>
	.institute {
		font-size: 1.125rem;
		line-height: 1.6;
		margin-bottom: 1.5rem;
	}

	.editorial-page > p + p,
	.editorial-page > ul + p {
		margin-top: 1.5rem;
	}

	ul {
		margin-left: 1.5rem;
		list-style-type: disc;
	}

	li {
		margin-top: 0.75rem;
	}

	:is(.site_blue, .site_red) {
		font-weight: 700;
	}
</style>
