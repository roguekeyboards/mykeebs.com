<!--
  A page's title and description, and the tags apps like Discord build a link preview from. They
  need absolute addresses, which always point at prod, so the picture only loads once it's released.
-->
<script lang="ts">
	import { page } from '$app/state';
	import { SITE_URL } from '#lib/links.js';

	let { title, description }: { title: string; description: string } = $props();
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content="mykeebs" />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content="{SITE_URL}{page.url.pathname}" />
	<meta property="og:image" content="{SITE_URL}/link-preview.jpg" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta
		property="og:image:alt"
		content="A 60% keyboard with a dark red case and dark grey keycaps, on a stone ledge."
	/>
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>
