import type { Component } from 'svelte';
import { describe, expect, it, vi } from 'vitest';
import { render } from 'vitest-browser-svelte';

const state = vi.hoisted(() => ({ page: { url: new URL('https://beta.mykeebs.com/') } }));
vi.mock('$app/state', () => state);

const modules = import.meta.glob<{ default: Component }>('./**/+page.svelte', { eager: true });
const pages = Object.entries(modules).map(([file, module]) => ({
	path: file.slice(1).replace(/\/\+page\.svelte$/, '') || '/',
	Page: module.default
}));

function meta(name: string) {
	const tags = document.head.querySelectorAll(`meta[property="${name}"], meta[name="${name}"]`);
	expect(tags, name).toHaveLength(1);
	return tags[0].getAttribute('content');
}

describe('link previews', () => {
	it('covers every page', () => {
		expect(pages.map(({ path }) => path).sort()).toEqual([
			'/',
			'/about/ai',
			'/contact',
			'/help/mcp',
			'/privacy',
			'/terms'
		]);
	});

	it.each(pages)('describes $path, at its prod address', async ({ path, Page }) => {
		state.page.url = new URL(path, 'https://beta.mykeebs.com');
		await render(Page);

		expect(document.title).toContain('mykeebs');
		expect(meta('description')).toBeTruthy();
		expect(meta('og:title')).toBe(document.title);
		expect(meta('og:description')).toBe(meta('description'));
		expect(meta('og:url')).toBe(`https://mykeebs.com${path}`);
		expect(meta('og:type')).toBe('website');
		expect(meta('og:site_name')).toBe('mykeebs');
		expect(meta('og:image')).toBe('https://mykeebs.com/link-preview.jpg');
		expect(meta('og:image:alt')).toBeTruthy();
		expect(meta('twitter:card')).toBe('summary_large_image');
	});

	it('gives the size the picture really is', async () => {
		await render(modules['./+page.svelte'].default);
		const image = new Image();
		image.src = new URL(meta('og:image')!).pathname;
		await image.decode();

		expect(String(image.naturalWidth)).toBe(meta('og:image:width'));
		expect(String(image.naturalHeight)).toBe(meta('og:image:height'));
	});
});
