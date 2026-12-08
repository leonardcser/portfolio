import type { Picture } from '@sveltejs/enhanced-img';

/** Optimized images, in AVIF, WebP and the source format, at widths for card and full-screen use. */
const pictures = import.meta.glob<Picture>('./assets/media/*.{png,jpg,webp}', {
  query: '?enhanced&w=640;960;1280;1920',
  import: 'default',
  eager: true,
});

const videos = import.meta.glob<string>('./assets/media/*.mp4', {
  query: '?url',
  import: 'default',
  eager: true,
});

/** An image, or a video shown as its first frame until it plays. */
export interface Media {
  /** The image itself, or the poster of the video */
  picture: Picture;
  /** URL of the video file, for moving media */
  video?: string;
}

/**
 * A file in `src/lib/assets/media` by name, e.g. `harness-lab.png` or
 * `smelt.mp4`. A video needs its first frame next to it as `<name>.poster.png`.
 */
export function media(file: string): Media {
  const name = file.replace(/\.mp4$/, '');
  if (name === file) return { picture: picture(file) };
  const video = videos[`./assets/media/${file}`];
  if (!video) throw new Error(`No video ${file} in src/lib/assets/media`);
  return { picture: picture(`${name}.poster.png`), video };
}

function picture(file: string): Picture {
  const found = pictures[`./assets/media/${file}`];
  if (!found) throw new Error(`No image ${file} in src/lib/assets/media`);
  return found;
}
