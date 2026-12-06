<script lang="ts">
  import { nav, links, isActive } from '#lib/data/nav.ts';
  import { scrollToTop } from '#lib/utils.ts';
  import NavItem from './NavItem.svelte';
  import ThemeToggle from './ThemeToggle.svelte';
  import NavMenu from './NavMenu.svelte';
  import { Icon } from 'svelte-icons-pack';
  import { IoMenu } from 'svelte-icons-pack/io';
  import { page } from '$app/state';

  let navMenuOpen = $state(false);
</script>

<header
  class="fixed inset-x-0 top-0 z-30 h-header border-b border-border bg-background/85 backdrop-blur-md supports-[not(backdrop-filter:blur(0))]:bg-background"
>
  <div class="page-frame h-full md:border-x md:border-transparent">
    <div class="flex h-full items-center gap-6 page-inset">
      <a
        href="/"
        class="text-[0.9375rem] font-semibold tracking-[-0.01em] whitespace-nowrap text-primary"
        onclick={(e) => {
          if (page.url.pathname === '/') {
            e.preventDefault();
            scrollToTop();
          }
        }}
      >
        Leonard Cseres
      </a>

      <nav aria-label="Main" class="hidden items-center gap-5 sm:flex">
        {#each nav as item (item.label)}
          <NavItem
            href={item.href}
            label={item.label}
            umamiEventPrefix={'navigation-' + item.label.toLowerCase()}
            active={isActive(item.href, page.url.pathname)}
            class="py-1.5"
          />
        {/each}
      </nav>

      <div class="ml-auto hidden items-center gap-4 md:flex">
        {#each links as link (link.label)}
          <NavItem
            href={link.href}
            label={link.label}
            icon={link.icon}
            umamiEventPrefix={'navigation-' + link.label.toLowerCase()}
            class="py-1.5"
          />
        {/each}
        <span class="h-4 w-px bg-border" aria-hidden="true"></span>
        <ThemeToggle />
      </div>

      <div class="ml-auto flex items-center gap-1 md:hidden">
        <ThemeToggle />
        <button
          onclick={() => (navMenuOpen = true)}
          class="-me-2 grid size-10 place-items-center text-primary"
          aria-label="Open menu"
          aria-expanded={navMenuOpen}
        >
          <Icon src={IoMenu} size={22} />
        </button>
      </div>
    </div>
  </div>
</header>

<NavMenu bind:open={navMenuOpen} onClose={() => (navMenuOpen = false)} />
