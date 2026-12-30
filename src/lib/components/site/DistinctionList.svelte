<script lang="ts">
  import type { Distinction } from '#lib/data/distinctions.ts';
  import { allProjects, type ProjectLink } from '#lib/data/projects.ts';
  import { cn, formatMonth } from '#lib/utils.ts';
  import { Icon } from 'svelte-icons-pack';
  import { LuArrowRight, LuTrophy } from 'svelte-icons-pack/lu';
  import ProjectLinks from './ProjectLinks.svelte';

  interface Props {
    distinctions: Distinction[];
  }

  const { distinctions }: Props = $props();

  /** The result's own links, or those of the project that came out of it. */
  function linksFor({ links, projectId }: Distinction): ProjectLink[] {
    return links ?? allProjects.find((p) => p.id === projectId)?.links ?? [];
  }
</script>

<!-- Same rhythm as the journey: organiser logo, then what happened, date on the right. -->
<ol class="not-prose mt-6 space-y-6">
  {#each distinctions as d (d.event)}
    {@const links = linksFor(d)}
    <li
      class="grid grid-cols-[2.75rem_minmax(0,1fr)] gap-x-4 sm:grid-cols-[3rem_minmax(0,1fr)] sm:gap-x-5"
    >
      <div class="grid size-11 place-items-center sm:size-12">
        {#if d.logo}
          <img
            src={d.logo}
            alt=""
            class={cn('max-h-9 max-w-full object-contain', d.logoClass)}
            loading="lazy"
          />
        {:else}
          <span class="grid size-9 place-items-center bg-accent/10 text-accent">
            <Icon src={LuTrophy} size={16} />
          </span>
        {/if}
      </div>
      <div class="min-w-0 pt-0.5">
        <div class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
          <h3 class="font-sans text-base leading-snug font-semibold text-primary">
            {#if d.projectId}
              <a
                href="/projects#{d.projectId}"
                data-umami-event="{d.projectId}-view-project"
                class="group inline-flex items-center gap-1.5 transition-colors hover:text-accent"
              >
                {d.event}
                <Icon
                  src={LuArrowRight}
                  size={14}
                  className="shrink-0 text-muted transition group-hover:translate-x-px group-hover:text-accent"
                />
              </a>
            {:else}
              {d.event}
            {/if}
          </h3>
          <span class="text-sm text-muted tabular-nums">{formatMonth(d.date)}</span>
        </div>
        <p class="mt-0.5 text-sm">
          <span class="font-medium text-accent">{d.result}</span><span class="text-muted">
            , {d.issuer}
          </span>
        </p>
        <p class="mt-1.5 max-w-measure text-[0.9375rem] leading-relaxed text-muted">
          {d.summary}
        </p>
        {#if links.length}
          <ProjectLinks {links} eventPrefix={d.projectId ?? 'distinction'} class="mt-2" />
        {/if}
      </div>
    </li>
  {/each}
</ol>
