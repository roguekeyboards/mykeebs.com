<!--
  Describes what mykeebs-api's MCP tools can do, so it has to change when they do.
-->
<script lang="ts">
	import CodeBlock from '#lib/components/CodeBlock.svelte';
	import PageMeta from '#lib/components/PageMeta.svelte';
	import { APP_URL, IMAGE_UPLOAD_HOST, MCP_URL } from '#lib/links.js';
</script>

<PageMeta
	title="Using mykeebs with an AI assistant · mykeebs"
	description="Connect Claude, or any other assistant that supports MCP, to your mykeebs collection."
/>

<article class="doc">
	<h1>Using mykeebs with an AI assistant</h1>
	<p class="doc-lede">
		Connect Claude, or any other assistant that supports MCP, to your mykeebs collection and manage
		it by just asking.
	</p>

	<h2>What it does</h2>
	<p>
		mykeebs has an MCP server. MCP (Model Context Protocol) is a standard way for an AI assistant to
		use outside services. Once connected, your assistant can do almost anything the
		<a href={APP_URL} rel="external">mykeebs app</a> can:
	</p>
	<ul>
		<li>
			<strong>Your collection.</strong> Add, change and remove keyboards (with their plates and PCBs),
			switches, keycap sets (with their kits), artisans and deskmats. Keep track of EC (electro-capacitive,
			Topre-style) parts too: domes, sliders, housings, springs and silencing rings, each bought on its
			own. Add and remove their photos.
		</li>
		<li>
			<strong>Purchases.</strong> Record where you bought each thing, what you paid, and when it was ordered,
			shipped and delivered, or when a group buy is expected to arrive. A switch or EC part can have more
			than one purchase, such as a restock or a second order.
		</li>
		<li>
			<strong>Mods.</strong> Record how you modded your switches: films, stems, springs and lube. If you
			only modded some of a batch, split those off into a switch of their own, and what you paid is divided
			between them.
		</li>
		<li>
			<strong>Builds.</strong> Put a keyboard together with its switches or EC parts, keycaps and artisans,
			and find what's free for the next one: switches and keycap sets that have arrived and aren't on
			a keyboard's current build.
		</li>
		<li>
			<strong>Your profile.</strong> Set up and edit your username, bio, links, avatar and price preferences.
		</li>
		<li>
			<strong>Other builders.</strong> Look through other people's public collections and the profile
			directory.
		</li>
	</ul>
	<p>
		It acts as you: it can see and change only what you could, and other people see only what you've
		made visible to them.
	</p>

	<h2>What you need</h2>
	<ul>
		<li>A Discord account. You sign in to mykeebs with Discord.</li>
		<li>
			An AI assistant that can connect to a remote MCP server, such as Claude (on the web, desktop
			or mobile) or Claude Code.
		</li>
	</ul>
	<p>The mykeebs MCP server address is:</p>
	<CodeBlock code={MCP_URL} />

	<h2>Setting it up</h2>

	<h3>Claude (web, desktop and mobile)</h3>
	<ol>
		<li>Open <strong>Settings</strong>, then <strong>Connectors</strong>.</li>
		<li>Choose <strong>Add custom connector</strong>.</li>
		<li>
			Name it <code>mykeebs</code> and paste the server address above as its URL. Leave the advanced settings
			empty.
		</li>
		<li>Choose <strong>Connect</strong> and sign in (see below).</li>
	</ol>
	<p>Connectors you add on the web also show up in the desktop and mobile apps.</p>

	<h3>Claude Code</h3>
	<p>Run:</p>
	<CodeBlock code="claude mcp add --transport http mykeebs {MCP_URL}" shell />
	<p>
		Then start Claude Code, type <code>/mcp</code>, pick <strong>mykeebs</strong> and choose
		<strong>Authenticate</strong>.
	</p>

	<h3>Other assistants</h3>
	<p>
		Add a remote MCP server with the address above. It uses the Streamable HTTP transport and signs
		you in with OAuth, and your assistant registers itself automatically, so you don't need a client
		ID or an API key. If your assistant asks for one anyway, it can't connect to mykeebs yet.
	</p>

	<h2>Signing in</h2>
	<p>
		When you connect, your assistant opens a mykeebs sign-in page in your browser. Sign in with
		Discord, then allow the assistant to access your mykeebs account. Then you're sent back to your
		assistant, ready to go.
	</p>
	<p>
		New to mykeebs? Signing in creates your account. Then ask your assistant to create your profile
		and pick a username, or set it up in the <a href={APP_URL} rel="external">mykeebs app</a>.
	</p>

	<h2>Things to try</h2>
	<ul>
		<li>"Add my Gateron Oil Kings to mykeebs. I bought 90 of them from KBDfans for $40."</li>
		<li>"I bought another 90 Oil Kings from KBDfans for $36."</li>
		<li>
			"I lubed 70 of my Oil Kings with Krytox 205g0 and filmed them with Deskeys films. Split them
			off."
		</li>
		<li>
			"Make a build from my Mode Envoy, the modded Oil Kings and GMK Olivia, and make it public."
		</li>
		<li>"Add my Dwarf Factory artisan in the Olivia colorway and put it on the Envoy build."</li>
		<li>
			"I bought 110 45g Deskeys domes for $35. Make an EC build of my HHKB with them and my Topre
			sliders."
		</li>
		<li>"Add my Omnitype deskpad, 900 by 400mm, and note that it goes with GMK Olivia."</li>
		<li>"I joined the GMK Botanical group buy for $140. It's expected next June."</li>
		<li>"What's still on its way, and when is it due?"</li>
		<li>"Which of my switches have at least 70 free for a new build?"</li>
		<li>"How much have I spent on keycaps this year?"</li>
		<li>"Show me the public builds in jane's collection."</li>
		<li>"Hide my prices from other people."</li>
	</ul>
	<p>
		Some fields only take values from a fixed list, such as vendors, switch types and keyboard
		sizes. Your assistant can look these up, so you can just describe things in your own words. If
		something you need is missing from a list, let us know at
		<a href="mailto:support@mykeebs.com">support@mykeebs.com</a>.
	</p>

	<h2>Good to know</h2>
	<p>
		<strong>Who can see what.</strong> Everything in your collection, and every build, is public (anyone),
		visible to signed-in mykeebs users only, or private (just you). Prices you paid are shown to others
		only if your profile allows it.
	</p>
	<p>
		<strong>Photos.</strong> Give your assistant a photo, or a link to one, and it uploads it for you.
		Every photo is checked automatically, and isn't shown to anyone, you included, until it passes. A
		keyboard, build or deskmat can have up to 10 photos; a switch, EC part, keycap kit, artisan and profile
		have one each.
	</p>
	<p>
		Photos must be WebP, at most 2560 pixels on their longest side and at most 1.5 MB. If yours
		isn't, your assistant converts it first, which needs one of these tools on your computer (it may
		offer to install one). You can also run them yourself:
	</p>
	<ul class="tools">
		<li>
			<a href="https://www.libvips.org/install.html">libvips</a>: fast, and reads iPhone HEIC
			photos.
			<CodeBlock
				code="vipsthumbnail photo.jpg --size '2560x2560>' -o 'photo.webp[Q=82,keep=none]'"
				shell
			/>
		</li>
		<li>
			<a href="https://imagemagick.org/script/download.php">ImageMagick</a>: widely available.
			<CodeBlock
				code="magick photo.jpg -auto-orient -resize '2560x2560>' -quality 82 -strip photo.webp"
				shell
			/>
		</li>
	</ul>
	<p>
		<strong>Photos from Claude in the cloud.</strong> Chats in Claude on the web, desktop and mobile,
		and Claude Code's cloud sessions, upload photos from Anthropic's servers rather than your device.
		Those only reach addresses you've allowed, so the upload can fail with a "host not allowed" error
		even though the item itself is saved. Claude Code on your own computer isn't affected. Chats and Claude
		Code each keep their own list, so allow our photo storage in the one you use (or both). It only needs
		doing once, and applies on every device:
	</p>
	<CodeBlock code={IMAGE_UPLOAD_HOST} />
	<p>For chats in Claude:</p>
	<ol>
		<li>
			On <a href="https://claude.ai" rel="external">claude.ai</a>, open <strong>Settings</strong>,
			then <strong>Capabilities</strong>.
		</li>
		<li>
			Under <strong>Create and edit files</strong>, turn on
			<strong>Use the internet while making files</strong>.
		</li>
		<li>
			Next to <strong>Allowed websites</strong>, choose <strong>Manage</strong>, add the address
			above, and then open a new chat.
		</li>
	</ol>
	<p>For Claude Code's cloud sessions:</p>
	<ol>
		<li>
			On <a href="https://claude.ai" rel="external">claude.ai</a>, open <strong>Settings</strong>,
			then <strong>Code</strong>, and under <strong>Cloud environments</strong> open
			<strong>Default</strong> (or the environment you use).
		</li>
		<li>
			Open <strong>Network access</strong>, leave it on <strong>Limited</strong> with package
			managers allowed, and add the address above to <strong>Allowed domains</strong>.
		</li>
		<li>
			Save your changes (choose <strong>Done</strong> and then
			<strong>Save changes</strong>) and start a new chat. Chats that are already open keep the old
			settings.
		</li>
	</ol>
	<p>
		On a Team or Enterprise plan, an owner may have to allow it for you. Until then, you can add
		photos in the <a href={APP_URL} rel="external">mykeebs app</a>.
	</p>
	<p>
		<strong>Deleting.</strong> Your assistant can delete things, including your whole account, and deleted
		items can't be brought back. If a build still uses something you delete, deleting it fails unless
		you also delete the builds that use it. Most assistants ask before using a tool; read what it's about
		to do before you allow anything that deletes.
	</p>
	<p>
		<strong>Updates.</strong> When mykeebs changes what your assistant can do, an assistant that was
		already connected may keep using the old version and start getting errors. Reconnecting fixes
		it. In Claude, open <strong>Settings</strong>, then <strong>Connectors</strong>, and disconnect
		and reconnect mykeebs. In Claude Code, type <code>/mcp</code>, pick <strong>mykeebs</strong>
		and choose <strong>Reconnect</strong>. In other assistants, remove the server and add it again.
	</p>
	<p>
		<strong>Mistakes.</strong> AI assistants can misread what you meant. Check what was saved, especially
		prices and dates, and that earlier purchases are still there after you add one.
	</p>

	<h2>Disconnecting</h2>
	<p>
		Remove the connector in your assistant's settings. This stops your assistant using your account;
		your collection stays on mykeebs. In Claude Code, run:
	</p>
	<CodeBlock code="claude mcp remove mykeebs" shell />

	<h2>Need help?</h2>
	<p>Email <a href="mailto:support@mykeebs.com">support@mykeebs.com</a>.</p>
</article>

<style>
	.tools li {
		margin-bottom: 1rem;
	}
</style>
