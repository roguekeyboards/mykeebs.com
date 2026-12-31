<script lang="ts">
	import { resolve } from '$app/paths';
	import { ExternalLink } from '@lucide/svelte';
	import './layout.css';
	import favicon from '@roguekeyboards/mykeebs-brand/favicon.svg';
	import faviconIco from '@roguekeyboards/mykeebs-brand/favicon.ico';
	import appleTouchIcon from '@roguekeyboards/mykeebs-brand/apple-touch-icon.png';
	import logo from '@roguekeyboards/mykeebs-brand/logo-horizontal-on-dark.svg';
	import mark from '@roguekeyboards/mykeebs-brand/mark-on-dark.svg';
	import discordLogo from '#lib/assets/discord/Discord-Symbol-White.svg';
	import { DISCORD_URL, ROGUE_KEYBOARDS_URL, SIGN_IN_URL } from '#lib/links.js';

	let { children } = $props();
	// Prerendered with the build's year; hydration rewrites the text with the visitor's.
	const year = new Date().getFullYear();
</script>

<svelte:head>
	<link rel="icon" href={faviconIco} sizes="32x32" />
	<link rel="icon" href={favicon} type="image/svg+xml" />
	<link rel="apple-touch-icon" href={appleTouchIcon} />
</svelte:head>
<a href="#main" class="skip-link">Skip to content</a>
<header class="site-header">
	<a href={resolve('/')} class="site-brand">
		<img src={mark} alt="mykeebs" class="sm:hidden" />
		<img src={logo} alt="mykeebs" class="hidden sm:block" />
	</a>
	<a href={SIGN_IN_URL} rel="external" class="btn btn-accent">
		Open the app
		<ExternalLink class="h-4 w-4" aria-hidden="true" />
	</a>
</header>
<main id="main" tabindex="-1">
	{@render children()}
</main>
<footer class="site-footer">
	<a href={DISCORD_URL} rel="external" class="footer-discord">
		<img src={discordLogo} alt="" width="16" height="12" />
		Join the Discord
	</a>
	<nav aria-label="Footer" class="footer-links">
		<a href={resolve('/help/mcp')}>Use with AI Assistants</a>
		<a href={resolve('/about/ai')}>How AI Is Used</a>
		<a href={resolve('/contact')}>Contact</a>
	</nav>
	<div class="footer-legal">
		<p>© {year} <a href={ROGUE_KEYBOARDS_URL} rel="external">Rogue Keyboards LLC</a></p>
		<nav aria-label="Legal">
			<a href={resolve('/privacy')}>Privacy</a>
			<a href={resolve('/terms')}>Terms</a>
		</nav>
	</div>
</footer>
