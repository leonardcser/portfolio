<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { ProjectDemo } from '#lib/data/projects.ts';
  import Tag from '#lib/components/ui/Tag.svelte';
  import LinkTag, { type LinkTagProps } from '#lib/components/ui/LinkTag.svelte';
  import ProjectDemoComponent from './ProjectDemo.svelte';
  import { RiBusinessAwardFill } from 'svelte-icons-pack/ri';
  import { cn } from '#lib/utils.ts';

  interface Props {
    title: string;
    tags: string[];
    linkTags?: Omit<LinkTagProps, 'umamiEventPrefix'>[];

    id?: string;
    class?: string;
    contentClass?: string;
    demo?: ProjectDemo;
    figureNumber?: number;
    demoClass?: string;
    awards?: string[];
    children: Snippet;
  }

  const {
    title,
    tags,
    linkTags,
    id,
    class: className = '',
    contentClass = '',
    demo,
    figureNumber,
    demoClass,
    awards,
    children,
  }: Props = $props();

  const umamiEventPrefix = $derived(title.toLowerCase().replaceAll(' ', '-'));
</script>

<article
  {id}
  class={cn('not-prose', className)}
  itemscope
  itemtype="https://schema.org/CreativeWork"
>
  {#if demo && figureNumber !== undefined}
    <div
      class={cn(
        'mb-5 w-fit max-w-full overflow-hidden border border-border bg-background',
        demoClass
      )}
    >
      <ProjectDemoComponent {demo} {figureNumber} />
    </div>
  {/if}
  <div class={cn('min-w-0', contentClass)}>
    {#if awards?.length}
      <div class="mb-2 flex flex-wrap gap-1.5">
        {#each awards as award (award)}
          <Tag
            tag={award}
            icon={RiBusinessAwardFill}
            class="border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-400"
          />
        {/each}
      </div>
    {/if}
    <h3
      class="font-sans text-[1.0625rem] leading-snug font-semibold tracking-tight text-primary"
      itemprop="name"
    >
      {title}
    </h3>
    <p
      class="project-description mt-1.5 max-w-measure text-[0.9375rem] leading-relaxed text-muted"
      itemprop="abstract"
    >
      {@render children()}
    </p>
    {#if tags.length || linkTags?.length}
      <div class="mt-3.5 flex flex-wrap items-center gap-x-4 gap-y-2">
        {#if tags.length}
          <ul class="flex flex-wrap gap-1.5" aria-label="Technologies">
            {#each tags as tag (tag)}
              <li><Tag {tag} /></li>
            {/each}
          </ul>
        {/if}
        {#if linkTags?.length}
          <div class="flex flex-wrap gap-x-4 gap-y-1">
            {#each linkTags as props (props.href)}
              <LinkTag {...props} {umamiEventPrefix} />
            {/each}
          </div>
        {/if}
      </div>
    {/if}
  </div>
</article>

<style>
  .project-description :global(strong) {
    font-weight: 600;
  }
</style>
