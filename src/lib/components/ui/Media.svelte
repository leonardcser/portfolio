<script lang="ts">
  import type { Attachment } from 'svelte/attachments';
  import type { Media } from '#lib/media.ts';
  import { cn } from '#lib/utils.ts';
  import { openMediaPreview } from '#lib/state.svelte.ts';

  interface Props {
    media: Media;
    description: string;
    /** Number shown in the preview caption, when the media is a numbered figure */
    figureNumber?: number;
    /** Width the media takes on screen, used to pick a file from the srcset */
    sizes: string;
    /** Load at once with high priority, for media likely in the first viewport */
    priority?: boolean;
    class?: string;
  }

  const {
    media,
    description,
    figureNumber,
    sizes,
    priority = false,
    class: className,
  }: Props = $props();

  /** Plays a video while it is on screen, unless the reader prefers reduced motion. */
  const playWhenVisible: Attachment<HTMLVideoElement> = (node) => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) node.play().catch(() => {});
        else node.pause();
      },
      { rootMargin: '200px 0px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  };
</script>

<!-- The picture paints first; a video loads near the viewport and covers it once it plays. -->
<button
  type="button"
  onclick={() => openMediaPreview(media, description, figureNumber)}
  class="relative block h-full w-full cursor-zoom-in"
  aria-label="Open {media.video ? 'video' : 'image'} in preview"
>
  <enhanced:img
    src={media.picture}
    alt={media.video ? '' : description}
    {sizes}
    loading={priority ? 'eager' : 'lazy'}
    fetchpriority={priority ? 'high' : 'auto'}
    class={cn('m-0 h-full w-full', className)}
    itemprop={media.video ? undefined : 'image'}
  />
  {#if media.video}
    <video
      {@attach playWhenVisible}
      src={media.video}
      muted
      loop
      playsinline
      preload="none"
      aria-label={description}
      class={cn('absolute inset-0 m-0 h-full w-full', className)}
      itemprop="video"
    ></video>
  {/if}
</button>
