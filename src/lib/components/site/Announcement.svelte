<script lang="ts">
  import { Icon } from 'svelte-icons-pack';
  import { LuArrowUpRight } from 'svelte-icons-pack/lu';
  import type { Announcement } from '#lib/data/announcement.ts';

  interface Props {
    announcement: Announcement;
  }

  const { announcement: a }: Props = $props();
</script>

<!-- One line on desktop; on phones the when and where move to a second line. -->
<a
  href={a.href}
  target="_blank"
  rel="noopener noreferrer"
  data-umami-event="announcement"
  class="group not-prose mb-8 inline-flex max-w-full items-center gap-3 border border-border bg-background py-2 pr-3 pl-2.5 text-sm leading-snug transition-colors hover:border-accent"
>
  <img src={a.logo} alt="" class="size-5 shrink-0 object-contain" />
  <span class="flex min-w-0 flex-wrap gap-x-1.5">
    <span class="order-1 font-semibold text-primary">{a.title}</span>
    <span class="order-2 text-body before:mr-1.5 before:text-muted before:content-['·'] sm:order-4">
      {a.note}
    </span>
    <span class="order-3 basis-full sm:hidden" aria-hidden="true"></span>
    <span class="order-4 text-muted sm:order-3 sm:before:mr-1.5 sm:before:content-['·']">
      {a.details}
    </span>
  </span>
  <Icon
    src={LuArrowUpRight}
    size={15}
    className="shrink-0 text-muted transition-colors group-hover:text-accent"
  />
</a>
