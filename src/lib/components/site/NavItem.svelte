<script lang="ts">
  import { cn } from '#lib/utils.ts';
  import { Icon, type IconType } from 'svelte-icons-pack';

  interface Props {
    href: string;
    label: string;
    class?: string;
    icon?: IconType;
    iconSize?: number;
    umamiEventPrefix: string;
    active?: boolean;
    onclick?: () => void;
  }

  let {
    href,
    label,
    class: className,
    icon,
    iconSize = 15,
    umamiEventPrefix,
    active = false,
    onclick,
  }: Props = $props();

  const isExternal = $derived(href.startsWith('http'));
</script>

<a
  {href}
  target={isExternal ? '_blank' : undefined}
  rel={isExternal ? 'noopener noreferrer' : undefined}
  data-umami-event={umamiEventPrefix}
  aria-current={active ? 'page' : undefined}
  title={icon ? label : undefined}
  {onclick}
  class={cn(
    'flex items-center gap-1.5 text-sm font-medium transition-colors',
    active ? 'text-primary' : 'text-muted hover:text-primary',
    className
  )}
>
  {#if icon}
    <Icon src={icon} size={iconSize} />
    <span class="sr-only">{label}</span>
  {:else}
    {label}
  {/if}
</a>
