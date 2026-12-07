<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { Project } from '#lib/data/projects.ts';
  import { cn } from '#lib/utils.ts';
  import Block from '#lib/components/ui/Block.svelte';
  import ProjectCard from './ProjectCard.svelte';

  interface Props {
    projects: Project[];
    sectionId: string;
    sectionTitle: string;
    figureNumbers: Map<string, number>;
    /** Set of visible project IDs for filtering */
    visibleProjectIds?: Set<string>;
    /** Optional footer content rendered after the projects */
    children?: Snippet;
  }

  const { projects, sectionId, sectionTitle, figureNumbers, visibleProjectIds, children }: Props =
    $props();

  const filteredProjects = $derived(
    visibleProjectIds ? projects.filter((p) => visibleProjectIds.has(p.id)) : projects
  );

  type Cell = { project: Project; wide: boolean } | { filler: string };

  /** Lay projects into two-column rows, filling a lone half-width tile's row with an empty cell. */
  const cells = $derived.by(() => {
    const out: Cell[] = [];
    let open = false;
    for (const project of filteredProjects) {
      const wide = project.grid?.span !== 1;
      if (wide && open) {
        out.push({ filler: `before-${project.id}` });
        open = false;
      }
      out.push({ project, wide });
      if (!wide) open = !open;
    }
    if (open) out.push({ filler: 'end' });
    return out;
  });
</script>

{#if filteredProjects.length}
  <Block>
    <section aria-labelledby={sectionId}>
      <h2 id={sectionId}>{sectionTitle}</h2>
      <div
        class="not-prose mt-6 grid border-t border-l border-border md:grid-cols-2 [&>*]:border-r [&>*]:border-b [&>*]:border-border"
      >
        {#each cells as cell ('filler' in cell ? cell.filler : cell.project.id)}
          {#if 'filler' in cell}
            <div class="max-md:hidden" aria-hidden="true"></div>
          {:else}
            <ProjectCard
              project={cell.project}
              figureNumber={figureNumbers.get(cell.project.id) ?? 0}
              wide={cell.wide}
              class={cn(cell.wide && 'md:col-span-2')}
            />
          {/if}
        {/each}
      </div>
      {#if children}
        <div class="not-prose mt-10">
          {@render children()}
        </div>
      {/if}
    </section>
  </Block>
{/if}
