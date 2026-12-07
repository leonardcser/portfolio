<script lang="ts">
  import TimelineItem, { type TimelineItemProps } from './TimelineItem.svelte';

  interface Props {
    items: TimelineItemProps[];
  }

  let { items }: Props = $props();
</script>

<ol class="not-prose mt-6 space-y-6">
  {#each items as item (item.title)}
    <TimelineItem {...item} />
  {/each}
</ol>
