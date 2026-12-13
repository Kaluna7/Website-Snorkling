import { getImage } from 'astro:assets';
import { photos } from '@/lib/site';
import type { GalleryCopy } from '@/i18n/types';

export type GalleryPhoto = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

export async function galleryPhotos(items: GalleryCopy[]): Promise<GalleryPhoto[]> {
  return Promise.all(
    items.map(async (item) => {
      const image = photos[item.image];
      const optimized = await getImage({
        src: image,
        width: Math.min(1600, image.width),
        format: 'webp',
        quality: 78,
      });

      return {
        src: optimized.src,
        width: optimized.attributes.width ?? image.width,
        height: optimized.attributes.height ?? image.height,
        alt: item.alt,
      };
    }),
  );
}
