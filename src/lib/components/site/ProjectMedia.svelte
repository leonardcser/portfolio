<script lang="ts">
  import type { ProjectDemo } from '#lib/data/projects.ts';
  import Media from '#lib/components/ui/Media.svelte';
  import { cn } from '#lib/utils.ts';

  interface Props {
    demo: ProjectDemo;
    figureNumber: number;
    /** Load at once with high priority, for media likely in the first viewport */
    priority?: boolean;
    /** Sets the frame size, e.g. an aspect ratio, which the media fills */
    class?: string;
  }

  const { demo, figureNumber, priority = false, class: className }: Props = $props();
</script>

<!-- Media with a matte fits whole inside the frame; other media is cropped to fill it. -->
<div
  class={cn('overflow-hidden border border-border bg-background', className)}
  style:--media-focus={demo.focus}
  style:background-color={demo.matte}
>
  <Media
    media={demo.media}
    description={demo.description}
    {figureNumber}
    sizes="(min-width: 1280px) 600px, (min-width: 768px) 50vw, 100vw"
    {priority}
    class={demo.matte ? 'object-contain' : 'object-cover object-[var(--media-focus,center)]'}
  />
</div>
