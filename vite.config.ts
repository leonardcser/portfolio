import { mdsvex } from 'mdsvex';
import { external_links } from '@mdsvex/plugin-external-links';
import adapter from '@sveltejs/adapter-static';
import tailwindcss from '@tailwindcss/vite';
import { enhancedImages } from '@sveltejs/enhanced-img';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import { highlight } from './src/lib/code-block/highlight.ts';

export default defineConfig({
  plugins: [
    tailwindcss(),
    enhancedImages(),
    mdsvex({
      extensions: ['.md'],
      heading_ids: true,
      smart_punctuation: true,
      plugins: [external_links({ target: '_blank' })],
      highlight,
    }),
    sveltekit({
      // Unknown URLs get this page, which renders the site's error page in the browser.
      adapter: adapter({ fallback: '404.html' }),
      // Styles ship inside each page, so the first paint does not wait on a stylesheet request.
      inlineStyleThreshold: Infinity,
      prerender: {
        handleUnseenRoutes: 'ignore',
      },
    }),
  ],
});
