import { mdsvex } from 'mdsvex';
import { external_links } from '@mdsvex/plugin-external-links';
import adapter from '@sveltejs/adapter-static';
import tailwindcss from '@tailwindcss/vite';
import { enhancedImages } from '@sveltejs/enhanced-img';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import { createHighlighterCore } from 'shiki/core';
import { createJavaScriptRegexEngine } from 'shiki/engine/javascript';

const highlighter = await createHighlighterCore({
  themes: [import('@shikijs/themes/github-light'), import('@shikijs/themes/github-dark')],
  langs: [
    import('@shikijs/langs/http'),
    import('@shikijs/langs/json'),
    import('@shikijs/langs/bash'),
    import('@shikijs/langs/yaml'),
    import('@shikijs/langs/python'),
    import('@shikijs/langs/javascript'),
    import('@shikijs/langs/typescript'),
    import('@shikijs/langs/svelte'),
    import('@shikijs/langs/css'),
    import('@shikijs/langs/html'),
    import('@shikijs/langs/markdown'),
  ],
  engine: createJavaScriptRegexEngine({
    forgiving: true,
  }),
});

export default defineConfig({
  plugins: [
    tailwindcss(),
    enhancedImages(),
    mdsvex({
      extensions: ['.md'],
      heading_ids: true,
      smart_punctuation: true,
      plugins: [external_links({ target: '_blank' })],
      highlight: (code, { lang, inline }) =>
        inline
          ? null
          : highlighter.codeToHtml(code, {
              lang: lang || 'text',
              themes: {
                light: 'github-light',
                dark: 'github-dark',
              },
            }),
    }),
    sveltekit({
      // Unknown URLs get this page, which renders the site's error page in the browser.
      adapter: adapter({ fallback: '404.html' }),
      prerender: {
        handleUnseenRoutes: 'ignore',
      },
    }),
  ],
});
