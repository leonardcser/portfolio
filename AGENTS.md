# AGENTS.md

## Tech Stack

- **SvelteKit 3** with **Svelte 5** (runes: `$state`, `$derived`, snippets)
- **Tailwind CSS 4** with typography plugin
- **bun** as package manager and runtime
- **Static site generation** with `@sveltejs/adapter-static`
- **mdsvex** for markdown support

## Commands

```bash
bun dev             # Dev server
bun run check       # Type checking
bun run lint        # Formatting + lint
bun run format      # Auto-format (Prettier)
bun run build       # Production build
```

## Key Conventions

- Use `cn()` from `#lib/utils.ts` for merging Tailwind classes
- Components use Svelte 5 snippets for composition (not slots)
- Global state in `src/lib/state.svelte.ts` using runes
- Images and videos: see [Media](#media)
- Dark mode via `.dark` class (managed by `mode-watcher`)
- Umami analytics: `data-umami-event="event-name"` on elements

## Components

`src/lib/components/` is grouped by how reusable a component is:

- `site/` - page chrome and page sections (Header, Layout, ProjectCard)
- `ui/` - small generic parts (Block, Tag, Media)
- `charts/` - chart parts that know nothing about a post (LineChart, Figure,
  `chart.ts`, `format.ts`)
- `icons/` - logos
- `posts/<slug>/` - components used by one blog post. When a second post needs
  one, move it to `charts/` or `ui/`.

Data for a post lives in `src/lib/data/`.

## Media

Project and post media live in `src/lib/assets/media/` and get optimized at
build time: images become AVIF and WebP at several widths, and every file gets a
hashed URL that caches forever.

- Get a file with `media('harness-lab.png')` or `media('smelt.mp4')` from
  `#lib/media.ts`. An unknown name fails the build.
- A video needs its first frame next to it as `<name>.poster.png`, shown until
  it plays. Encode videos as H.264 MP4 without audio, e.g.
  `ffmpeg -i in.gif -c:v libx264 -preset veryslow -crf 28 -pix_fmt yuv420p -movflags +faststart -an out.mp4`
  and `ffmpeg -i out.mp4 -frames:v 1 out.poster.png`.
- In a post, embed one with
  `<ProseMedia src="agent-mux.mp4" description="..." />`.
- `<Media>` renders any of them with click-to-preview; videos play only while on
  screen.

Small logos and library covers stay in `static/images/`; the OG image generator
reads the covers from there.

## Fonts

Fonts are listed in `src/lib/fonts/fonts.ts`. After changing that list, run
`bun scripts/generate-fonts.ts` to rewrite `fonts.css`, including the fallback
faces that keep text from moving while fonts load. The weights in `preload` are
preloaded on every page by `src/hooks.server.ts`, which runs at build time.

## Adding Projects

1. Add the image or video to `src/lib/assets/media/` (see [Media](#media))
2. Add project entry in `src/lib/data/projects.ts` (`allProjects` array) with
   `media: media('file')`
3. To feature on homepage, add the project ID to `featuredProjectIds`
4. To add to a category filter, update `projectCategories`
