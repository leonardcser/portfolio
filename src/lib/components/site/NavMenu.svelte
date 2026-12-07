<script lang="ts">
  import { nav, links, isActive } from '#lib/data/nav.ts';
  import { cn } from '#lib/utils.ts';
  import { page } from '$app/state';
  import { Icon } from 'svelte-icons-pack';
  import { IoClose } from 'svelte-icons-pack/io';

  interface Props {
    open: boolean;
    onClose: () => void;
  }

  let { open = $bindable(false), onClose }: Props = $props();

  $effect(() => {
    if (!open) return;

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  });
</script>

<div
  class={cn(
    'fixed inset-0 z-40 flex flex-col bg-card transition-opacity duration-200 motion-reduce:transition-none',
    open ? 'pointer-events-auto opacity-100' : 'pointer-events-none invisible opacity-0'
  )}
  role="dialog"
  aria-modal="true"
  aria-label="Navigation menu"
>
  <div
    class="flex h-header shrink-0 items-center justify-between border-b border-border page-inset"
  >
    <span class="text-[0.9375rem] font-semibold tracking-[-0.01em] text-primary">
      Leonard Cseres
    </span>
    <button
      onclick={onClose}
      class="-me-2 grid size-10 place-items-center text-primary"
      aria-label="Close menu"
    >
      <Icon src={IoClose} size={22} />
    </button>
  </div>

  <nav aria-label="Main" class="flex flex-1 flex-col items-center overflow-y-auto page-inset py-10">
    <ul class="my-auto flex flex-col items-center gap-6 text-center">
      {#each nav as item (item.label)}
        {@const active = isActive(item.href, page.url.pathname)}
        <li>
          <a
            href={item.href}
            onclick={onClose}
            data-umami-event={'navigation-' + item.label.toLowerCase()}
            aria-current={active ? 'page' : undefined}
            class={cn(
              'font-serif text-4xl font-semibold tracking-[-0.02em] transition-colors',
              active ? 'text-primary' : 'text-muted hover:text-primary'
            )}
          >
            {item.label}
          </a>
        </li>
      {/each}
    </ul>

    <ul class="flex flex-wrap justify-center gap-x-6 gap-y-3 pt-10 text-sm font-medium">
      {#each links as link (link.label)}
        <li>
          <a
            href={link.href}
            target={link.href.startsWith('http') ? '_blank' : undefined}
            rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
            data-umami-event={'navigation-' + link.label.toLowerCase()}
            class="flex items-center gap-2 text-muted transition-colors hover:text-primary"
          >
            {#if link.icon}<Icon src={link.icon} size={15} />{/if}
            {link.label}
          </a>
        </li>
      {/each}
    </ul>
  </nav>
</div>
