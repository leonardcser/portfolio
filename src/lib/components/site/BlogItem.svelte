<script lang="ts">
  import type { PostMeta } from '#lib/types.ts';

  let { post }: { post: PostMeta } = $props();

  const date = $derived(
    new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  );
</script>

<a
  href="/blog/{post.slug}"
  class="group -mx-4 flex flex-col gap-1 px-4 py-3 transition-colors hover:bg-background sm:flex-row sm:gap-6"
>
  <time datetime={post.date} class="shrink-0 pt-0.5 text-sm text-muted tabular-nums sm:w-16">
    {date}
  </time>
  <div class="min-w-0">
    <h3
      class="text-lg leading-snug font-semibold text-primary transition-colors group-hover:text-accent"
    >
      {post.title}
    </h3>
    <p class="mt-1 max-w-measure text-[0.9375rem] leading-relaxed text-muted">{post.description}</p>
  </div>
</a>
