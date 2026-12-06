<script lang="ts" generics="T extends string">
  import { cn } from '#lib/utils.ts';

  interface Option {
    value: T;
    label: string;
    count?: number;
  }

  interface Props {
    options: Option[];
    value: T;
    label: string;
    onchange?: (value: T) => void;
    class?: string;
  }

  let { options, value = $bindable(), label, onchange, class: className }: Props = $props();
</script>

<div
  role="group"
  aria-label={label}
  class={cn('inline-flex border border-border bg-background p-0.5', className)}
>
  {#each options as option (option.value)}
    {@const selected = option.value === value}
    <button
      type="button"
      aria-pressed={selected}
      onclick={() => {
        value = option.value;
        onchange?.(option.value);
      }}
      class={cn(
        'inline-flex h-7 cursor-pointer items-center gap-1.5 px-3 text-[0.8125rem] font-medium transition-colors',
        selected
          ? 'bg-card text-primary shadow-[0_0_0_1px_var(--color-border),0_1px_2px_rgb(0_0_0/0.06)]'
          : 'text-muted hover:text-primary'
      )}
    >
      {option.label}
      {#if option.count !== undefined}
        <span class="text-xs text-muted tabular-nums">{option.count}</span>
      {/if}
    </button>
  {/each}
</div>
