<script lang="ts">
  import Layout from '#lib/components/site/Layout.svelte';
  import Block from '#lib/components/ui/Block.svelte';
  import Tag from '#lib/components/ui/Tag.svelte';
  import PostNavigation from '#lib/components/site/PostNavigation.svelte';
  import TableOfContents from '#lib/components/site/TableOfContents.svelte';
  import { Icon } from 'svelte-icons-pack';
  import { FiChevronDown, FiArrowLeft } from 'svelte-icons-pack/fi';
  import { SITE_URL, SITE_NAME } from '#lib/constants.ts';

  let { data } = $props();

  let tocOpen = $state(false);

  const title = $derived(data.meta?.title || 'Blog Post');
  const description = $derived(data.meta?.description || '');
  const tocItems = $derived(data.tocItems || []);
  const canonicalUrl = $derived(`${SITE_URL}/blog/${data.slug}`);
  const isoDate = $derived(data.meta?.date ? new Date(data.meta.date).toISOString() : '');
  const fullTitle = $derived(`${title} - ${SITE_NAME}`);

  const formattedDate = $derived(
    data.meta?.date
      ? new Date(data.meta.date).toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        })
      : ''
  );
</script>

<svelte:head>
  <title>{fullTitle}</title>
  <meta name="description" content={description} />
  <link rel="canonical" href={canonicalUrl} />
  <meta property="og:type" content="article" />
  <meta property="og:title" content={fullTitle} />
  <meta property="og:description" content={description} />
  <meta property="og:url" content={canonicalUrl} />
  <meta property="og:site_name" content={SITE_NAME} />
  {#if isoDate}
    <meta property="article:published_time" content={isoDate} />
  {/if}
  {#if data.meta?.tags?.length}
    {#each data.meta.tags as tag (tag)}
      <meta property="article:tag" content={tag} />
    {/each}
  {/if}
  <meta property="og:image" content="{SITE_URL}/og/blog/{data.slug}.png" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content={fullTitle} />
  <meta name="twitter:description" content={description} />
  <meta name="twitter:image" content="{SITE_URL}/og/blog/{data.slug}.png" />
  <!-- eslint-disable-next-line svelte/no-at-html-tags -->
  {@html `<${'script'} type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        headline: title,
        description,
        datePublished: isoDate,
        author: { '@type': 'Person', name: SITE_NAME, url: SITE_URL },
        url: canonicalUrl,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
          { '@type': 'ListItem', position: 3, name: title, item: canonicalUrl },
        ],
      },
    ],
  }).replace(/</g, '\\u003c')}</${'script'}>`}
</svelte:head>

<Layout {tocItems}>
  <Block>
    <article>
      <header class="not-prose mb-10 max-w-measure sm:mb-12">
        <a
          href="/blog"
          class="group mb-8 inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-primary"
        >
          <Icon
            src={FiArrowLeft}
            size={14}
            className="transition-transform group-hover:-translate-x-0.5"
          />
          Blog
        </a>
        <h1 class="page-title">{title}</h1>
        {#if description}
          <p class="mt-4 text-lg leading-relaxed text-muted">{description}</p>
        {/if}
        <div class="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted">
          {#if formattedDate}
            <time datetime={data.meta?.date}>{formattedDate}</time>
            <span aria-hidden="true">&middot;</span>
          {/if}
          <span>{data.readingMinutes} min read</span>
          {#if data.meta?.tags?.length}
            <span aria-hidden="true">&middot;</span>
            <ul class="flex flex-wrap gap-1.5">
              {#each data.meta.tags as tag (tag)}
                <li><Tag {tag} /></li>
              {/each}
            </ul>
          {/if}
        </div>
      </header>

      {#if tocItems.length}
        <details
          bind:open={tocOpen}
          class="not-prose group mb-10 max-w-measure border border-border bg-background/60 lg:hidden"
        >
          <summary
            class="flex cursor-pointer list-none items-center justify-between px-4 py-3 text-sm font-medium text-primary [&::-webkit-details-marker]:hidden"
          >
            On this page
            <Icon
              src={FiChevronDown}
              size={16}
              className="text-muted transition-transform group-open:rotate-180"
            />
          </summary>
          <div class="border-t border-border px-4 py-3">
            <TableOfContents items={tocItems} expanded onnavigate={() => (tocOpen = false)} />
          </div>
        </details>
      {/if}

      <div class="article-prose prose max-w-none">
        {#if data.content}
          <data.content />
        {/if}
      </div>

      <footer class="not-prose mt-16 max-w-measure">
        <p
          class="border border-border bg-background/60 px-5 py-4 text-sm leading-relaxed text-muted"
        >
          <strong class="font-semibold text-primary">A note:</strong> I put real thought into these posts.
          Every word here comes from the human me. Thanks for reading.
        </p>
        <PostNavigation prev={data.prev} next={data.next} />
      </footer>
    </article>
  </Block>
</Layout>
