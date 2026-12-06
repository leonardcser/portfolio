<script lang="ts">
  import { cn } from '#lib/utils.ts';
  import { Icon, type IconType } from 'svelte-icons-pack';

  interface Props {
    tag: string;
    icon?: IconType;
    class?: string;
  }

  const { tag, icon, class: className }: Props = $props();
</script>

<span
  class={cn(
    'inline-flex h-6 items-center gap-1.5 border border-border bg-background px-2 font-mono text-xs text-nowrap text-muted',
    className
  )}
>
  {#if icon}
    <Icon src={icon} size={12} />
  {/if}
  {tag}
</span>
