<script lang="ts">
  import type { Snippet } from 'svelte';

  interface Props {
    caption: string;
    legend?: Snippet;
    children: Snippet;
  }

  let { caption, legend, children }: Props = $props();
</script>

<!-- The chart, then a numbered caption centred under it. -->
<figure class="not-prose my-10 font-sans text-primary [counter-increment:figure]">
  {#if legend}
    <div class="mb-3 flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs text-muted">
      {@render legend()}
    </div>
  {/if}
  <div class="relative">{@render children()}</div>
  <figcaption
    class="mx-auto mt-4 max-w-[34rem] text-center text-[0.8125rem] leading-relaxed text-pretty text-muted"
  >
    {caption}
  </figcaption>
</figure>

<style>
  figcaption::before {
    content: 'Figure ' counter(figure) '. ';
    font-weight: 500;
    color: var(--color-primary);
  }
</style>
