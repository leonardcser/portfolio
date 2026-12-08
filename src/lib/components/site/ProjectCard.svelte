<script lang="ts">
  import { formatPeriod, type Project } from '#lib/data/projects.ts';
  import { cn } from '#lib/utils.ts';
  import ProjectMedia from './ProjectMedia.svelte';
  import ProjectTags from './ProjectTags.svelte';
  import ProjectLinks from './ProjectLinks.svelte';

  interface Props {
    project: Project;
    figureNumber: number;
    /** Media beside the text instead of above it */
    row?: boolean;
    /** Load the media at once, for a card likely in the first viewport */
    priority?: boolean;
    class?: string;
  }

  const {
    project,
    figureNumber,
    row = false,
    priority = false,
    class: className,
  }: Props = $props();
</script>

<article
  id={project.id}
  class={cn('flex flex-col', row && project.demo && 'xl:grid xl:grid-cols-2', className)}
  itemscope
  itemtype="https://schema.org/CreativeWork"
>
  {#if project.demo}
    <ProjectMedia
      demo={project.demo}
      {figureNumber}
      {priority}
      class={cn(
        'aspect-video border-0 border-b',
        row && 'xl:w-full xl:self-stretch xl:border-r xl:border-b-0 xl:contain-size'
      )}
    />
  {/if}
  <div class="flex flex-1 flex-col p-5 sm:p-6">
    <h3
      class="text-[1.0625rem] leading-snug font-semibold tracking-tight text-primary"
      itemprop="name"
    >
      {project.title}
    </h3>
    <p class="mt-1 text-[0.8125rem] text-muted tabular-nums">
      <time itemprop="temporalCoverage">{formatPeriod(project.period)}</time>
    </p>
    <p
      class="mt-2 max-w-measure text-[0.9375rem] leading-relaxed text-muted [&_strong]:font-medium [&_strong]:text-body"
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
