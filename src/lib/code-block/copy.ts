import type { Attachment } from 'svelte/attachments';

const FEEDBACK_MS = 1500;

/** Copies the code of a block when its copy button, rendered by `./highlight.ts`, is clicked. */
export const copyCode: Attachment<HTMLElement> = (node) => {
  const timers = new WeakMap<HTMLElement, ReturnType<typeof setTimeout>>();

  async function onclick(event: MouseEvent) {
    const button = (event.target as Element).closest<HTMLElement>('.code-block-copy');
    const code = button?.closest('.code-block')?.querySelector('pre')?.textContent;
    if (!button || code == null) return;

    await navigator.clipboard.writeText(code);
    const label = button.querySelector('span');
    button.dataset.copied = '';
    if (label) label.textContent = 'Copied';

    clearTimeout(timers.get(button));
    timers.set(
      button,
      setTimeout(() => {
        delete button.dataset.copied;
        if (label) label.textContent = 'Copy';
      }, FEEDBACK_MS)
    );
  }

  node.addEventListener('click', onclick);
  return () => node.removeEventListener('click', onclick);
};
