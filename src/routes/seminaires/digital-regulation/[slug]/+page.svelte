<script lang="ts">
	import WorkshopSessionPage from '#lib/components/layout/WorkshopSessionPage.svelte';
	import type { PageData } from './$types';

	const { data }: { data: PageData } = $props();
</script>

<WorkshopSessionPage seminar={data.seminar} contentLang={data.contentLang} workshop="digitalReg" />
