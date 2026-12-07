<script lang="ts">
  import type { Distinction } from '#lib/data/distinctions.ts';
  import { cn, formatMonth } from '#lib/utils.ts';
  import { Icon } from 'svelte-icons-pack';
  import { LuTrophy } from 'svelte-icons-pack/lu';

  interface Props {
    distinctions: Distinction[];
  }

  const { distinctions }: Props = $props();

  /** Where a distinction leads: its project card, or its own page. */
  function target(d: Distinction) {
    return d.projectId ? `/projects#${d.projectId}` : d.href;
  }
</script>

<!-- Same rhythm as the journey: organiser logo, then what happened, date on the right. -->
<ol class="not-prose mt-6 space-y-6">
  {#each distinctions as d (d.event)}
    {@const href = target(d)}
    {@const external = href?.startsWith('http')}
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
            {#if href}
              <a
                {href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}
                class={cn('transition-colors hover:text-accent', external && 'external-link')}
              >
                {d.event}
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
      </div>
    </li>
  {/each}
</ol>
