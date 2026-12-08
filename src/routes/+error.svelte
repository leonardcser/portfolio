<script lang="ts">
  import { page } from '$app/state';
  import Layout from '#lib/components/site/Layout.svelte';
  import Block from '#lib/components/ui/Block.svelte';
  import { SITE_NAME } from '#lib/constants.ts';
  import { Icon } from 'svelte-icons-pack';
  import { FiArrowLeft } from 'svelte-icons-pack/fi';

  const notFound = $derived(page.status === 404);
  const title = $derived(notFound ? 'Page not found' : 'Something went wrong');
</script>

<svelte:head>
  <title>{title} - {SITE_NAME}</title>
  <meta name="robots" content="noindex" />
</svelte:head>

<Layout>
  <Block>
    <p class="not-prose text-sm font-medium text-muted tabular-nums">Error {page.status}</p>
    <h1 class="mt-2!">{title}</h1>
    <p class="max-w-measure">
      {#if notFound}
        There is nothing at <code>{page.url.pathname}</code>.
      {:else}
        {page.error?.message ?? 'The page failed to load.'} Try again in a moment.
      {/if}
    </p>

    <a
      href="/"
      class="group not-prose mt-6 inline-flex h-10 items-center gap-2 bg-primary px-4 text-sm font-medium text-card transition-colors hover:bg-accent"
      data-umami-event="error-home"
    >
      <Icon
        src={FiArrowLeft}
        size={15}
        className="transition-transform group-hover:-translate-x-0.5"
      />
      Back to home
    </a>
  </Block>
</Layout>
