<script lang="ts">
  import Layout from '#lib/components/site/Layout.svelte';
  import Block from '#lib/components/ui/Block.svelte';
  import BlogItem from '#lib/components/site/BlogItem.svelte';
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
    <h1>Blog</h1>
    <p>
      Thoughts on software engineering, design, and technology. Follow along with
      <a href="/rss.xml" data-umami-event="blog-rss">RSS</a>.
    </p>

    {#if data.posts.length > 0}
      <div class="not-prose mt-10 space-y-8">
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
