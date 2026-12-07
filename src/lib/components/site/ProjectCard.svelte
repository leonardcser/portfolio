<script lang="ts">
  import type { Project } from '#lib/data/projects.ts';
  import { cn } from '#lib/utils.ts';
  import ProjectMedia from './ProjectMedia.svelte';
  import ProjectTags from './ProjectTags.svelte';
  import ProjectLinks from './ProjectLinks.svelte';

  interface Props {
    project: Project;
    figureNumber: number;
    /** Spans the full gallery width, so the media uses a wider crop */
    wide?: boolean;
    class?: string;
  }

  const { project, figureNumber, wide = false, class: className }: Props = $props();
</script>

<article
  id={project.id}
  class={cn('flex flex-col', className)}
  itemscope
  itemtype="https://schema.org/CreativeWork"
>
  {#if project.demo}
    <ProjectMedia
      demo={project.demo}
      {figureNumber}
      cover
      class={cn('aspect-video border-0 border-b', wide && 'md:aspect-[21/9]')}
    />
  {/if}
  <div class="flex flex-1 flex-col p-5 sm:p-6">
    <h3
      class="text-[1.0625rem] leading-snug font-semibold tracking-tight text-primary"
      itemprop="name"
    >
      {project.title}
    </h3>
    <p
      class="mt-1.5 max-w-measure text-[0.9375rem] leading-relaxed text-muted [&_strong]:font-medium [&_strong]:text-body"
      itemprop="abstract"
    >
      <!-- eslint-disable-next-line svelte/no-at-html-tags -->
      {@html project.description}
    </p>
    <div class="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
      <ProjectTags tags={project.tags} awards={project.awards} />
      {#if project.links?.length}
        <ProjectLinks links={project.links} eventPrefix={project.id} />
      {/if}
    </div>
  </div>
</article>
