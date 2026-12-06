<script lang="ts">
  import { cn } from '#lib/utils.ts';

  interface Props {
    label: string;
    count?: number;
    pressed: boolean;
    onclick: () => void;
  }

  const { label, count, pressed, onclick }: Props = $props();
</script>

<button
  type="button"
  aria-pressed={pressed}
  {onclick}
  class={cn(
    'inline-flex h-8 cursor-pointer items-center gap-2 border px-3 text-[0.8125rem] font-medium transition-colors',
    pressed
      ? 'border-primary bg-primary text-card'
      : 'border-border bg-card text-muted hover:border-muted/60 hover:text-primary'
  )}
>
  {label}
  {#if count !== undefined}
    <span class={cn('text-xs tabular-nums', pressed ? 'text-card/70' : 'text-muted/80')}>
      {count}
    </span>
  {/if}
</button>
