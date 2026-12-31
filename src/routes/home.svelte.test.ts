import { page } from 'vitest/browser';
import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import { DISCOVER_URL, EXAMPLE_COLLECTION_URL, MCP_URL } from '#lib/links.js';
import HomePage from './+page.svelte';

describe('landing page', () => {
	it('says what mykeebs is', async () => {
		await render(HomePage);

		await expect
			.element(page.getByRole('heading', { level: 1 }))
			.toHaveTextContent('Track your keyboards from group buy to finished build.');
		expect(document.title).toBe('mykeebs: track your keyboards from group buy to finished build');
		expect(document.querySelector('meta[name="description"]')?.getAttribute('content')).toBe(
			"Keep your keyboards, switches, keycaps and spare parts in one place, and see what's free for the next board. Update it in the app, or just ask your AI assistant."
		);
		await expect.element(page.getByText(/see what's free for the next/)).toBeVisible();
		await expect
			.element(page.getByText("It's free, and all you need is a Discord account."))
			.toBeVisible();
	});

	it('sends both sign-in links straight to sign-in', async () => {
		await render(HomePage);
		const signIn = page.getByRole('link', { name: 'Sign in or create an account' });

		await expect.element(signIn.first()).toBeVisible();
		expect(signIn.all()).toHaveLength(2);
		for (const link of signIn.all()) {
			await expect.element(link).toHaveAttribute('href', 'https://mykeebs.info/sign-in');
		}
	});

	it('shows a real build and its details in the app', async () => {
		await render(HomePage);

		for (const name of [/^A 60% keyboard/, /^A public build in mykeebs/]) {
			const image = page.getByRole('img', { name });
			await expect.element(image).toHaveAttribute('width');
			await expect.element(image).toHaveAttribute('height');
			const element = image.element() as HTMLImageElement;
			expect(new URL(element.src).origin).toBe(location.origin);
			element.loading = 'eager';
			await element.decode();
			expect(element.naturalWidth).toBeGreaterThan(0);
		}
	});

	it('leads with connecting an AI assistant', async () => {
		await render(HomePage);

		await expect
			.element(page.getByRole('link', { name: 'Connect your AI assistant' }))
			.toHaveAttribute('href', '/help/mcp');
		await expect
			.element(page.getByRole('link', { name: 'Set up your assistant' }))
			.toHaveAttribute('href', '/help/mcp');
	});

	it('leaves the setup steps to the guide', async () => {
		await render(HomePage);

		await expect.element(page.getByRole('heading', { name: 'Or just ask' })).toBeVisible();
		expect(page.getByText(MCP_URL).all()).toHaveLength(0);
	});

	it('names everything you can track', async () => {
		await render(HomePage);

		const track = page.getByRole('region', { name: 'What goes into a build' });
		await expect.element(track.getByRole('img', { name: /^A public build/ })).toBeVisible();
		for (const part of [
			/its plate and PCB/,
			/how many switches you have/,
			/how you modded them/,
			/keycap set/,
			/Artisans and deskmats/,
			/domes, sliders, housings and springs/
		]) {
			await expect.element(track.getByText(part)).toBeVisible();
		}
	});

	it("suggests asking what's free and what's on its way", async () => {
		await render(HomePage);

		await expect.element(page.getByText('What do I have free for a new build?')).toBeVisible();
		await expect
			.element(page.getByText("What's still on its way, and when is it due?"))
			.toBeVisible();
		await expect
			.element(page.getByText(/note when a group buy is expected to arrive/))
			.toBeVisible();
	});

	it('shows the order statuses in order', async () => {
		await render(HomePage);
		const keys = page
			.getByRole('list', { name: 'From planned to delivered' })
			.getByRole('listitem');

		await expect.element(keys.first()).toBeVisible();
		expect(keys.all().map((key) => key.element().textContent?.trim())).toEqual([
			'Planned',
			'Ordered',
			'Shipped',
			'Delivered'
		]);
	});

	it('mentions sharing links to public builds and items', async () => {
		await render(HomePage);

		await expect
			.element(page.getByText(/Share a link to your public builds and items/))
			.toBeVisible();
	});

	it('offers one real collection to look through, and Discover after it', async () => {
		await render(HomePage);
		const section = page.getByRole('region', { name: 'See a real collection' });

		await expect
			.element(section.getByRole('link', { name: "Browse rogue.serenity's builds" }))
			.toHaveAttribute('href', EXAMPLE_COLLECTION_URL);
		await expect
			.element(section.getByRole('link', { name: 'Discover' }))
			.toHaveAttribute('href', DISCOVER_URL);
		expect(page.getByText(/others are building|other builders/).all()).toHaveLength(0);
	});

	it('links the AI statement', async () => {
		await render(HomePage);

		await expect
			.element(page.getByRole('link', { name: 'How AI is used' }))
			.toHaveAttribute('href', '/about/ai');
	});
});
