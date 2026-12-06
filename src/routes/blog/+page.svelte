<script lang="ts">
  import Layout from '#lib/components/site/Layout.svelte';
  import Block from '#lib/components/ui/Block.svelte';
  import BlogItem from '#lib/components/site/BlogItem.svelte';
  import { Icon } from 'svelte-icons-pack';
  import { FiRss } from 'svelte-icons-pack/fi';
  import { SITE_URL, SITE_NAME } from '#lib/constants.ts';

  let { data } = $props();

  import type { PostMeta } from '#lib/types.ts';

  const groupedByYear = $derived.by(() => {
    const groups: { year: number; posts: PostMeta[] }[] = [];
    for (const post of data.posts) {
      const year = new Date(post.date).getFullYear();
      const existing = groups.find((g) => g.year === year);
      if (existing) {
        existing.posts.push(post);
      } else {
        groups.push({ year, posts: [post] });
      }
    }
    return groups;
  });
</script>

<svelte:head>
  <title>Blog - {SITE_NAME}</title>
  <meta name="description" content="Thoughts on software engineering, design, and technology." />
  <link rel="canonical" href="{SITE_URL}/blog" />
  <meta property="og:type" content="website" />
  <meta property="og:title" content="Blog - {SITE_NAME}" />
  <meta
    property="og:description"
    content="Thoughts on software engineering, design, and technology."
  />
  <meta property="og:url" content="{SITE_URL}/blog" />
  <meta property="og:site_name" content={SITE_NAME} />
  <meta property="og:image" content="{SITE_URL}/og/blog.png" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Blog - {SITE_NAME}" />
  <meta
    name="twitter:description"
    content="Thoughts on software engineering, design, and technology."
  />
  <meta name="twitter:image" content="{SITE_URL}/og/blog.png" />
</svelte:head>

<Layout>
  <Block>
    <div class="flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1>Blog</h1>
        <p class="lead mb-0!">Thoughts on software engineering, design, and technology.</p>
      </div>
      <a
        href="/rss.xml"
        target="_blank"
        rel="noopener noreferrer"
        data-umami-event="blog-rss"
        class="not-prose inline-flex h-8 items-center gap-1.5 border border-border px-3 text-[0.8125rem] font-medium text-muted transition-colors hover:border-muted/60 hover:text-primary"
      >
        <Icon src={FiRss} size={13} />
        RSS
      </a>
    </div>
  </Block>

  <Block>
    {#if data.posts.length > 0}
      <div class="not-prose space-y-10">
        {#each groupedByYear as { year, posts } (year)}
          <section aria-labelledby="year-{year}">
            <h2
              id="year-{year}"
              class="mb-2 border-b border-border pb-2 font-sans text-sm font-semibold text-primary tabular-nums"
            >
              {year}
            </h2>
            <div>
              {#each posts as post (post.slug)}
                <BlogItem {post} />
              {/each}
            </div>
          </section>
        {/each}
      </div>
    {:else}
      <p class="text-muted">No posts yet.</p>
    {/if}
  </Block>
</Layout>
