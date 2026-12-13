import type { ImageMetadata } from 'astro';
import p01 from '@/assets/photos/p01.jpg';
import p02 from '@/assets/photos/p02.jpg';
import p03 from '@/assets/photos/p03.jpg';
import p04 from '@/assets/photos/p04.jpg';
import p05 from '@/assets/photos/p05.jpg';
import p06 from '@/assets/photos/p06.jpg';
import p07 from '@/assets/photos/p07.jpg';
import p08 from '@/assets/photos/p08.jpg';
import p09 from '@/assets/photos/p09.jpg';
import p10 from '@/assets/photos/p10.jpg';
import p11 from '@/assets/photos/p11.jpg';
import p12 from '@/assets/photos/p12.jpg';
import p13 from '@/assets/photos/p13.jpg';
import p15 from '@/assets/photos/p15.jpg';
import p16 from '@/assets/photos/p16.jpg';
import p17 from '@/assets/photos/p17.jpg';
import p18 from '@/assets/photos/p18.jpg';

export const photos = {
  fishStorm: p01,
  fishStormWide: p02,
  fishStormClose: p03,
  coralGarden: p04,
  coralBommie: p05,
  softCoral: p06,
  pinkCoral: p07,
  reefWall: p08,
  reefTop: p09,
  temple: p10,
  turtleClose: p11,
  fishCrowd: p12,
  turtleSwim: p13,
  sunsetJukung: p15,
  catchSmall: p16,
  boatGroup: p17,
  beachGroup: p18,
} satisfies Record<string, ImageMetadata>;

export type PhotoKey = keyof typeof photos;
