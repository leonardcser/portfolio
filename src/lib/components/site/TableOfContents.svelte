<script lang="ts">
  import type { TOCItem } from '#lib/types.ts';
  import { cn } from '#lib/utils.ts';
  import { onMount } from 'svelte';
  import { slide } from 'svelte/transition';
  import { prefersReducedMotion } from 'svelte/motion';

  interface Props {
    items: TOCItem[];
    /** Show every subsection instead of only those of the active section */
    expanded?: boolean;
    /** Called after a link is followed, e.g. to close a disclosure */
    onnavigate?: () => void;
    class?: string;
  }

  let { items, expanded = false, onnavigate, class: className }: Props = $props();

  let activeId = $state('');

  /** Set while a clicked link scrolls into view; the scroll spy waits until it settles. */
  let followTimer: ReturnType<typeof setTimeout> | undefined;
  const SETTLE_MS = 150;

  const activeSectionId = $derived(
    items.find(
      (item) => item.id === activeId || item.subsections?.some((sub) => sub.id === activeId)
    )?.id ?? ''
  );

  const orderedIds = $derived(
    items.flatMap((item) => [item.id, ...(item.subsections?.map((sub) => sub.id) ?? [])])
  );

  onMount(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      if (followTimer) return;
      const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      const line = offset + 8;
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;

      let current = '';
      for (const id of orderedIds) {
        const el = document.getElementById(id);
        if (!el || el.offsetParent === null) continue;
        if (atBottom || el.getBoundingClientRect().top <= line) current = id;
        else break;
      }
      activeId = current;
    };

    const schedule = () => {
      if (followTimer) {
        clearTimeout(followTimer);
        followTimer = setTimeout(settle, SETTLE_MS);
        return;
      }
      if (!frame) frame = requestAnimationFrame(update);
    };

    const settle = () => {
      followTimer = undefined;
      update();
    };
    settleFollow = settle;

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    update();

    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(followTimer);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  });

  // Re-evaluate when the item list changes (e.g. filtering on /projects)
  $effect(() => {
    void orderedIds;
    window.dispatchEvent(new Event('scroll'));
  });

  let settleFollow = () => {};

  function follow(event: MouseEvent, id: string) {
    const el = document.getElementById(id);
    if (!el) return;
    event.preventDefault();
    el.scrollIntoView({
      block: 'start',
      behavior: prefersReducedMotion.current ? 'auto' : 'smooth',
    });
    history.replaceState(history.state, '', `#${id}`);
    activeId = id;
    clearTimeout(followTimer);
    followTimer = setTimeout(settleFollow, SETTLE_MS);
    onnavigate?.();
  }
</script>

{#snippet link(id: string, label: string, depth: 0 | 1)}
  {@const active = activeId === id}
  <a
    href="#{id}"
    onclick={(e) => follow(e, id)}
    aria-current={active ? 'location' : undefined}
    class={cn(
      'relative -ms-px block border-s py-1 leading-snug transition-colors',
      depth === 0 ? 'ps-3' : 'ps-6',
      active
        ? 'border-primary font-medium text-primary'
        : 'border-transparent text-muted hover:border-muted hover:text-primary'
    )}
  >
    {label}
  </a>
{/snippet}

<nav aria-label="On this page" class={cn('text-sm', className)}>
  <ul class="border-s border-border">
    {#each items as section (section.id)}
      <li>
        {@render link(section.id, section.label, 0)}
        {#if section.subsections?.length && (expanded || activeSectionId === section.id)}
          <ul transition:slide={{ duration: prefersReducedMotion.current ? 0 : 180 }}>
            {#each section.subsections as subsection (subsection.id)}
              <li>{@render link(subsection.id, subsection.label, 1)}</li>
            {/each}
          </ul>
        {/if}
      </li>
    {/each}
  </ul>
</nav>
