<script lang="ts" module>
  export interface TimelineItemProps {
    logo: string;
    title: string;
    description: string;
    date: string;
    logoClass?: string;
  }
</script>

<script lang="ts">
  import { cn } from '#lib/utils.ts';

  let { logo, title, description, date, logoClass }: TimelineItemProps = $props();
</script>

<li
  class="grid grid-cols-[2.75rem_minmax(0,1fr)] gap-x-4 sm:grid-cols-[3rem_minmax(0,1fr)] sm:gap-x-5"
>
  <div class="grid size-11 place-items-center sm:size-12">
    <img
      src={logo}
      alt=""
      class={cn('max-h-full max-w-full object-contain', logoClass)}
      loading="lazy"
    />
  </div>
  <div class="min-w-0 pt-0.5">
    <div class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
      <h3 class="font-sans text-base leading-snug font-semibold text-primary">{title}</h3>
      {#if date}
        <span class="text-sm text-muted tabular-nums">{date}</span>
      {/if}
    </div>
    <p class="mt-1.5 max-w-measure text-[0.9375rem] leading-relaxed text-muted">{description}</p>
  </div>
</li>
