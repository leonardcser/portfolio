<script lang="ts">
  import type { Project } from '#lib/data/projects.ts';
  import { cn } from '#lib/utils.ts';
  import ProjectCard from './ProjectCard.svelte';

  interface Props {
    projects: Project[];
    figureNumbers: Map<string, number>;
    /** `grid`: two cards per row, media above text. `list`: one project per row, media beside text. */
    layout?: 'grid' | 'list';
    class?: string;
  }

  const { projects, figureNumbers, layout = 'grid', class: className }: Props = $props();
</script>

<div
  class={cn(
    'not-prose grid border-t border-l border-border [&>*]:border-r [&>*]:border-b [&>*]:border-border',
    layout === 'grid' && 'md:grid-cols-2',
    className
  )}
>
  {#each projects as project, index (project.id)}
    <ProjectCard
      {project}
      priority={index === 0}
      figureNumber={figureNumbers.get(project.id) ?? 0}
      row={layout === 'list'}
    />
  {/each}
</div>
