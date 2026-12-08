<script lang="ts">
  import Layout from '#lib/components/site/Layout.svelte';
  import Block from '#lib/components/ui/Block.svelte';
  import { SITE_URL, SITE_NAME } from '#lib/constants.ts';
  import SwissFlag from '#lib/components/site/SwissFlag.svelte';
  import ProjectGallery from '#lib/components/site/ProjectGallery.svelte';
  import ProjectAreas from '#lib/components/site/ProjectAreas.svelte';
  import DistinctionList from '#lib/components/site/DistinctionList.svelte';
  import PostIndex from '#lib/components/site/PostIndex.svelte';
  import Timeline from '#lib/components/site/Timeline.svelte';
  import Announcement from '#lib/components/site/Announcement.svelte';
  import { announcement, isAnnouncementActive } from '#lib/data/announcement.ts';
  import { getFeaturedProjects, computeFigureNumbers } from '#lib/data/projects.ts';
  import { distinctions } from '#lib/data/distinctions.ts';
  import { journey } from '#lib/data/journey.ts';
  import { links } from '#lib/data/nav.ts';
  import { formatMonth } from '#lib/utils.ts';

  const { data } = $props();

  const TAGLINE = 'I build fast, scalable systems and the tools around them.';
  const DESCRIPTION =
    'Leonard Cseres builds fast, scalable systems and the tools around them. Projects, writing and distinctions.';

  const featured = getFeaturedProjects();
  const figureNumbers = computeFigureNumbers(featured);

  const email = links.find((l) => l.href.startsWith('mailto:'))!;

  /** Current facts only; history lives in the journey. */
  const facts = [
    { label: 'Now', value: 'Research assistant in ML and MLOps at HEIG-VD' },
    {
      label: 'Building',
      value: 'smelt, a fast, Lua-scriptable coding agent for the terminal',
      href: '#smelt',
    },
    {
      label: 'Distinctions',
      value: `${distinctions.length} competition wins, latest in ${formatMonth(distinctions[0].date)}`,
      href: '#distinctions',
    },
    { label: 'Contact', value: email.href.replace('mailto:', ''), href: email.href },
  ];
</script>

<svelte:head>
  <title>{SITE_NAME}</title>
  <meta name="description" content={DESCRIPTION} />
  <link rel="canonical" href={SITE_URL} />
  <meta property="og:type" content="website" />
  <meta property="og:title" content={SITE_NAME} />
  <meta property="og:description" content={DESCRIPTION} />
  <meta property="og:url" content={SITE_URL} />
  <meta property="og:site_name" content={SITE_NAME} />
  <meta property="og:image" content="{SITE_URL}/og/home.png" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content={SITE_NAME} />
  <meta name="twitter:description" content={DESCRIPTION} />
  <meta name="twitter:image" content="{SITE_URL}/og/home.png" />
  <!-- eslint-disable-next-line svelte/no-at-html-tags -->
  {@html `<${'script'} type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', name: SITE_NAME, url: SITE_URL },
      {
        '@type': 'Person',
        name: SITE_NAME,
        url: SITE_URL,
        sameAs: links.filter((l) => l.href.startsWith('http')).map((l) => l.href),
        jobTitle: 'Research Assistant',
      },
    ],
  }).replace(/</g, '\\u003c')}</${'script'}>`}
</svelte:head>

<Layout>
  <!-- Who, what, proof and contact, all before the first scroll -->
  <Block>
    {#if isAnnouncementActive(announcement)}
      <Announcement {announcement} />
    {/if}
    <h1 class="text-[clamp(2.5rem,1.9rem+2.6vw,3.5rem)]!">{SITE_NAME}</h1>
    <p
      class="not-prose mt-4 max-w-[46rem] text-xl leading-snug font-medium text-primary sm:text-[1.375rem]"
    >
      {TAGLINE}
    </p>
    <p class="not-prose mt-3 max-w-measure leading-relaxed text-body">
      Data science student and research assistant at
      <span class="whitespace-nowrap">HEIG-VD</span> in
      <span class="whitespace-nowrap">
        Switzerland <SwissFlag class="inline-block size-[0.72em] align-baseline" />.
      </span>
      I also write about coding agents and how I work with them.
    </p>

    <dl class="not-prose mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
      {#each facts as fact (fact.label)}
        <div class="border-t border-border pt-3">
          <dt class="text-xs font-medium text-muted">{fact.label}</dt>
          <dd class="mt-1 text-[0.9375rem] leading-snug text-primary">
            {#if fact.href}
              <a
                href={fact.href}
                class="underline decoration-border underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
              >
                {fact.value}
              </a>
            {:else}
              {fact.value}
            {/if}
          </dd>
        </div>
      {/each}
    </dl>
  </Block>

  <Block>
    <section aria-labelledby="work">
      <h2 id="work">Selected work</h2>
      <ProjectGallery projects={featured} {figureNumbers} class="mt-6" />
    </section>
  </Block>

  <!-- Visitors pick an area they care about; /projects opens already filtered to it -->
  <Block>
    <section aria-labelledby="browse">
      <h2 id="browse">Browse projects</h2>
      <ProjectAreas />
    </section>
  </Block>

  <Block>
    <section aria-labelledby="distinctions">
      <h2 id="distinctions">Distinctions</h2>
      <DistinctionList {distinctions} />
    </section>
  </Block>

  <Block>
    <section aria-labelledby="writing">
      <h2 id="writing">Writing</h2>
      <PostIndex posts={data.posts} />
    </section>
  </Block>

  <Block>
    <section aria-labelledby="journey">
      <h2 id="journey">Journey</h2>
      <Timeline items={journey} />
    </section>
  </Block>
</Layout>
