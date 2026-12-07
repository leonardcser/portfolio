<script lang="ts">
  import type { ProjectDemo } from '#lib/data/projects.ts';
  import Image from '#lib/components/ui/Image.svelte';
  import AutoplayVideo from '#lib/components/ui/AutoplayVideo.svelte';
  import { cn } from '#lib/utils.ts';

  interface Props {
    demo: ProjectDemo;
    figureNumber: number;
    /** Crop the media to fill the frame, whose size the caller sets (e.g. an aspect ratio) */
    cover?: boolean;
    class?: string;
  }

  const { demo, figureNumber, cover = false, class: className }: Props = $props();

  const mediaClass = $derived(
    cover ? 'h-full object-cover object-[var(--media-focus,center)]' : undefined
  );
</script>

<div
  class={cn(
    'overflow-hidden border border-border bg-background',
    cover && '[&>button]:h-full',
    className
  )}
  style:--media-focus={demo.focus}
>
  {#if demo.type === 'image'}
    <Image src={demo.src} description={demo.description} {figureNumber} class={mediaClass} />
  {:else}
    <AutoplayVideo
      src={demo.src}
      description={demo.description}
      {figureNumber}
      class={mediaClass}
    />
  {/if}
</div>
