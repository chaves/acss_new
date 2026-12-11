<script lang="ts">
	import SEO from '#lib/seo/SEO.svelte';
	import Breadcrumb from '#lib/components/layout/Breadcrumb.svelte';
	import { getLocale } from '#lib/paraglide/runtime.js';

	// Address for personal data requests and newsletter unsubscriptions (the site's contact address).
	const CONTACT = 'bruno.chavesferreira@dauphine.psl.eu';
	const UPDATED = { fr: '9 décembre 2026', en: '9 December 2026' };
	const fr = getLocale() === 'fr';
</script>

<SEO
	title={fr
		? 'Politique de confidentialité | Institut ACSS-PSL'
		: 'Privacy policy | ACSS-PSL Institute'}
	description={fr
		? 'Données personnelles traitées par le site et l’extranet de l’Institut ACSS-PSL, finalités, durées de conservation et droits des personnes.'
		: 'Personal data processed by the website and extranet of the ACSS-PSL Institute, purposes, retention periods and your rights.'}
/>
<Breadcrumb
	title={fr ? 'Politique de confidentialité' : 'Privacy policy'}
	title_path={fr ? 'Confidentialité' : 'Privacy'}
/>

<div class="editorial-page privacy">
	{#if fr}
		<p class="updated">Dernière mise à jour : {UPDATED.fr}</p>

		<h2>Qui sommes-nous ?</h2>
		<p>
			Le site <strong>acss-dig.psl.eu</strong> et l’extranet <strong>extranet.acss-psl.eu</strong> sont
			édités par l’Institut Applied Computational Social Sciences (ACSS-PSL), institut de l’Université
			Paris Sciences et Lettres (PSL). Le responsable des traitements décrits ici est l’Université PSL,
			représentée par l’Institut ACSS-PSL.
		</p>

		<h2>Le site public : aucun suivi</h2>
		<ul>
			<li>
				Le site n’utilise <strong>aucun outil de mesure d’audience</strong>, aucun cookie
				publicitaire et aucun script de réseau social.
			</li>
			<li>
				Les polices et les images sont servies par le site lui-même : votre navigation n’est pas
				transmise à des tiers.
			</li>
			<li>
				Les liens vers LinkedIn, HAL, arXiv ou d’autres sites ouvrent ces sites, qui appliquent leur
				propre politique de confidentialité.
			</li>
			<li>
				Comme tout serveur web, l’hébergeur enregistre des journaux techniques (adresse IP, page
				demandée, date) pour assurer la sécurité et le bon fonctionnement du service. Ils sont
				conservés pour une durée limitée et ne sont pas exploités à d’autres fins.
			</li>
		</ul>

		<h2>La lettre d’information</h2>
		<p>Si vous vous inscrivez à la lettre d’information, nous enregistrons :</p>
		<ul>
			<li>
				vos nom, prénom, institution et adresse e-mail, pour vous envoyer la lettre et les annonces
				de l’Institut (séminaires, événements, publications) ;
			</li>
			<li>
				une empreinte chiffrée et non réversible de votre adresse IP, qui sert uniquement à limiter
				les inscriptions répétées (protection contre les abus).
			</li>
		</ul>
		<p>
			Base légale : votre consentement, que vous pouvez retirer à tout moment : pour vous
			désinscrire, écrivez à <a href="mailto:{CONTACT}">{CONTACT}</a>. Ces données sont conservées
			jusqu’à votre désinscription, puis supprimées. Elles ne sont ni vendues ni cédées, et ne sont
			accessibles qu’à l’équipe de l’Institut.
		</p>

		<h2>L’extranet</h2>
		<p>
			L’extranet est réservé aux membres de l’Institut et aux utilisateurs de son cluster de calcul.
			Il traite :
		</p>
		<ul>
			<li>
				les données de compte : nom, adresse e-mail, mot de passe (stocké sous forme chiffrée
				irréversible), rôles ;
			</li>
			<li>
				les chartes d’utilisation du cluster et les informations qu’elles contiennent (porteur,
				établissement, projet, dates), ainsi que les réalisations déclarées ;
			</li>
			<li>
				les fiches des projets de recherche : porteurs, collaborateurs et leurs affiliations,
				publiées sur le site public lorsque leur responsable le décide ;
			</li>
			<li>
				un journal des actions effectuées (qui a fait quoi et quand), pour la sécurité et le suivi
				des décisions.
			</li>
		</ul>
		<p>
			L’extranet utilise un seul cookie, strictement nécessaire, qui maintient votre session pendant
			8 heures. Base légale : l’intérêt légitime de l’Institut à gérer l’accès à ses ressources et à
			rendre compte de leur usage, notamment à la Région Île-de-France qui a financé le cluster. Les
			comptes sont conservés tant que l’accès est actif ; les chartes et les réalisations, pendant
			la durée nécessaire au suivi des projets et aux obligations de compte rendu.
		</p>

		<h2>Hébergement</h2>
		<ul>
			<li>
				Site public : Vercel Inc. (États-Unis), qui sert le site depuis des centres de données
				répartis, dont en Europe.
			</li>
			<li>Extranet, bases de données et fichiers : alwaysdata (France).</li>
		</ul>

		<h2>Vos droits</h2>
		<p>
			Vous disposez d’un droit d’accès, de rectification, d’effacement, d’opposition et de
			limitation du traitement de vos données, ainsi que du droit de retirer votre consentement.
			Pour les exercer, écrivez à <a href="mailto:{CONTACT}">{CONTACT}</a>. Si vous estimez que vos
			droits ne sont pas respectés, vous pouvez adresser une réclamation à la
			<a href="https://www.cnil.fr/fr/plaintes" target="_blank" rel="noopener noreferrer">CNIL</a>.
		</p>
	{:else}
		<p class="updated">Last updated: {UPDATED.en}</p>

		<h2>Who we are</h2>
		<p>
			The website <strong>acss-dig.psl.eu</strong> and the extranet
			<strong>extranet.acss-psl.eu</strong> are published by the Applied Computational Social Sciences
			Institute (ACSS-PSL), an institute of Université Paris Sciences et Lettres (PSL). The data controller
			for the processing described here is Université PSL, represented by the ACSS-PSL Institute.
		</p>

		<h2>The public website: no tracking</h2>
		<ul>
			<li>
				The website uses <strong>no audience measurement tool</strong>, no advertising cookie and no
				social network script.
			</li>
			<li>
				Fonts and images are served by the website itself: your browsing is not shared with third
				parties.
			</li>
			<li>
				Links to LinkedIn, HAL, arXiv or other websites open those websites, which apply their own
				privacy policies.
			</li>
			<li>
				Like any web server, the host keeps technical logs (IP address, requested page, date) to
				keep the service secure and running. They are kept for a limited time and not used for any
				other purpose.
			</li>
		</ul>

		<h2>The newsletter</h2>
		<p>If you subscribe to the newsletter, we record:</p>
		<ul>
			<li>
				your first name, last name, institution and email address, to send you the newsletter and
				the Institute’s announcements (seminars, events, publications);
			</li>
			<li>
				a hashed, non-reversible fingerprint of your IP address, used only to limit repeated
				sign-ups (abuse protection).
			</li>
		</ul>
		<p>
			Legal basis: your consent, which you can withdraw at any time: to unsubscribe, write to
			<a href="mailto:{CONTACT}">{CONTACT}</a>. This data is kept until you unsubscribe, then
			deleted. It is never sold or transferred, and only the Institute’s team can access it.
		</p>

		<h2>The extranet</h2>
		<p>
			The extranet is reserved for members of the Institute and users of its computing cluster. It
			processes:
		</p>
		<ul>
			<li>account data: name, email address, password (stored as an irreversible hash), roles;</li>
			<li>
				cluster use charters and the information they contain (lead, institution, project, dates),
				and the declared research outputs;
			</li>
			<li>
				research project records: leads, collaborators and their affiliations, published on the
				public website when their owner decides so;
			</li>
			<li>
				a log of actions (who did what and when), for security and to keep track of decisions.
			</li>
		</ul>
		<p>
			The extranet uses a single, strictly necessary cookie that keeps your session open for 8
			hours. Legal basis: the Institute’s legitimate interest in managing access to its resources
			and reporting on their use, in particular to the Île-de-France Region, which funded the
			cluster. Accounts are kept while access is active; charters and outputs, for as long as needed
			to follow the projects and meet reporting obligations.
		</p>

		<h2>Hosting</h2>
		<ul>
			<li>
				Public website: Vercel Inc. (United States), which serves the website from distributed data
				centres, including in Europe.
			</li>
			<li>Extranet, databases and files: alwaysdata (France).</li>
		</ul>

		<h2>Your rights</h2>
		<p>
			You have the right to access, rectify and erase your data, to object to and restrict its
			processing, and to withdraw your consent. To exercise these rights, write to
			<a href="mailto:{CONTACT}">{CONTACT}</a>. If you believe your rights are not respected, you
			can lodge a complaint with the
			<a href="https://www.cnil.fr/en/complaints" target="_blank" rel="noopener noreferrer">
				CNIL
			</a>, the French data protection authority.
		</p>
	{/if}
</div>

<style>
	.privacy h2 {
		margin: 2.25rem 0 0.75rem;
		font-family: var(--font-heading);
		font-size: clamp(1.2rem, 2vw, 1.45rem);
		font-weight: 600;
		color: var(--color-heading);
	}
	.privacy ul {
		margin: 0.5rem 0 1rem;
		padding-left: 1.25rem;
		list-style: disc;
	}
	.privacy li {
		margin: 0.4rem 0;
		line-height: 1.75;
	}
	.privacy p {
		line-height: 1.8;
	}
	.privacy a {
		color: var(--acss-blue-dark);
		text-decoration: underline;
		text-underline-offset: 0.2em;
	}
	.updated {
		font-size: 0.85rem;
		color: var(--color-muted);
	}
</style>
