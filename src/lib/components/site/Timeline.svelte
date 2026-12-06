<script lang="ts">
  import TimelineItem, { type TimelineItemProps } from './TimelineItem.svelte';

  interface Props {
    items: TimelineItemProps[];
  }

  let { items }: Props = $props();
</script>

<ol class="not-prose mt-8 space-y-9">
  {#each items as item (item.title)}
    <TimelineItem {...item} />
  {/each}
</ol>
