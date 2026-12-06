<script lang="ts">
  import Layout from '#lib/components/site/Layout.svelte';
  import type { TOCItem } from '#lib/types.ts';
  import Block from '#lib/components/ui/Block.svelte';
  import { getAllProjects, projectCategories, computeFigureNumbers } from '#lib/data/projects.ts';
  import FilterChip from '#lib/components/ui/FilterChip.svelte';
  import ProjectSection from '#lib/components/site/ProjectSection.svelte';
  import { SITE_URL, SITE_NAME } from '#lib/constants.ts';

  const allProjects = getAllProjects();
  const allProfessional = allProjects.filter((p) => p.category === 'professional');
  const allPersonal = allProjects.filter((p) => p.category === 'personal');

  // Filter to only categories that have existing projects
  const allProjectIds = new Set(allProjects.map((p) => p.id));
  const availableCategories = projectCategories
    .map((cat) => ({
      name: cat.name,
      projectIds: cat.projectIds.filter((id) => allProjectIds.has(id)),
    }))
    .filter((cat) => cat.projectIds.length > 0);

  // Reactive state for selected categories
  let selectedCategories = $state<string[]>([]);

  // Get all project IDs from selected categories (used for visibility)
  const visibleProjectIds = $derived(
    selectedCategories.length === 0
      ? undefined // undefined means all visible
      : new Set(
          availableCategories
            .filter((cat) => selectedCategories.includes(cat.name))
            .flatMap((cat) => cat.projectIds)
        )
  );

  // Filter projects based on selected categories (for counting and TOC)
  const filteredProjects = $derived(
    !visibleProjectIds ? allProjects : allProjects.filter((p) => visibleProjectIds.has(p.id))
  );

  const filteredProfessional = $derived(
    filteredProjects.filter((p) => p.category === 'professional')
  );
  const filteredPersonal = $derived(filteredProjects.filter((p) => p.category === 'personal'));

  function toggleCategory(category: string) {
    if (selectedCategories.includes(category)) {
      selectedCategories = selectedCategories.filter((c) => c !== category);
    } else {
      selectedCategories = [...selectedCategories, category];
    }
  }

  function clearFilters() {
    selectedCategories = [];
  }

  // Pre-compute figure numbers for ALL projects (so numbers stay stable)
  const figureNumbers = $derived(computeFigureNumbers(allProjects));

  // TOC needs to be reactive to show filtered projects
  const tocItems: TOCItem[] = $derived([
    {
      id: 'professional-work',
      label: 'Professional Work',
      subsections: filteredProfessional.map((p) => ({ id: p.id, label: p.title })),
    },
    {
      id: 'projects',
      label: 'Projects',
      subsections: filteredPersonal.map((p) => ({ id: p.id, label: p.title })),
    },
  ]);
</script>

<svelte:head>
  <title>All Projects - {SITE_NAME}</title>
  <meta
    name="description"
    content="A complete collection of professional work and personal projects by {SITE_NAME}."
  />
  <link rel="canonical" href="{SITE_URL}/projects" />
  <meta property="og:type" content="website" />
  <meta property="og:title" content="All Projects - {SITE_NAME}" />
  <meta
    property="og:description"
    content="A complete collection of professional work and personal projects by {SITE_NAME}."
  />
  <meta property="og:url" content="{SITE_URL}/projects" />
  <meta property="og:site_name" content={SITE_NAME} />
  <meta property="og:image" content="{SITE_URL}/og/projects.png" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="All Projects - {SITE_NAME}" />
  <meta
    name="twitter:description"
    content="A complete collection of professional work and personal projects by {SITE_NAME}."
  />
  <meta name="twitter:image" content="{SITE_URL}/og/projects.png" />
</svelte:head>

<Layout {tocItems}>
  <Block>
    <h1>All Projects</h1>
    <p class="lead">
      A complete collection of my professional work and personal projects. For featured highlights,
      visit the <a href="/">homepage</a>.
    </p>

    <div class="not-prose mt-8" role="group" aria-label="Filter by category">
      <div class="mb-3 flex items-baseline gap-3 text-sm">
        <span class="font-medium text-primary">Filter by category</span>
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
        {#each availableCategories as category (category.name)}
          <FilterChip
            label={category.name}
            count={category.projectIds.length}
            pressed={selectedCategories.includes(category.name)}
            onclick={() => toggleCategory(category.name)}
          />
        {/each}
      </div>
    </div>
  </Block>

  <ProjectSection
    projects={allProfessional}
    sectionId="professional-work"
    sectionTitle="Professional Work"
    {figureNumbers}
    {visibleProjectIds}
  />

  <ProjectSection
    projects={allPersonal}
    sectionId="projects"
    sectionTitle="Projects"
    {figureNumbers}
    {visibleProjectIds}
    useGridLayout
  />

  {#if filteredProjects.length === 0}
    <Block>
      <p class="text-muted">No projects match the selected filters.</p>
    </Block>
  {/if}
</Layout>
