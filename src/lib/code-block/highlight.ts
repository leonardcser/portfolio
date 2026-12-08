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

const icon = (paths: string, className: string) =>
  `<svg class="${className}" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;

const copyIcon = icon(
  '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
  'code-block-icon-copy'
);
const checkIcon = icon('<path d="M20 6 9 17l-5-5"/>', 'code-block-icon-check');

/**
 * A fenced code block as highlighted HTML under a header with its language
 * and a copy button. `copyCode` in `./copy.ts` makes the button work.
 */
export function highlight(code: string, { lang, inline }: { lang: string; inline: boolean }) {
  if (inline) return null;
  const language = lang || 'text';
  const html = highlighter.codeToHtml(code, {
    lang: language,
    themes: { light: 'github-light', dark: 'github-dark' },
    // Browsers make a scrolling block keyboard-focusable on their own, and text blocks wrap.
    tabindex: false,
  });
  return `<div class="code-block" data-lang="${language}"><div class="code-block-header"><span>${language}</span><button type="button" class="code-block-copy" data-umami-event="copy-code">${copyIcon}${checkIcon}<span aria-live="polite">Copy</span></button></div>${html}</div>`;
}
