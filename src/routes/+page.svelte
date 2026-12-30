<script lang="ts">
	import { resolve } from '$app/paths';
	import { ClipboardList, Globe, Lock, Package, ShoppingBag, Truck, User } from '@lucide/svelte';
	import { APP_URL, DISCOVER_URL } from '#lib/links.js';
	import buildPhotoSmall from '#lib/assets/landing/derivative-r1-640.webp';
	import buildPhotoLarge from '#lib/assets/landing/derivative-r1-1200.webp';
	import detailsPhone from '#lib/assets/landing/build-details-phone.webp';
	import detailsDesktop from '#lib/assets/landing/build-details-desktop.webp';

	const parts = [
		{ name: 'Keyboards', detail: 'With their plates and PCBs.' },
		{
			name: 'Switches',
			detail: 'How many you have, where they came from, and how you modded them.'
		},
		{ name: 'Keycaps', detail: 'Sets with the kits you bought, and artisans to go with them.' },
		{ name: 'EC parts', detail: 'Domes, sliders, housings and springs for Topre-style boards.' },
		{ name: 'Deskmats', detail: 'And the keycap sets they go with.' },
		{ name: 'Builds', detail: "Which parts went together, and what's free for the next one." }
	];

	const statuses = [
		{ label: 'Planned', icon: ClipboardList },
		{ label: 'Ordered', icon: ShoppingBag },
		{ label: 'Shipped', icon: Truck },
		{ label: 'Delivered', icon: Package }
	];

	const prompts = [
		'Make a build from my Mode Envoy, the Oil Kings and GMK Olivia, and make it public.',
		'What do I have free for a new build?',
		"What's still on its way, and when is it due?",
		'How much have I spent on keycaps this year?'
	];

	const audiences = [
		{ label: 'Public', detail: 'Anyone.', icon: Globe, tone: 'var(--visibility-public)' },
		{
			label: 'Signed in',
			detail: 'Anyone with a mykeebs account.',
			icon: User,
			tone: 'var(--visibility-authenticated)'
		},
		{ label: 'Private', detail: 'Just you.', icon: Lock, tone: 'var(--visibility-private)' }
	];
</script>

<svelte:head>
	<title>mykeebs: track your keyboards from group buy to finished build</title>
	<meta
		name="description"
		content="Track your keyboards, switches, keycaps and builds, from planned to delivered, in the app or by asking your AI assistant."
	/>
</svelte:head>

