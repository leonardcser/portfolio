<script lang="ts">
  import { onMount } from 'svelte';
  import { cn } from '#lib/utils.ts';
  import { Icon, type IconType } from 'svelte-icons-pack';
  import { BsGithub } from 'svelte-icons-pack/bs';
  import {
    VscGitCommit,
    VscGitPullRequest,
    VscRepoForked,
    VscIssues,
    VscRepo,
    VscTag,
  } from 'svelte-icons-pack/vsc';

  interface Props {
    username: string;
    /** Number of repositories to list */
    limit?: number;
    class?: string;
  }

  interface GitHubEvent {
    id: string;
    type: string;
    repo: { name: string };
    payload: {
      action?: string;
      ref_type?: string;
    };
    created_at: string;
  }

  interface RepoActivity {
    /** Full `owner/name` */
    fullName: string;
    /** Name shown to the reader; the owner is dropped for the user's own repos */
    label: string;
    icon: IconType;
    summary: string;
    latest: Date;
  }

  const { username, limit = 4, class: className }: Props = $props();

  let repos = $state<RepoActivity[]>([]);
  let loading = $state(true);
  let error = $state(false);

  /** Event types worth showing, with their icon and a short verb phrase. */
  const kinds: Record<string, { icon: IconType; describe: (e: GitHubEvent) => string }> = {
    PushEvent: { icon: VscGitCommit, describe: () => 'pushed commits' },
    PullRequestEvent: {
      icon: VscGitPullRequest,
      describe: (e) => `${e.payload.action ?? 'updated'} a pull request`,
    },
    IssuesEvent: { icon: VscIssues, describe: (e) => `${e.payload.action ?? 'updated'} an issue` },
    CreateEvent: {
      icon: VscRepo,
      describe: (e) =>
        e.payload.ref_type === 'repository'
          ? 'created the repo'
          : `created a ${e.payload.ref_type}`,
    },
    ForkEvent: { icon: VscRepoForked, describe: () => 'forked the repo' },
    ReleaseEvent: { icon: VscTag, describe: () => 'published a release' },
  };

  function group(events: GitHubEvent[]): RepoActivity[] {
    const byRepo = Map.groupBy(
      events.filter((e) => kinds[e.type]),
      (e) => e.repo.name
    );

    return [...byRepo].slice(0, limit).map(([fullName, events]) => {
      const phrases = [...new Set(events.map((e) => kinds[e.type].describe(e)))];
      const summary = phrases.slice(0, 2).join(', ');
      return {
        fullName,
        label: fullName.startsWith(`${username}/`) ? fullName.slice(username.length + 1) : fullName,
        icon: kinds[events[0].type].icon,
        summary: summary.charAt(0).toUpperCase() + summary.slice(1),
        latest: new Date(events[0].created_at),
      };
    });
  }

  function relativeTime(date: Date): string {
    const mins = Math.floor((Date.now() - date.getTime()) / 60_000);
    if (mins < 60) return `${Math.max(mins, 1)}m`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return `${hours}h`;
    const days = Math.floor(hours / 24);
    if (days < 7) return `${days}d`;
    return `${Math.floor(days / 7)}w`;
  }

  onMount(async () => {
    try {
      const response = await fetch(`https://api.github.com/users/${username}/events/public`);
      if (!response.ok) throw new Error(response.statusText);
      repos = group(await response.json());
    } catch {
      error = true;
    } finally {
      loading = false;
    }
  });
</script>

<div class={cn('not-prose border border-border bg-background/60 p-4 sm:p-5', className)}>
  <div class="mb-3 flex items-center justify-between gap-4 text-sm">
    <span class="flex items-center gap-1.5 font-medium text-primary">
      <Icon src={BsGithub} size="14" />
      Recent activity
    </span>
    <a
      href={`https://github.com/${username}`}
      target="_blank"
      rel="noopener noreferrer"
      class="text-muted transition-colors hover:text-primary"
      data-umami-event="github-activity-profile"
    >
      @{username}
    </a>
  </div>

  {#if loading}
    <div class="space-y-3 pt-0.5" aria-hidden="true">
      {#each Array.from({ length: limit }, (_, i) => i) as i (i)}
        <div class="flex items-center gap-2.5">
          <div class="size-4 animate-pulse bg-border/50"></div>
          <div class="h-4 w-56 animate-pulse bg-border/50"></div>
        </div>
      {/each}
    </div>
  {:else if error}
    <p class="text-sm text-muted">Unable to load activity</p>
  {:else if repos.length === 0}
    <p class="text-sm text-muted">No recent activity</p>
  {:else}
    <ul class="space-y-2">
      {#each repos as repo (repo.fullName)}
        <li>
          <a
            href={`https://github.com/${repo.fullName}`}
            target="_blank"
            rel="noopener noreferrer"
            class="group flex items-start gap-2.5 text-sm"
            data-umami-event={`github-activity-${repo.label}`}
          >
            <Icon src={repo.icon} size="16" className="mt-0.5 shrink-0 text-muted" />
            <span class="min-w-0 flex-1">
              <span class="font-medium text-primary transition-colors group-hover:text-accent">
                {repo.label}
              </span>
              <span class="text-muted">- {repo.summary}</span>
            </span>
            <span class="shrink-0 pt-0.5 text-xs text-muted tabular-nums">
              {relativeTime(repo.latest)}
            </span>
          </a>
        </li>
      {/each}
    </ul>
  {/if}
</div>
