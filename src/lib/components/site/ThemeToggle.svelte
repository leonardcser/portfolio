<script lang="ts">
  import { mode, toggleMode } from 'mode-watcher';
  import { Icon } from 'svelte-icons-pack';
  import { IoMoon, IoSunny } from 'svelte-icons-pack/io';
  import { cn } from '#lib/utils.ts';

  interface Props {
    class?: string;
  }

  const { class: className }: Props = $props();
</script>

<noscript>
  <style>
    .theme-toggle {
      display: none !important;
    }
  </style>
</noscript>

<button
  onclick={toggleMode}
  class={cn(
    'theme-toggle -me-2 grid size-9 place-items-center text-muted transition-colors hover:text-primary',
    className
  )}
  aria-label={mode.current === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
>
  <Icon src={mode.current === 'dark' ? IoMoon : IoSunny} size={15} />
</button>
