<script lang="ts">
  import type { TOCItem } from '#lib/types.ts';
  import { cn } from '#lib/utils.ts';
  import type { Snippet } from 'svelte';
  import TableOfContents from './TableOfContents.svelte';

  interface Props {
    /** Sections listed in the sticky side rail on large screens */
    tocItems?: TOCItem[];
    class?: string;
    children: Snippet;
  }

  let { tocItems = [], class: className, children }: Props = $props();
</script>

<main class="page-frame flex flex-1 flex-col border-border bg-card md:border-x">
  <div
    class={cn(
      'flex-1 page-inset py-10 sm:py-12 lg:py-16',
      tocItems.length && 'lg:grid lg:grid-cols-[var(--spacing-rail)_minmax(0,1fr)] lg:gap-x-14',
      className
    )}
  >
    {#if tocItems.length}
      <aside class="hidden lg:block">
        <div
          class="sticky top-[calc(var(--spacing-header)+2rem)] max-h-[calc(100svh-var(--spacing-header)-4rem)] overflow-y-auto pb-4"
        >
          <p class="mb-3 text-sm font-medium text-primary">On this page</p>
          <TableOfContents items={tocItems} />
        </div>
      </aside>
    {/if}
    <div class="flex min-w-0 flex-col items-start">
      {@render children()}
    </div>
  </div>
</main>
