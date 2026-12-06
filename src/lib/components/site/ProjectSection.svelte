<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { Project } from '#lib/data/projects.ts';
  import { cn } from '#lib/utils.ts';
  import Block from '#lib/components/ui/Block.svelte';
  import ProjectItem from './ProjectItem.svelte';

  interface Props {
    projects: Project[];
    sectionId: string;
    sectionTitle: string;
    figureNumbers: Map<string, number>;
    /** Two-column grid driven by each project's GridConfig, instead of a stacked list */
    useGridLayout?: boolean;
    /** Set of visible project IDs for filtering */
    visibleProjectIds?: Set<string>;
    /** Optional footer content rendered after the projects */
    children?: Snippet;
  }

  const {
    projects,
    sectionId,
    sectionTitle,
    figureNumbers,
    useGridLayout = false,
    visibleProjectIds,
    children,
  }: Props = $props();

  const filteredProjects = $derived(
    visibleProjectIds ? projects.filter((p) => visibleProjectIds.has(p.id)) : projects
  );
</script>

{#if filteredProjects.length}
  <Block>
    <section aria-labelledby={sectionId}>
      <h2 id={sectionId}>{sectionTitle}</h2>
      <div
        class={cn(
          'not-prose mt-8',
          useGridLayout ? 'grid gap-x-10 gap-y-14 md:grid-cols-2' : 'flex flex-col gap-14 lg:gap-16'
        )}
      >
        {#each filteredProjects as project (project.id)}
          <ProjectItem
            id={project.id}
            title={project.title}
            tags={project.tags}
            linkTags={project.linkTags}
            awards={project.awards}
            demo={project.demo}
            figureNumber={figureNumbers.get(project.id)}
            class={cn(
              useGridLayout && project.grid?.span !== 1 && 'md:col-span-2',
              project.layout?.class
            )}
            demoClass={project.layout?.demoClass}
            contentClass={project.layout?.contentClass}
          >
            <!-- eslint-disable-next-line svelte/no-at-html-tags -->
            {@html project.description}
          </ProjectItem>
        {/each}
      </div>
      {#if children}
        <div class="not-prose mt-12">
          {@render children()}
        </div>
      {/if}
    </section>
  </Block>
{/if}
