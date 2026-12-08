<script lang="ts">
  import Layout from '#lib/components/site/Layout.svelte';
  import type { TOCItem } from '#lib/types.ts';
  import Block from '#lib/components/ui/Block.svelte';
  import { getAllProjects, projectCategories, computeFigureNumbers } from '#lib/data/projects.ts';
  import FilterChip from '#lib/components/ui/FilterChip.svelte';
  import ProjectGallery from '#lib/components/site/ProjectGallery.svelte';
  import ProjectList from '#lib/components/site/ProjectList.svelte';
  import { SITE_URL, SITE_NAME } from '#lib/constants.ts';
  import { onMount } from 'svelte';
  import { page } from '$app/state';
  import { replaceState } from '$app/navigation';

  const allProjects = getAllProjects();

  /** Selected area ids; mirrored in `?area=` so the homepage can link to a filtered view. */
  let selectedCategories = $state<string[]>([]);

  onMount(() => {
    const known = new Set(projectCategories.map((cat) => cat.id));
    selectedCategories = page.url.searchParams.getAll('area').filter((id) => known.has(id));
  });

  const visibleProjectIds = $derived(
    selectedCategories.length === 0
      ? undefined
      : new Set(
          projectCategories
            .filter((cat) => selectedCategories.includes(cat.id))
            .flatMap((cat) => cat.projectIds)
        )
  );

  const filteredProjects = $derived(
    !visibleProjectIds ? allProjects : allProjects.filter((p) => visibleProjectIds.has(p.id))
  );
  const withMedia = $derived(filteredProjects.filter((p) => p.demo));
  const smaller = $derived(filteredProjects.filter((p) => !p.demo));

  function select(ids: string[]) {
    selectedCategories = ids;
    const url = new URL(page.url.href);
    url.searchParams.delete('area');
    for (const id of ids) url.searchParams.append('area', id);
    replaceState(url, page.state);
  }

  function toggleCategory(id: string) {
    select(
      selectedCategories.includes(id)
        ? selectedCategories.filter((c) => c !== id)
        : [...selectedCategories, id]
    );
  }

  function clearFilters() {
    select([]);
  }

  // Pre-compute figure numbers for ALL projects (so numbers stay stable)
  const figureNumbers = computeFigureNumbers(allProjects);

  /** The side rail lists the visible project cards, so it doubles as an index. */
  const tocItems: TOCItem[] = $derived([
    ...withMedia.map((p) => ({ id: p.id, label: p.title })),
    ...(smaller.length ? [{ id: 'smaller', label: 'Smaller projects' }] : []),
  ]);
</script>

<svelte:head>
  <title>All Projects - {SITE_NAME}</title>
  <meta
    name="description"
    content="Every project by {SITE_NAME}: systems, machine learning and developer tools."
  />
  <link rel="canonical" href="{SITE_URL}/projects" />
  <meta property="og:type" content="website" />
  <meta property="og:title" content="All Projects - {SITE_NAME}" />
  <meta
    property="og:description"
    content="Every project by {SITE_NAME}: systems, machine learning and developer tools."
  />
  <meta property="og:url" content="{SITE_URL}/projects" />
  <meta property="og:site_name" content={SITE_NAME} />
  <meta property="og:image" content="{SITE_URL}/og/projects.png" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="All Projects - {SITE_NAME}" />
  <meta
    name="twitter:description"
    content="Every project by {SITE_NAME}: systems, machine learning and developer tools."
  />
  <meta name="twitter:image" content="{SITE_URL}/og/projects.png" />
</svelte:head>

<Layout {tocItems}>
  <Block>
    <h1>All Projects</h1>
    <p>
      Everything I have built, from research to developer tools. The highlights are on the
      <a href="/">homepage</a>.
    </p>

    <div class="not-prose mt-6" role="group" aria-label="Filter by area">
      <div class="mb-3 flex items-baseline gap-3 text-sm">
        <span class="font-medium text-primary">Filter by area</span>
        <span class="text-muted tabular-nums">
          {filteredProjects.length} of {allProjects.length}
        </span>
        {#if selectedCategories.length > 0}
          <button
            type="button"
            onclick={clearFilters}
            class="ms-auto cursor-pointer text-muted underline-offset-4 transition-colors hover:text-primary hover:underline"
          >
            Clear
          </button>
        {/if}
      </div>
      <div class="flex flex-wrap gap-1.5">
        {#each projectCategories as category (category.id)}
          <FilterChip
            label={category.name}
            count={category.projectIds.length}
            pressed={selectedCategories.includes(category.id)}
            onclick={() => toggleCategory(category.id)}
          />
        {/each}
      </div>
    </div>

    {#if withMedia.length}
      <section aria-labelledby="with-media">
        <h2 id="with-media" class="sr-only">Projects with demos</h2>
        <ProjectGallery projects={withMedia} {figureNumbers} layout="list" class="mt-8" />
      </section>
    {/if}
    {#if smaller.length}
      <section aria-labelledby="smaller" class="mt-14">
        <h2 id="smaller">Smaller projects</h2>
        <ProjectList projects={smaller} />
      </section>
    {/if}
    {#if !filteredProjects.length}
      <p class="text-muted">No projects match the selected filters.</p>
    {/if}
  </Block>
</Layout>
