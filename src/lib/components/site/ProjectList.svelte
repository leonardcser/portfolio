<script lang="ts">
  import { formatPeriod, type Project } from '#lib/data/projects.ts';

  interface Props {
    projects: Project[];
  }

  const { projects }: Props = $props();
</script>

<!-- Projects without media, one line each, in the same rhythm as the writing list. -->
<ol class="not-prose border-t border-border">
  {#each projects as project (project.id)}
    {@const href = project.links?.[0]?.href}
    <li id={project.id} class="border-b border-border">
      <a
        {href}
        target="_blank"
        rel="noopener noreferrer"
        data-umami-event="{project.id}-link"
        class="group grid gap-x-6 gap-y-0.5 py-3 sm:grid-cols-[6rem_minmax(0,1fr)]"
      >
        <span class="pt-px text-sm text-muted tabular-nums">{formatPeriod(project.period)}</span>
        <span>
          <span
            class="external-link font-medium text-primary transition-colors group-hover:text-accent"
          >
            {project.title}
          </span>
          <span class="mt-0.5 block text-[0.9375rem] text-muted">{project.description}</span>
        </span>
      </a>
    </li>
  {/each}
</ol>
