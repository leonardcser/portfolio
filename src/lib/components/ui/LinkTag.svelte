<script module lang="ts">
  import type { IconType } from 'svelte-icons-pack';

  export interface LinkTagProps {
    href: string;
    label: string;
    class?: string;
    icon?: IconType;
    umamiEventPrefix: string;
  }
</script>

<script lang="ts">
  import { cn } from '#lib/utils.ts';
  import { Icon } from 'svelte-icons-pack';
  import { FiArrowUpRight } from 'svelte-icons-pack/fi';

  let { href, label, class: className, icon, umamiEventPrefix }: LinkTagProps = $props();
</script>

<a
  {href}
  target="_blank"
  rel="noopener noreferrer"
  data-umami-event={umamiEventPrefix}
  class={cn(
    'group inline-flex h-6 items-center gap-1.5 text-sm font-medium whitespace-nowrap text-primary transition-colors hover:text-accent',
    className
  )}
>
  {#if icon}
    <Icon src={icon} size={14} className="text-muted transition-colors group-hover:text-accent" />
  {/if}
  {label}
  <Icon
    src={FiArrowUpRight}
    size={13}
    className="-ms-0.5 text-muted transition group-hover:translate-x-px group-hover:-translate-y-px group-hover:text-accent"
  />
</a>
