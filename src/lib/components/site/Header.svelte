<script lang="ts">
  import { nav, links, isActive } from '#lib/data/nav.ts';
  import { scrollToTop } from '#lib/utils.ts';
  import NavItem from './NavItem.svelte';
  import ThemeToggle from './ThemeToggle.svelte';
  import NavMenu from './NavMenu.svelte';
  import { Icon } from 'svelte-icons-pack';
  import { LuMenu } from 'svelte-icons-pack/lu';
  import { page } from '$app/state';

  let navMenuOpen = $state(false);

  /** The name already leads home, so the bar lists the other pages. */
  const pages = nav.filter((item) => item.href !== '/');
  const socials = links.filter((link) => link.icon);
</script>

<!-- The top edge of the sheet; it stays in view while the page scrolls under it. -->
<header
  class="sticky top-0 z-30 h-header border-b border-border bg-card/85 backdrop-blur-md supports-[not(backdrop-filter:blur(0))]:bg-card"
>
  <div class="flex h-full items-center gap-6 page-inset">
    <a
      href="/"
      class="text-[0.9375rem] font-semibold tracking-[-0.01em] whitespace-nowrap text-primary"
      data-umami-event="navigation-home"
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
      {#each pages as item (item.label)}
        <NavItem
          href={item.href}
          label={item.label}
          umamiEventPrefix={'navigation-' + item.label.toLowerCase()}
          active={isActive(item.href, page.url.pathname)}
          class="py-1.5"
        />
      {/each}
    </nav>

    <!-- Equal boxes, no gaps: icons sit evenly spaced; the row pulls right so the last icon lines up with the page edge. -->
    <div class="ms-auto -me-2.5 flex items-center">
      {#each socials as link (link.label)}
        <NavItem
          href={link.href}
          label={link.label}
          icon={link.icon}
          umamiEventPrefix={'navigation-' + link.label.toLowerCase()}
          class="size-9 justify-center max-md:hidden"
        />
      {/each}
      <ThemeToggle />
      <button
        onclick={() => (navMenuOpen = true)}
        class="grid size-9 place-items-center text-primary sm:hidden"
        aria-label="Open menu"
        aria-expanded={navMenuOpen}
      >
        <Icon src={LuMenu} size={20} />
      </button>
    </div>
  </div>
</header>

<NavMenu bind:open={navMenuOpen} onClose={() => (navMenuOpen = false)} />
