import type { Media } from '#lib/media.ts';

export interface MediaPreviewState {
  media: Media | null;
  description: string | null;
  figureNumber: number | null;
}

export const mediaPreviewState: MediaPreviewState = $state({
  media: null,
  description: null,
  figureNumber: null,
});

export function openMediaPreview(media: Media, description: string, figureNumber?: number) {
  mediaPreviewState.media = media;
  mediaPreviewState.description = description;
  mediaPreviewState.figureNumber = figureNumber ?? null;
}

export function closeMediaPreview() {
  mediaPreviewState.media = null;
  mediaPreviewState.description = null;
  mediaPreviewState.figureNumber = null;
}
