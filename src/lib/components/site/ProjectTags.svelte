<script lang="ts">
  import Tag from '#lib/components/ui/Tag.svelte';
  import { techLogos } from '#lib/data/tech.ts';
  import { cn } from '#lib/utils.ts';
  import { LuTrophy } from 'svelte-icons-pack/lu';

  interface Props {
    tags: string[];
    /** Shown first, in the accent tone */
    awards?: string[];
    class?: string;
  }

  const { tags, awards = [], class: className }: Props = $props();
</script>

<ul class={cn('flex flex-wrap gap-1.5', className)} aria-label="Technologies and awards">
  {#each awards as award (award)}
    <li class="flex"><Tag tag={award} icon={LuTrophy} tone="accent" /></li>
  {/each}
  {#each tags as tag (tag)}
    <li class="flex"><Tag {tag} icon={techLogos[tag]} /></li>
  {/each}
</ul>
