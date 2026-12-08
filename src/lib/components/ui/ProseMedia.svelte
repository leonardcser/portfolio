<script lang="ts">
  import { media } from '#lib/media.ts';
  import Media from './Media.svelte';

  interface Props {
    /** A file in `src/lib/assets/media`, e.g. `agent-mux.mp4` or `harness-lab.png` */
    src: string;
    description: string;
  }

  const { src, description }: Props = $props();
</script>

<!-- A framed image or video in the text column of a post. -->
<div class="not-prose my-8 border border-border bg-background">
  <Media media={media(src)} {description} sizes="(min-width: 768px) 640px, 100vw" />
</div>
