<script lang="ts">
  import { cn } from '#lib/utils.ts';
  import type { Snippet } from 'svelte';

  interface Props {
    class?: string;
    children: Snippet;
  }

  let { class: className, children }: Props = $props();
</script>

<div class={cn('prose w-full max-w-none min-w-0 py-6 first:pt-0 last:pb-0 lg:py-7', className)}>
  {@render children()}
</div>
