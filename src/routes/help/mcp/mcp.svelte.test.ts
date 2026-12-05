import { page } from 'vitest/browser';
import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import McpGuide from './+page.svelte';

describe('MCP guide', () => {
	it('titles the page', async () => {
		await render(McpGuide);

		await expect
			.element(page.getByRole('heading', { level: 1 }))
			.toHaveTextContent('Using mykeebs with an AI assistant');
		expect(document.title).toBe('Using mykeebs with an AI assistant · mykeebs');
	});

	it("gives prod's MCP server address", async () => {
		await render(McpGuide);

		await expect
			.element(page.getByText('https://api.mykeebs.info/mcp', { exact: true }))
			.toBeVisible();
	});

	it('gives the Claude Code commands against that address', async () => {
		await render(McpGuide);

		await expect
			.element(
				page.getByText('claude mcp add --transport http mykeebs https://api.mykeebs.info/mcp', {
					exact: true
				})
			)
			.toBeVisible();
		await expect
			.element(page.getByText('claude mcp remove mykeebs', { exact: true }))
			.toBeVisible();
	});

	it('offers a copy button on every code block', async () => {
		await render(McpGuide);

		await expect.element(page.getByRole('button', { name: 'Copy' }).first()).toBeVisible();
		expect(page.getByRole('button', { name: 'Copy' }).all()).toHaveLength(
			document.querySelectorAll('pre').length
		);
	});

	it('keeps the image conversion commands intact', async () => {
		await render(McpGuide);

		await expect
			.element(
				page.getByText(
					"vipsthumbnail photo.jpg --size '2560x2560>' -o 'photo.webp[Q=82,keep=none]'",
					{ exact: true }
				)
			)
			.toBeVisible();
	});

	it('says how to allow photo uploads from Claude chats and Claude Code cloud sessions', async () => {
		await render(McpGuide);

		await expect
			.element(
				page.getByText('mykeebs-images-416860882648-mykeebs-api-prod.s3.us-east-2.amazonaws.com', {
					exact: true
				})
			)
			.toBeVisible();
		await expect.element(page.getByText(/Photos from Claude in the cloud\./)).toBeVisible();
		await expect
			.element(page.getByText(/Claude Code on your own computer isn't affected/))
			.toBeVisible();
		await expect
			.element(page.getByText(/Chats and Claude\s+Code each keep their own list/))
			.toBeVisible();
		await expect
			.element(page.getByText('Use the internet while making files', { exact: true }))
			.toBeVisible();
		await expect.element(page.getByText('Allowed websites', { exact: true })).toBeVisible();
		await expect.element(page.getByText('Allowed domains', { exact: true })).toBeVisible();
		await expect.element(page.getByText(/start a new chat/)).toBeVisible();
	});

	it('covers EC parts and EC builds', async () => {
		await render(McpGuide);

		await expect
			.element(page.getByText(/domes, sliders, housings, springs\s+and silencing rings/))
			.toBeVisible();
		await expect.element(page.getByText(/Make an EC build/)).toBeVisible();
		await expect
			.element(
				page.getByText(/keyboard, switch, EC part, keycap set, deskmat and build is\s+public/)
			)
			.toBeVisible();
		await expect
			.element(page.getByText(/a switch, EC part, keycap kit and profile have one each/))
			.toBeVisible();
		await expect
			.element(page.getByText(/keyboard, switch, EC part or keycap set, deleting\s+it fails/))
			.toBeVisible();
	});

	it('covers repeat purchases of switches and EC parts', async () => {
		await render(McpGuide);

		await expect
			.element(page.getByText(/more than one purchase of the same switch or EC part/))
			.toBeVisible();
		await expect
			.element(page.getByText('"I bought another 90 Oil Kings from KBDfans for $36."'))
			.toBeVisible();
	});

	it('covers deskmats', async () => {
		await render(McpGuide);

		await expect
			.element(page.getByText(/keycap sets \(with\s+their kits\), deskmats and builds/))
			.toBeVisible();
		await expect
			.element(
				page.getByText(
					'"Add my Omnitype deskpad, 900 by 400mm, and note that it goes with GMK Olivia."'
				)
			)
			.toBeVisible();
	});

	it('says how to reconnect after the tools change', async () => {
		await render(McpGuide);

		await expect.element(page.getByText(/Reconnecting fixes\s+it/)).toBeVisible();
		await expect
			.element(
				page.getByText(
					/In Claude, open Settings, then Connectors, and disconnect\s+and reconnect mykeebs/
				)
			)
			.toBeVisible();
		await expect
			.element(page.getByText(/In Claude Code, type \/mcp, pick mykeebs\s+and choose Reconnect/))
			.toBeVisible();
		await expect
			.element(page.getByText(/earlier purchases are still there after you add one/))
			.toBeVisible();
	});

	it('links the app', async () => {
		await render(McpGuide);

		await expect
			.element(page.getByRole('link', { name: 'mykeebs app' }).first())
			.toHaveAttribute('href', 'https://mykeebs.info');
	});
});
