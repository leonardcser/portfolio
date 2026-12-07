<script lang="ts">
  import type { ProjectDemo } from '#lib/data/projects.ts';
  import Image from '#lib/components/ui/Image.svelte';
  import AutoplayVideo from '#lib/components/ui/AutoplayVideo.svelte';
  import { cn } from '#lib/utils.ts';

  interface Props {
    demo: ProjectDemo;
    figureNumber: number;
    /** Fill the frame, whose size the caller sets (e.g. an aspect ratio) */
    cover?: boolean;
    class?: string;
  }

  const { demo, figureNumber, cover = false, class: className }: Props = $props();

  /** Media with a matte fits whole inside the frame; other media is cropped to fill it. */
  const mediaClass = $derived.by(() => {
    if (!cover) return undefined;
    return demo.matte
      ? 'h-full object-contain'
      : 'h-full object-cover object-[var(--media-focus,center)]';
  });
</script>

<div
  class={cn(
    'overflow-hidden border border-border bg-background',
    cover && '[&>button]:h-full',
    className
  )}
  style:--media-focus={demo.focus}
  style:background-color={cover ? demo.matte : undefined}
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
