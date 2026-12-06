<script lang="ts">
  import { links } from '#lib/data/nav.ts';
</script>

<footer class="page-frame border-border bg-card md:border-x">
  <div
    class="flex flex-col gap-3 border-t border-border page-inset py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between"
  >
    <p>&copy; {new Date().getFullYear()} Leonard Cseres.</p>
    <ul class="flex flex-wrap gap-x-5 gap-y-2">
      {#each links as link (link.label)}
        <li>
          <a
            href={link.href}
            target={link.href.startsWith('http') ? '_blank' : undefined}
            rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
            data-umami-event={'footer-' + link.label.toLowerCase()}
            class="transition-colors hover:text-primary"
          >
            {link.label}
          </a>
        </li>
      {/each}
      <li>
        <a
          href="/rss.xml"
          data-umami-event="footer-rss"
          class="transition-colors hover:text-primary"
        >
          RSS
        </a>
      </li>
    </ul>
  </div>
</footer>
