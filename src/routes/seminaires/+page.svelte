<script lang="ts">
	import SEO from '#lib/seo/SEO.svelte';
	import * as m from '#lib/paraglide/messages.js';
	import Link from '#lib/components/Link.svelte';
	import Breadcrumb from '#lib/components/layout/Breadcrumb.svelte';
</script>

<SEO title="Institut ACSS-PSL : {m.seminars()}" description={m.seo_seminars_description()} />

<Breadcrumb title={m.seminars()} title_path={m.seminars()} />

<div class="seminars">
	<h2>Seminar</h2>
	<div class="seminar">
		<h3><Link href="/seminaires/acss">ACSS-PSL Institute Research Seminar</Link></h3>
		<p>
			This seminar provides an opportunity to discuss about the activities of the institute and will
			be organized in 3 sessions throughout the 2025-2026 academic year. Its purpose is twofold:
		</p>
		<ul>
			<li>
				To invite external speakers to present original research in terms of data and/or methods
				that could enrich the Institute's research and/or initiate new research projects
			</li>
			<li>To exchange on the Institute's ongoing or upcoming projects and research.</li>
		</ul>
	</div>

	<h2>Workshops</h2>

	<div class="seminar">
		<h3>
			<Link href="/seminaires/public-governance">Political Economy + AI seminar</Link>
			<span>- on Mondays from 17h30 to 18h30 (Paris time)</span>
		</h3>

		<p>
			The Political Economy + AI seminar is an online seminar focused on political economy research
			using AI and computational methods. We welcome work in progress and methods talks on these
			topics. Formerly the Public Governance working group, the seminar is organized jointly by
			King's College London and Université Paris-Dauphine – PSL. It has its own website:
			<a href="https://peai-seminar.org" target="_blank" rel="noopener noreferrer"
				>peai-seminar.org</a
			>.
		</p>
	</div>

	<div class="seminar">
		<h3>
			<Link href="/seminaires/nlp">AI & NLP (Natural Language Processing) workshop</Link>
			<span>- on Thursdays from 12h15 to 13h30</span>
		</h3>
		<p>
			The aim of this workshop is to promote technical and practical exchanges between researchers
			who use NLP methods. There is no hesitation in detailing the code (r/python), sharing tips,
			and discovering new methods and models.
		</p>
	</div>

	<div class="seminar">
		<h3>
			<Link href="/seminaires/digital-regulation">Digital Regulation</Link>
			<span>- online seminar series</span>
		</h3>
		<p>
			The Digital Regulation workshop is an online seminar series focused on digital activities and
			their regulation. This working group is developing a joint approach in order to establish a
			reasoned position on digital regulation in the context of current European (and American)
			initiatives.
		</p>
	</div>

	<div class="seminar">
		<h3>
			<Link href="/seminaires/trence">Transport, Energy and Climate Economics (TrEnCE)</Link>
			<span>- online seminar series</span>
		</h3>
		<p>
			The Transport, Energy and Climate Economics workshop is an online seminar series in the fields
			of transport, energy and environmental economics. The group provides a forum for exchange
			between researchers in these closely related sub-fields.
		</p>
	</div>
</div>

<style lang="postcss">
	.seminars {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 25rem), 1fr));
		gap: 1rem;
	}

	.seminars > h2 {
		grid-column: 1 / -1;
		margin-top: clamp(1rem, 4vw, 2.5rem);
		font-family: var(--font-heading);
		font-size: clamp(1.5rem, 3vw, 2rem);
		font-weight: 600;
		color: var(--color-heading);
	}

	.seminar {
		padding: clamp(1.25rem, 3vw, 2rem);
		border: 1px solid rgba(74, 108, 170, 0.12);
		border-radius: var(--radius-md);
		background: white;
	}

	.seminar h3 {
		margin-bottom: 1rem;
		font-family: var(--font-heading);
		font-size: 1.125rem;
		font-weight: 600;
		line-height: 1.45;
	}

	.seminar h3 span {
		display: block;
		margin-top: 0.35rem;
		font-family: var(--font-body);
		font-size: 0.8rem;
		font-weight: 500;
		font-style: normal;
		color: var(--color-muted);
	}

	.seminar p,
	.seminar ul {
		font-size: 0.9rem;
		line-height: 1.7;
		color: var(--color-body);
	}

	.seminar p a {
		color: var(--acss-blue-dark, #1d4796);
		text-decoration: underline;
		text-underline-offset: 2px;
	}

	.seminar ul {
		margin-top: 1rem;
		margin-left: 1.25rem;
		list-style: disc;
	}

	.seminar li + li {
		margin-top: 0.5rem;
	}
</style>
