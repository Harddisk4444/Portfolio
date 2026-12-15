import type { LocalizedText } from './types';

export interface GallerySlide {
  src: string;
  fullSrc?: string;
  width: number;
  height: number;
  alt: LocalizedText;
  caption: LocalizedText;
  shortLabel?: LocalizedText;
  badge?: string;
  verifyUrl?: string;
  fit?: 'cover' | 'contain';
}
