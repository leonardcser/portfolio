<script lang="ts">
  import { cn } from '#lib/utils.ts';
  import { Icon, type IconType } from 'svelte-icons-pack';

  interface Props {
    tag: string;
    icon?: IconType;
    /** `accent` marks something notable, such as an award */
    tone?: 'neutral' | 'accent';
    class?: string;
  }

  const { tag, icon, tone = 'neutral', class: className }: Props = $props();
</script>

<span
  class={cn(
    'inline-flex h-6 items-center gap-1.5 px-2 text-xs font-medium whitespace-nowrap',
    tone === 'accent' ? 'bg-accent/10 text-accent' : 'bg-primary/[0.05] text-body',
    className
  )}
>
  {#if icon}
    <Icon src={icon} size={12} className={tone === 'neutral' ? 'text-muted' : undefined} />
  {/if}
  {tag}
</span>
