/**
 * The web fonts of the site. `scripts/generate-fonts.ts` writes `fonts.css`
 * from this list; run it after a change here.
 */
export const fonts = [
  {
    family: 'IBM Plex Sans',
    package: 'ibm-plex-sans',
    weights: [400, 500, 600],
    /** Weights every page shows above the fold, preloaded for the first paint */
    preload: [400, 500, 600],
    /** The system font scaled to stand in while the web font loads */
    fallback: 'Arial',
  },
  {
    family: 'Source Serif 4',
    package: 'source-serif-4',
    weights: [600],
    preload: [600],
    fallback: 'Georgia',
  },
  {
    family: 'IBM Plex Mono',
    package: 'ibm-plex-mono',
    weights: [400, 500],
    preload: [],
    fallback: 'Courier New',
  },
];

export const subsets = ['latin', 'latin-ext'] as const;

/** Path of a font file from the project root, as SvelteKit and `fonts.css` refer to it. */
export function fontFile(pkg: string, subset: string, weight: number) {
  return `node_modules/@fontsource/${pkg}/files/${pkg}-${subset}-${weight}-normal.woff2`;
}
