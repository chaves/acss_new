<script lang="ts">
	// The few icons of the site, as inline SVG (paths from Flowbite Icons, MIT).
	// Default size 1.25rem; a class from the caller sets another size or colour.
	type Name = 'chevron-down' | 'close' | 'bars' | 'linkedin' | 'document';
	let { name, class: className = '' }: { name: Name; class?: string } = $props();
</script>

<svg
	xmlns="http://www.w3.org/2000/svg"
	viewBox="0 0 24 24"
	fill={name === 'linkedin' ? 'currentColor' : 'none'}
	class={['icon', className]}
	aria-hidden="true"
>
	{#if name === 'chevron-down'}
		<path
			stroke="currentColor"
			stroke-linecap="round"
			stroke-linejoin="round"
			stroke-width="2"
			d="m8 10 4 4 4-4"
		/>
	{:else if name === 'close'}
		<path
			stroke="currentColor"
			stroke-linecap="round"
			stroke-linejoin="round"
			stroke-width="2"
			d="M6 18 17.94 6M18 18 6.06 6"
		/>
	{:else if name === 'bars'}
		<path
			stroke="currentColor"
			stroke-linecap="round"
			stroke-width="2"
			d="M5 7h14M5 12h14M5 17h14"
		/>
	{:else if name === 'document'}
		<path
			stroke="currentColor"
			stroke-linejoin="round"
			stroke-width="2"
			d="M10 3v4a1 1 0 0 1-1 1H5m4 10v-2m3 2v-6m3 6v-3m4-11v16a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7.914a1 1 0 0 1 .293-.707l3.914-3.914A1 1 0 0 1 9.914 3H18a1 1 0 0 1 1 1Z"
		/>
	{:else}
		<path
			fill-rule="evenodd"
			d="M12.51 8.796v1.697a3.738 3.738 0 0 1 3.288-1.684c3.455 0 4.202 2.16 4.202 4.97V19.5h-3.2v-5.072c0-1.21-.244-2.766-2.128-2.766-1.827 0-2.139 1.317-2.139 2.676V19.5h-3.19V8.796h3.168ZM7.2 6.106a1.61 1.61 0 0 1-.988 1.483 1.595 1.595 0 0 1-1.743-.348A1.607 1.607 0 0 1 5.6 4.5a1.601 1.601 0 0 1 1.6 1.606Z"
			clip-rule="evenodd"
		/>
		<path d="M7.2 8.809H4V19.5h3.2V8.809Z" />
	{/if}
</svg>

<style>
	:where(.icon) {
		flex-shrink: 0;
		width: 1.25rem;
		height: 1.25rem;
	}
</style>
