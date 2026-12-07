<script lang="ts">
  import { allProjects, projectCategories } from '#lib/data/projects.ts';
  import { Icon } from 'svelte-icons-pack';
  import { FiArrowRight } from 'svelte-icons-pack/fi';

  /** Each area opens /projects already filtered to it; the last tile shows everything. */
  const tiles = [
    ...projectCategories.map((c) => ({
      href: `/projects?area=${c.id}`,
      name: c.name,
      summary: c.summary,
      count: c.projectIds.length,
      event: `browse-${c.id}`,
    })),
    {
      href: '/projects',
      name: 'All projects',
      summary: 'Everything, with demos and links',
      count: allProjects.length,
      event: 'browse-all',
    },
  ];
</script>

<ul
  class="not-prose mt-6 grid border-t border-l border-border sm:grid-cols-2 lg:grid-cols-3 [&>*]:border-r [&>*]:border-b [&>*]:border-border"
>
  {#each tiles as tile (tile.href)}
    <li class="flex">
      <a
        href={tile.href}
        data-umami-event={tile.event}
        class="group flex flex-1 flex-col gap-1 p-5 transition-colors hover:bg-background/60"
      >
        <span class="flex items-baseline gap-2">
          <span class="font-semibold text-primary transition-colors group-hover:text-accent">
            {tile.name}
          </span>
          <span class="text-sm text-muted tabular-nums">{tile.count}</span>
          <Icon
            src={FiArrowRight}
            size={15}
            className="ms-auto self-center text-muted transition-[translate,color] group-hover:translate-x-0.5 group-hover:text-accent"
          />
        </span>
        <span class="text-[0.9375rem] leading-snug text-muted">{tile.summary}</span>
      </a>
    </li>
  {/each}
</ul>
