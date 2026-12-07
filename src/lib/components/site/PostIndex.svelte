<script lang="ts">
  import type { PostMeta } from '#lib/types.ts';
  import { formatMonth } from '#lib/utils.ts';

  interface Props {
    posts: PostMeta[];
  }

  const { posts }: Props = $props();
</script>

<ol class="not-prose border-t border-border">
  {#each posts as post (post.slug)}
    <li class="border-b border-border">
      <a
        href="/blog/{post.slug}"
        class="group grid gap-x-6 gap-y-0.5 py-3 sm:grid-cols-[6rem_minmax(0,1fr)]"
      >
        <span class="pt-px text-sm text-muted tabular-nums">{formatMonth(post.date)}</span>
        <span>
          <span class="font-medium text-primary transition-colors group-hover:text-accent">
            {post.title}
          </span>
          <span class="mt-0.5 block text-[0.9375rem] text-muted">{post.description}</span>
        </span>
      </a>
    </li>
  {/each}
</ol>
