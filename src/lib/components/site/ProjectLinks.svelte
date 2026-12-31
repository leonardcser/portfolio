<script lang="ts">
  import type { ProjectLink } from '#lib/data/projects.ts';
  import { cn } from '#lib/utils.ts';
  import { Icon } from 'svelte-icons-pack';
  import { LuArrowUpRight } from 'svelte-icons-pack/lu';

  interface Props {
    links: ProjectLink[];
    /** Umami event name prefix, usually the project id */
    eventPrefix: string;
    class?: string;
  }

  const { links, eventPrefix, class: className }: Props = $props();
</script>

{#snippet content({ icon, label }: ProjectLink)}
  {#if icon}
    <Icon src={icon} size={14} className="text-muted transition-colors group-hover:text-accent" />
  {/if}
  {label}
{/snippet}

<div class={cn('flex flex-wrap gap-x-5 gap-y-1 text-sm', className)}>
  {#each links as link (link.label)}
    {#if link.href}
      <a
        href={link.href}
        target="_blank"
        rel="noopener noreferrer"
        data-umami-event="{eventPrefix}-{link.label.toLowerCase().replaceAll(' ', '-')}"
        class="group inline-flex items-center gap-1.5 font-medium text-primary transition-colors hover:text-accent"
      >
        {@render content(link)}
        <Icon
          src={LuArrowUpRight}
          size={13}
          className="-ms-1 text-muted transition group-hover:translate-x-px group-hover:-translate-y-px group-hover:text-accent"
        />
      </a>
    {:else}
      <span class="inline-flex items-center gap-1.5 font-medium text-primary">
        {@render content(link)}
      </span>
    {/if}
  {/each}
</div>
