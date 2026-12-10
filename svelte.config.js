import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/**
 * Adapter static menghasilkan situs 100% statis untuk GitHub Pages.
 * Base path diambil dari env PAGES_BASE saat deploy (diisi nama repo),
 * sehingga situs jalan baik sebagai project site maupun di root.
 * @type {import('@sveltejs/kit').Config}
 */
const config = {
	preprocess: vitePreprocess(),
	kit: {
		adapter: adapter({
			pages: 'build',
			assets: 'build',
			fallback: '404.html',
			precompress: false,
			strict: false
		}),
		paths: {
			base: process.env.PAGES_BASE ?? ''
		},
		prerender: {
			entries: ['*']
		}
	}
};

export default config;
