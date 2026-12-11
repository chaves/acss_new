<script lang="ts">
	import SEO from '#lib/seo/SEO.svelte';
	import * as m from '#lib/paraglide/messages.js';
	import Link from '#lib/components/Link.svelte';
	import Breadcrumb from '#lib/components/layout/Breadcrumb.svelte';
</script>

<SEO title="PSL Week 2022 | Institut ACSS-PSL" description={m.seo_psl_week_description()} />

<Breadcrumb
	title="PSL Week : NLP for Social Sciences"
	title_path="PSL Week 2022"
	link="formation"
	link_text={m.training()}
/>

<div class="reading-page">
	<img
		src="/images/psl_week/image_nlp.jpg"
		width="500"
		height="357"
		alt="PSL Week : NLP for Social Sciences"
		loading="eager"
		decoding="async"
	/>

	<p>
		The aim of the course is to provide theoretical and practical training in modern NLP methods for
		research in the social sciences (Economics, Management, Sociology, etc.). It is intended for
		students in the process of completing their thesis or for master's students who are considering
		pursuing a doctorate and adopting these rapidly developing methods.&nbsp;
	</p>
	<h2>Dates &amp; place:</h2>
	<p>21/25 November - 9h-12h : 14h-17h&nbsp;</p>
	<p>24 rue Saint-Georges 75009 Paris</p>
	<p>Room I101 (Amphi Pierre Miquel) - from Monday to Thursday and room I102 on Friday</p>
	<p>contact : christophe.benavent@dauphine.psl.eu</p>
	<h2>Public:</h2>
	<p>
		This course is primarily intended for master students at <a
			href="https://psl.eu/"
			target="_blank"
		>
			PSL University
		</a>, but also for PhD students. Places are available for PhD students or colleagues from other
		universities (limited number, Prerequisite : Prior training in r and/or python is required.)
	</p>

	<h2>Syllabus:</h2>
	<ul>
		<li>Session 1 : Tokenize and annotate</li>
		<li>Session 2 : Semantic spaces</li>
		<li>Session 3 : Topic modeling</li>
		<li>Session 4 : Embeddings</li>
		<li>Session 5 : ML for text</li>
		<li>Session 6 : introduction to Transformers</li>
		<li>
			Session 7, 8, 9 : hackathon with an <a
				href="https://www.plus.transformation.gouv.fr/experiences"
			>
				Administration user experiences
			</a> data set.
		</li>
		<li>Session 10 : students presentations</li>
	</ul>
	<p>
		The lecture will be delivery principally in r, but the parallel procedure with python will be
		also studied. All materials (script, data and references) will be available at&nbsp;
	</p>
	<p>
		<a href="https://github.com/BenaventC/NLP_lecture_PSLWeek">
			https://github.com/BenaventC/NLP_lecture_PSLWeek
		</a>
	</p>
	<p>r and Rstudio (with tidyverse) has to be installed before.</p>
	<h2>Team:</h2>
	<p>
		<strong>Christophe Benavent</strong>,
		<Link href="/equipe/bruno-chaves-ferreira">Bruno Chaves Ferreira</Link>,
		<strong>José Carlos Romero Moreno</strong>
		and <strong>Olivier Caron</strong> from the Acss Institute.
	</p>
</div>

<style lang="postcss">
	h2 {
		margin-top: 1.5rem;
		font-weight: 600;
	}

	h2 ~ p,
	h2 ~ ul {
		margin-left: 1.5rem;
	}
	p,
	ul {
		margin-top: 0.5rem;
	}
	img {
		float: right;
		margin-left: 1.5rem;
		display: none;
		border-radius: 0.5rem;
		border-width: 1px;
		border-color: rgb(229 231 235);
		background-color: rgb(255 255 255);
		box-shadow:
			0px 2px 4px rgba(148, 163, 184, 0.05),
			0px 6px 24px rgba(235, 238, 251, 0.4);
	}
	@media (min-width: 1024px) {
		img {
			display: block;
		}
	}
</style>
