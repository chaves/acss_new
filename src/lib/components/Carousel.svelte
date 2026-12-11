<script lang="ts">
	import { fly } from 'svelte/transition';
	import { getLocale } from '#lib/paraglide/runtime.js';

	// Photo slideshow: one picture at a time, the next one every `duration` ms. Buttons to go back, pause
	// and go forward; swipe on touch screens. Stays still when the visitor asks for reduced motion.
	type Image = { src: string; alt: string };
	let {
		images,
		duration = 3000,
		label = 'Photos'
	}: { images: Image[]; duration?: number; label?: string } = $props();

	const en = getLocale() === 'en';
	let index = $state(0);
	let forward = $state(true);
	let playing = $state(true);
	let start: number | undefined;

	const go = (step: number) => {
		forward = step > 0;
		index = (index + step + images.length) % images.length;
	};

	$effect(() => {
		if (!playing || images.length < 2 || matchMedia('(prefers-reduced-motion: reduce)').matches)
			return;
		const timer = setInterval(() => go(1), duration);
		return () => clearInterval(timer);
	});
</script>

<section class="carousel" aria-roledescription="carousel" aria-label={label}>
	<div
		class="frame"
		role="group"
		aria-label={`${index + 1} / ${images.length}`}
		ontouchstart={(event) => (start = event.touches[0].clientX)}
		ontouchend={(event) => {
			if (start === undefined) return;
			const distance = event.changedTouches[0].clientX - start;
			if (Math.abs(distance) > 30) go(distance < 0 ? 1 : -1);
			start = undefined;
		}}
	>
		{#key index}
			<img
				src={images[index].src}
				alt={images[index].alt}
				in:fly={{ x: forward ? '100%' : '-100%', opacity: 1, duration: 1000 }}
				out:fly={{ x: forward ? '-100%' : '100%', opacity: 0.9, duration: 1000 }}
			/>
		{/key}
	</div>
	{#if images.length > 1}
		<div class="controls">
			<button
				type="button"
				onclick={() => go(-1)}
				aria-label={en ? 'Previous photo' : 'Photo précédente'}
			>
				‹
			</button>
			<button
				type="button"
				onclick={() => (playing = !playing)}
				aria-label={playing
					? en
						? 'Pause the slideshow'
						: 'Mettre le diaporama en pause'
					: en
						? 'Play the slideshow'
						: 'Relancer le diaporama'}
			>
				{playing ? '❚❚' : '▶'}
			</button>
			<button type="button" onclick={() => go(1)} aria-label={en ? 'Next photo' : 'Photo suivante'}>
				›
			</button>
			<span class="count" aria-live="polite">{index + 1} / {images.length}</span>
		</div>
	{/if}
</section>

<style>
	.carousel {
		position: relative;
	}
	.frame {
		position: relative;
		display: grid;
		overflow: hidden;
		height: 14rem;
		border-radius: 0.5rem;
	}
	img {
		position: absolute;
		display: block;
		width: 100%;
		height: 100%;
		object-fit: contain;
		border-radius: 0.125rem;
	}
	.controls {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 0.5rem;
		margin-top: 0.5rem;
	}
	button {
		min-width: 2.75rem;
		min-height: 2.75rem;
		border: 1px solid rgba(74, 108, 170, 0.25);
		border-radius: 999px;
		background: #fff;
		color: var(--acss-blue-dark);
		font-size: 1rem;
		line-height: 1;
	}
	button:hover {
		border-color: var(--acss-blue-dark);
	}
	button:focus-visible {
		outline: 2px solid var(--acss-blue-dark);
		outline-offset: 2px;
	}
	.count {
		min-width: 3.5rem;
		color: var(--color-muted, #64748b);
		font-size: 0.8rem;
		text-align: center;
	}
	@media (min-width: 640px) {
		.frame {
			height: 16rem;
		}
	}
	@media (min-width: 1200px) {
		.frame {
			height: 20rem;
		}
	}
	@media (min-width: 1400px) {
		.frame {
			height: 24rem;
		}
	}
</style>
