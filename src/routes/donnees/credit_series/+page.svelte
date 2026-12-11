<script lang="ts">
	import SEO from '#lib/seo/SEO.svelte';
	import * as m from '#lib/paraglide/messages.js';
	import Breadcrumb from '#lib/components/layout/Breadcrumb.svelte';
	import StructuredData from '#lib/seo/StructuredData.svelte';
	import { generateDatasetSchema } from '#lib/seo/schema-utils.js';

	// What the page itself states: files, coverage (163 countries, 1957Q1-2018Q4) and reference paper.
	const datasetSchema = generateDatasetSchema({
		name: 'Credit procyclicality database',
		description:
			'Unbalanced quarterly database of credit series for 163 countries over 1957Q1-2018Q4 (IMF IFS and BIS credit series, adjusted for level shifts, gaps and seasonality), with trend-cycle decompositions.',
		url: '/donnees/credit_series',
		temporalCoverage: '1957-01-01/2018-12-31',
		spatialCoverage: '163 countries',
		keywords: [
			'credit',
			'procyclicality',
			'credit cycle',
			'IFS',
			'BIS',
			'trend-cycle decomposition'
		],
		citation: {
			name: 'Bouvatier et al. (2021), CEPR Discussion Paper 16519',
			url: 'https://cepr.org/active/publications/discussion_papers/dp.php?dpno=16519'
		},
		files: [
			{ url: '/data/database_web_03_2022.csv', encodingFormat: 'text/csv' },
			{ url: '/data/database_web_03_2022.dta', encodingFormat: 'application/x-stata-dta' }
		]
	});
</script>

<Breadcrumb title="Credit procyclicality database" title_path="Credit procyclicality database" />

<SEO
	title="Credit procyclicality database | Institut ACSS-PSL"
	description={m.seo_credit_series_description()}
/>
<StructuredData data={datasetSchema} />

<div class="reading-page">
	<div class="download-links">
		<a data-no-translate href="https://acss-dig.psl.eu/data/database_web_03_2022.csv">
			<img
				src="/images/icons/format-de-fichier-csv.png"
				width="32"
				height="32"
				alt="CSV file format icon"
				loading="lazy"
				decoding="async"
			/>
			CSV (semi colon separator)
		</a>
		<a data-no-translate href="https://acss-dig.psl.eu/data/database_web_03_2022.dta">
			<img
				src="/images/icons/file_type_stata_icon_130148.svg"
				width="32"
				height="32"
				alt="Stata file format icon"
				loading="lazy"
				decoding="async"
			/>
			Stata Data File Format
		</a>
	</div>

	<p>
		The final database is an unbalanced database consisting of 163 countries over the period
		1957Q1-2018Q4. A detailed presentation of data sources, data treatments and trend-cycles
		decompositions is provided in <a
			href="https://cepr.org/active/publications/discussion_papers/dp.php?dpno=16519"
		>
			Bouvatier et al. (2021)
		</a>.
	</p>
	<ol>
		<li><strong>Credit series</strong></li>
	</ol>
	<p>
		Main credit series come from the IFS database provided by the IMF. These credit series are
		called <strong>IFS_22d</strong> and correspond to credit granted by banking institutions to the private
		sector. These credit series have been adjusted using alternative discontinued series also from the
		IFS database; level shifts, gaps and seasonality have been corrected.
	</p>

	<p>
		The final database also includes credit series from the BIS database. These credit series are
		called <strong>bank_credit</strong> and <strong>private_credit</strong> for narrow and broad credit
		respectively. However, these credit series are available for 43 countries (Dembiermont et al., 2013)
		so they have been included only to allow comparison.
	</p>
	<ol start="2">
		<li><strong>Measurement units</strong></li>
	</ol>
	<p>
		Credit series are expressed in domestic currency at current price (called <strong>
			XDC
		</strong>), in percentage of GDP (called <strong>770</strong>) or in domestic currency at
		constant price (called <strong>RDC</strong>). In addition, all credit series include
		adjustments, indicated by
		<strong>A</strong> in the credit series names.
	</p>
	<p>
		For instance, credit series called <strong>bank_credit_XDC_A</strong> correspond to narrow
		credit expressed in domestic currency at current price adjusted by the BIS; credit series called
		<strong>IFS_22d_770_A</strong> correspond to bank credit (from the IFS database) expressed in percentage
		of GDP that have been adjusted (for level shifts, gaps and seasonality).
	</p>
	<ol start="3">
		<li><strong>Trend-cycle decompositions</strong></li>
	</ol>
	<p>
		The final database provides a trend-cycle decomposition for all credit series. We rely on 3
		methodologies: Hodrick &amp; Prescott (1997) filter with lambda parameter fixed to 400,000
		(called <strong>HP4</strong>), modified Hodrick-Prescott (HP) filter following Kaiser &amp;
		Maravall (1999, 2001) with lambda parameter fixed to 400,000 (called <strong>HPM</strong>), and
		basic Singular Spectrum Analysis (called <strong>SSA</strong>). All methodologies are
		implemented in one-sided approach (called
		<strong>os</strong>) and in two-sided approach (called <strong>ts</strong>). In one-sided
		approach, the first window used to generate the trend-cycle decomposition includes 40
		observations (i.e. 10 years). Further, the trend component is called <strong>trend</strong> and
		the cyclical component is called
		<strong>gap</strong>.
	</p>
	<p>
		For instance, credit series <strong>bank_credit_770_gap_HP4os</strong> correspond to the credit
		gap assessed by one-sided HP filter for the narrow credit-to-GDP ratio provided by the BIS
		database; credit series <strong>IFS_22d_770_gap_SSAts</strong> correspond to the credit gap assessed
		by two-sided basic SSA for adjusted credit-to-GDP ratio computed from the IFS database.
	</p>
	<p class="references"><strong>References:</strong></p>
	<ul>
		<li>
			<a href="https://cepr.org/active/publications/discussion_papers/dp.php?dpno=16519">
				Bouvatier V., A.L. Delatte &amp; P.N. Rehault, Measuring credit procyclicality: a new
				database, Discussion Paper DP16519, CEPR, 2021
			</a>.
		</li>
		<li>
			<a href="https://www.bis.org/publ/qtrpdf/r_qt1303h.htm">
				Dembiermont, C., Drehmann, M., &amp; Muksakunratana, S. (2013). How much does the private
				sector really borrow - a new database for total credit to the private non-financial sector.
				BIS Quarterly Review, March 2013, 65.81
			</a>.
		</li>
	</ul>
</div>

<style lang="postcss">
	.download-links {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem 1.5rem;
		margin-bottom: 1.75rem;
		padding-block: 0.75rem;
		border-block: 1px solid rgba(74, 108, 170, 0.16);
	}

	.download-links a {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		min-height: 2.75rem;
		font-size: 0.875rem;
	}

	.download-links img {
		width: 1.5rem;
		height: 1.5rem;
		margin-block: 0.5rem;
		object-fit: contain;
	}

	.references {
		margin-top: 1.5rem;
		font-size: 1.125rem;
	}

	ol {
		margin-top: 1.5rem;
		margin-bottom: 0.5rem;
		font-size: 1.125rem;
	}
	ul li {
		margin-top: 0.75rem;
		margin-bottom: 0.75rem;
		margin-left: 2.25rem;
		list-style-type: disc;
	}
	a {
		font-weight: 600;
		color: rgb(21 115 161);
	}
</style>