<div class="landing">
	<section class="hero" aria-labelledby="hero-title">
		<div class="hero-copy">
			<h1 id="hero-title">Track your keyboards from group buy to finished build.</h1>
			<p class="hero-lede">
				Keep your switches, keycaps and spare parts in one place, and see what's free for the next
				board. Update it in the app, or just ask your AI assistant.
			</p>
			<div class="hero-actions">
				<a href={APP_URL} rel="external" class="btn btn-accent">Sign in or create an account</a>
				<a href={resolve('/help/mcp')} class="btn">Connect your AI assistant</a>
			</div>
			<p class="hero-note">It's free, and all you need is a Discord account.</p>
		</div>

		<figure class="hero-photo">
			<img
				src={buildPhotoLarge}
				srcset="{buildPhotoSmall} 640w, {buildPhotoLarge} 1200w"
				sizes="(min-width: 1120px) 480px, (min-width: 900px) 45vw, calc(100vw - 2rem)"
				width="1200"
				height="800"
				alt="A 60% keyboard with a dark red case and dark grey keycaps, on a stone ledge."
				fetchpriority="high"
			/>
			<figcaption>
				Derivative R1 by JJW Concepts, with HMX Azaleas and Monokai Material 2.
			</figcaption>
		</figure>
	</section>

	<section class="band" aria-labelledby="track-title">
		<h2 id="track-title">What you can track</h2>
		<ul class="parts" role="list">
			{#each parts as part (part.name)}
				<li>
					<h3>{part.name}</h3>
					<p>{part.detail}</p>
				</li>
			{/each}
		</ul>
	</section>

	<section class="band split" aria-labelledby="ask-title">
		<div>
			<h2 id="ask-title">Or just ask</h2>
			<p>
				Connect Claude, or any other assistant that supports MCP, and manage your collection in your
				own words. It can do almost anything the app can, photos included. It acts as you, so it
				only sees and changes what you could.
			</p>
			<p><a href={resolve('/help/mcp')}>Set up your assistant</a></p>
			<h3 class="prompts-title">Things to ask</h3>
			<ul class="prompts" role="list">
				{#each prompts as prompt (prompt)}
					<li>{prompt}</li>
				{/each}
			</ul>
		</div>
		<figure class="chat">
			<figcaption class="sr-only">
				An example of asking an AI assistant connected to mykeebs to add switches.
			</figcaption>
			<div class="chat-bar" aria-hidden="true">
				<span class="chat-dot"></span>
				mykeebs connected
			</div>
			<p class="chat-user">
				Add my Gateron Oil Kings to mykeebs. I bought 90 of them from KBDfans for $40.
			</p>
			<div class="chat-reply">
				<p>Done. They're in your switches:</p>
				<dl class="chat-item">
					<dt>Switch</dt>
					<dd>Gateron Oil King</dd>
					<dt>Quantity</dt>
					<dd>90</dd>
					<dt>Bought from</dt>
					<dd>KBDfans</dd>
					<dt>Paid</dt>
					<dd>$40.00</dd>
				</dl>
			</div>
		</figure>
	</section>

	<section class="band" aria-labelledby="status-title">
		<h2 id="status-title">From planned to delivered</h2>
		<ol class="keys" role="list" aria-labelledby="status-title">
			{#each statuses as status (status.label)}
				<li class="key">
					<status.icon class="h-4 w-4" aria-hidden="true" />
					{status.label}
				</li>
			{/each}
		</ol>
		<p class="band-lede">
			Mark each item as it moves along, note when a group buy is expected to arrive, and see what's
			still on its way. Record what you paid and where you bought it, and add photos.
		</p>
	</section>

	<section class="band split" aria-labelledby="visibility-title">
		<div>
			<h2 id="visibility-title">You decide who sees what</h2>
			<p>
				Everything in your collection, and every build, has its own setting. What you paid stays
				hidden from others unless you choose to show it in your profile.
			</p>
		</div>
		<ul class="audiences" role="list">
			{#each audiences as audience (audience.label)}
				<li style:--tone={audience.tone}>
					<audience.icon class="h-4 w-4" aria-hidden="true" />
					<span class="audience-label">{audience.label}</span>
					<span class="audience-detail">{audience.detail}</span>
				</li>
			{/each}
		</ul>
	</section>

	<section class="band" aria-labelledby="discover-title">
		<h2 id="discover-title">See what others are building</h2>
		<p class="band-lede">
			Browse other builders' public collections and builds, and find people in the builder
			directory. Share a link to your public builds and items, and it shows a preview in apps like
			Discord.
		</p>
		<p><a href={DISCOVER_URL} rel="external">Discover builders</a></p>
		<picture>
			<source media="(max-width: 767px)" srcset={detailsPhone} width="716" height="1600" />
			<img
				class="details"
				src={detailsDesktop}
				width="2048"
				height="948"
				alt="A public build in mykeebs: the Derivative R1, with four photos, its plate, PCB, mount and stabilizers, 62 HMX Azalea switches and a Monokai Material 2 base kit."
				loading="lazy"
			/>
		</picture>
	</section>

	<section class="closing" aria-labelledby="closing-title">
		<h2 id="closing-title">Start your collection</h2>
		<p>Free, with no ads and no tracking. Sign in with Discord.</p>
		<a href={APP_URL} rel="external" class="btn btn-accent">Sign in or create an account</a>
		<p class="closing-note">
			An AI wrote the code for mykeebs, under its developer's direction.
			<a href={resolve('/about/ai')}>How AI is used</a>
		</p>
	</section>
</div>

<style>
	.landing {
		max-width: 68rem;
		margin: 0 auto;
		padding: 0 1rem 4rem;
	}

	h1,
	h2,
	h3 {
		font-family: var(--font-display);
		font-weight: 600;
		line-height: 1.2;
	}

	h1 {
		font-size: clamp(2rem, 5vw, 3.25rem);
		letter-spacing: -0.02em;
		max-width: 16ch;
	}

	h2 {
		font-size: 1.375rem;
		margin-bottom: 1rem;
	}

	h3 {
		font-size: 1rem;
	}

	p {
		line-height: 1.6;
	}

	a:not(.btn) {
		color: var(--accent);
		text-decoration: underline;
		text-underline-offset: 2px;
	}

	a:not(.btn):hover {
		color: var(--accent-strong);
	}

	/* Hero */

	.hero {
		display: grid;
		gap: 3rem;
		align-items: center;
		padding: 4rem 0 3.5rem;
	}

	@media (min-width: 900px) {
		.hero {
			grid-template-columns: 1.1fr 1fr;
			padding: 6rem 0 5rem;
		}
	}

	.hero-lede {
		margin-top: 1.25rem;
		max-width: 34rem;
		font-size: 1.125rem;
		color: var(--text-muted);
	}

	.hero-actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
		margin-top: 2rem;
	}

	.hero-note {
		margin-top: 1.25rem;
		font-size: 0.875rem;
		color: var(--text-muted);
	}

	.hero-photo {
		margin: 0;
	}

	.hero-photo img {
		width: 100%;
		height: auto;
		border-radius: 0.75rem;
	}

	.hero-photo figcaption {
		margin-top: 0.75rem;
		font-size: 0.875rem;
		color: var(--text-muted);
	}

	/* The example conversation: the page's one picture of what the MCP connection does. */

	.chat {
		align-self: start;
		margin: 0;
		padding: 1.25rem;
		background: var(--bg-raised);
		border: 1px solid var(--border);
		border-radius: 0.75rem;
	}

	.chat-bar {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		padding-bottom: 1rem;
		margin-bottom: 1.25rem;
		border-bottom: 1px solid var(--border);
		font-size: 0.8125rem;
		color: var(--text-muted);
	}

	.chat-dot {
		width: 0.5rem;
		height: 0.5rem;
		border-radius: 50%;
		background: var(--success);
	}

	.chat-user {
		margin-left: auto;
		max-width: 85%;
		padding: 0.75rem 1rem;
		background: var(--surface-hover);
		border-radius: 0.75rem 0.75rem 0.25rem 0.75rem;
	}

	.chat-reply {
		margin-top: 1.25rem;
		max-width: 90%;
	}

	.chat-item {
		display: grid;
		grid-template-columns: auto 1fr;
		gap: 0.375rem 1.25rem;
		margin-top: 0.75rem;
		padding: 0.875rem 1rem;
		background: var(--surface);
		border: 1px solid var(--border);
		border-left: 3px solid var(--accent);
		border-radius: 0.375rem;
		font-size: 0.9375rem;
	}

	.chat-item dt {
		color: var(--text-muted);
	}

	.chat-item dd {
		font-family: var(--font-display);
	}

	/* Sections */

	.band {
		padding: 3rem 0;
		border-top: 1px solid var(--border);
	}

	.band-lede {
		max-width: 40rem;
		color: var(--text-muted);
	}

	.band-lede + p {
		margin-top: 1rem;
	}

	.split {
		display: grid;
		gap: 2rem;
	}

	@media (min-width: 900px) {
		.split {
			grid-template-columns: 1fr 1fr;
			gap: 4rem;
		}
	}

	.split p + p {
		margin-top: 1rem;
	}

	.split p {
		color: var(--text-muted);
	}

	.split .chat p {
		color: var(--text);
	}

	.parts {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr));
		gap: 1.5rem 2rem;
	}

	.parts li {
		padding-top: 1rem;
		border-top: 2px solid var(--accent);
	}

	.parts p {
		margin-top: 0.375rem;
		color: var(--text-muted);
	}

	.prompts-title {
		margin: 2rem 0 1rem;
	}

	.prompts {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}

	.prompts li {
		align-self: flex-start;
		padding: 0.625rem 0.875rem;
		background: var(--surface);
		border: 1px solid var(--border);
		border-radius: 0.75rem 0.75rem 0.75rem 0.25rem;
	}

	/* Keycaps, drawn like the logo's: a lighter top over a darker lip. */

	.keys {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
		margin-bottom: 1.5rem;
	}

	.key {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		padding: 0.625rem 1rem 0.875rem;
		font-family: var(--font-display);
		font-size: 0.9375rem;
		font-weight: 500;
		color: var(--logo-ink);
		background: var(--logo-cream);
		border-radius: 0.5rem;
		box-shadow: inset 0 -5px 0 var(--logo-cream-lip);
	}

	.key:last-child {
		background: var(--logo-amber);
		box-shadow: inset 0 -5px 0 var(--logo-amber-lip);
	}

	.audiences {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}

	.audiences li {
		display: grid;
		grid-template-columns: auto 6rem 1fr;
		align-items: center;
		gap: 0.75rem;
		padding: 0.75rem 1rem;
		border: 1px solid var(--border);
		border-radius: 0.5rem;
	}

	.audiences li :global(svg),
	.audience-label {
		color: var(--tone);
	}

	.audience-label {
		font-weight: 600;
	}

	.audience-detail {
		color: var(--text-muted);
	}

	.details {
		width: 100%;
		height: auto;
		margin-top: 2rem;
		border-radius: 0.75rem;
	}

	@media (max-width: 767px) {
		.details {
			max-width: 22.375rem;
		}
	}

	/* Closing */

	.closing {
		margin-top: 1rem;
		padding: 3rem 1.5rem;
		text-align: center;
		background: var(--bg-raised);
		border: 1px solid var(--border);
		border-radius: 0.75rem;
	}

	.closing p {
		color: var(--text-muted);
		margin-bottom: 1.5rem;
	}

	.closing .closing-note {
		margin: 1.5rem 0 0;
		font-size: 0.875rem;
	}
</style>
