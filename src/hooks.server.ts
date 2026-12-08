import type { Handle } from '@sveltejs/kit/hooks';
import { fontFile, fonts } from '#lib/fonts/fonts.ts';

/** Runs while prerendering: each page preloads the latin files of the fonts above the fold. */
const preloadFonts = new Set(
  fonts.flatMap((font) => font.preload.map((weight) => fontFile(font.package, 'latin', weight)))
);

export const handle: Handle = ({ event, resolve }) =>
  resolve(event, {
    preload: (file) => file.type !== 'font' || preloadFonts.has(file.filename),
  });
