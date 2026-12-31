import { page, userEvent } from 'vitest/browser';
import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import { createRawSnippet } from 'svelte';
import Layout from './+layout.svelte';

const content = createRawSnippet(() => ({ render: () => '<p>Page content</p>' }));

async function renderLayout() {
	await render(Layout, { children: content });
}

describe('root layout', () => {
	it('puts the page content inside the main landmark', async () => {
		await renderLayout();

		await expect.element(page.getByRole('main')).toHaveTextContent('Page content');
	});

	it('offers a skip link as the first stop, and it moves focus to the content', async () => {
		await renderLayout();
		const skip = page.getByRole('link', { name: 'Skip to content' });

		await userEvent.keyboard('{Tab}');
		await expect.element(skip).toHaveFocus();
		await userEvent.keyboard('{Enter}');

		await expect.element(page.getByRole('main')).toHaveFocus();
	});

	it('links the logo home', async () => {
		await renderLayout();

		await expect
			.element(page.getByRole('banner').getByRole('link', { name: 'mykeebs' }))
			.toHaveAttribute('href', '/');
	});

	it('sends the header app link straight to sign-in on prod', async () => {
		await renderLayout();

		await expect
			.element(page.getByRole('banner').getByRole('link', { name: 'Open the app' }))
			.toHaveAttribute('href', 'https://mykeebs.info/sign-in');
	});

	it('links the guides and contact page from the footer navigation', async () => {
		await renderLayout();
		const nav = page.getByRole('navigation', { name: 'Footer' });

		for (const [name, href] of [
			['Use with AI Assistants', '/help/mcp'],
			['How AI Is Used', '/about/ai'],
			['Contact', '/contact']
		]) {
			await expect.element(nav.getByRole('link', { name })).toHaveAttribute('href', href);
		}
	});

	it('leaves Home out of the footer, since the logo already goes home', async () => {
		await renderLayout();

		await expect
			.element(page.getByRole('contentinfo').getByRole('link', { name: 'Home' }))
			.not.toBeInTheDocument();
	});

	it('invites people to the Discord server on its own first row, above the links and the legal row', async () => {
		await renderLayout();
		const discord = page.getByRole('contentinfo').getByRole('link', { name: 'Join the Discord' });

		await expect.element(discord).toHaveAttribute('href', 'https://discord.gg/3xs65baqhd');
		const links = page.getByRole('navigation', { name: 'Footer' }).element();
		const legal = page.getByRole('navigation', { name: 'Legal' }).element();
		const box = discord.element().getBoundingClientRect();
		expect(links.getBoundingClientRect().top).toBeGreaterThan(box.bottom - 1);
		expect(legal.getBoundingClientRect().top).toBeGreaterThan(
			links.getBoundingClientRect().bottom - 1
		);
	});

	it('underlines the Rogue Keyboards credit link, which sits in running text', async () => {
		await renderLayout();
		const credit = page.getByRole('contentinfo').getByRole('link', { name: 'Rogue Keyboards LLC' });

		await expect.element(credit).toBeVisible();
		expect(getComputedStyle(credit.element()).textDecorationLine).toBe('underline');
	});

	it('credits Rogue Keyboards and links the legal pages in the bottom row', async () => {
		await renderLayout();
		const footer = page.getByRole('contentinfo');
		const legal = page.getByRole('navigation', { name: 'Legal' });

		await expect
			.element(footer.getByText(`© ${new Date().getFullYear()}`, { exact: false }))
			.toBeVisible();
		await expect
			.element(footer.getByRole('link', { name: 'Rogue Keyboards LLC' }))
			.toHaveAttribute('href', 'https://roguekeyboards.com');
		await expect
			.element(legal.getByRole('link', { name: 'Privacy' }))
			.toHaveAttribute('href', '/privacy');
		await expect
			.element(legal.getByRole('link', { name: 'Terms' }))
			.toHaveAttribute('href', '/terms');
	});
});
