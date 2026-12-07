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

<div class={cn('flex flex-wrap gap-x-5 gap-y-1 text-sm', className)}>
  {#each links as link (link.href)}
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      data-umami-event="{eventPrefix}-{link.label.toLowerCase().replaceAll(' ', '-')}"
      class="group inline-flex items-center gap-1.5 font-medium text-primary transition-colors hover:text-accent"
    >
      {#if link.icon}
        <Icon
          src={link.icon}
          size={14}
          className="text-muted transition-colors group-hover:text-accent"
        />
      {/if}
      {link.label}
      <Icon
        src={LuArrowUpRight}
        size={13}
        className="-ms-1 text-muted transition group-hover:translate-x-px group-hover:-translate-y-px group-hover:text-accent"
      />
    </a>
  {/each}
</div>
