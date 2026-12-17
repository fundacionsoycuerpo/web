<script lang="ts">
	import { resolve } from '$app/paths';
	import type { Gallery } from '#types/Gallery.ts';

	interface Props {
		data: { galleries: Gallery[] };
	}

	let { data }: Props = $props();
</script>

<svelte:head>
	<title>Fundación Soy Cuerpo - Galería</title>
</svelte:head>

<div class="inner-content">
	<h1>Galería</h1>
	<ul class="galleries">
		{#each data.galleries as event (event.slug)}
			<li>
				<a href={resolve('/galeria/[slug]', { slug: event.slug })}>{event.content_title}</a>
			</li>
		{/each}
	</ul>
</div>
