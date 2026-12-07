<script lang="ts">
  import type { SVGAttributes } from 'svelte/elements';

  const props: SVGAttributes<SVGSVGElement> = $props();
</script>

<!-- Swiss flag on the official 32-unit grid: a 6-wide, 20-long cross. -->
<svg
  viewBox="0 0 32 32"
  xmlns="http://www.w3.org/2000/svg"
  role="img"
  aria-label="Swiss flag"
  {...props}
>
  <rect fill="#da291c" width="32" height="32" />
  <rect fill="#fff" x="13" y="6" width="6" height="20" />
  <rect fill="#fff" x="6" y="13" width="20" height="6" />
</svg>
