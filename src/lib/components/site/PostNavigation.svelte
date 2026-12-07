<script lang="ts">
  import type { PostMeta } from '#lib/types.ts';
  import { cn } from '#lib/utils.ts';

  interface Props {
    prev: PostMeta | null;
    next: PostMeta | null;
  }

  const { prev, next }: Props = $props();
</script>

{#snippet card(post: PostMeta, direction: 'prev' | 'next')}
  <a
    href="/blog/{post.slug}"
    rel={direction}
    class={cn(
      'group flex flex-col gap-1 border border-border p-4 transition-colors hover:border-muted/60',
      direction === 'next' && 'sm:col-start-2 sm:items-end sm:text-right'
    )}
  >
    <span class="text-xs font-medium text-muted">
      {direction === 'prev' ? '← Previous' : 'Next →'}
    </span>
    <span class="text-base leading-snug font-semibold text-primary group-hover:text-accent">
      {post.title}
    </span>
  </a>
{/snippet}

{#if prev || next}
  <nav aria-label="More posts" class="mt-6 grid gap-3 sm:grid-cols-2">
    {#if prev}{@render card(prev, 'prev')}{/if}
    {#if next}{@render card(next, 'next')}{/if}
  </nav>
{/if}
