import type { ImageMetadata } from 'astro';

import gym from '../assets/life/gym.jpg';
import skateSuitPoster from '../assets/life/skate-suit-poster.jpg';
import canyon from '../assets/life/canyon.jpg';
import sunset from '../assets/life/sunset.jpg';
import baldy from '../assets/life/baldy.jpg';
import jazzsign from '../assets/life/jazzsign.jpg';
import spottedcat from '../assets/life/spottedcat.jpg';
import skateParkPoster from '../assets/life/skate-park-poster.jpg';
import nola from '../assets/life/nola.jpg';
import fireworks from '../assets/life/fireworks.jpg';
import pizza from '../assets/life/pizza.jpg';
import sequoia from '../assets/life/sequoia.jpg';
import casino from '../assets/life/casino.jpg';
import ollie from '../assets/life/ollie.jpg';
import terry from '../assets/life/terry.jpg';
import gulf from '../assets/life/gulf.jpg';
import coastsunset from '../assets/life/coastsunset.jpg';
import waterfall from '../assets/life/waterfall.jpg';
import coast from '../assets/life/coast.jpg';
import granite from '../assets/life/granite.jpg';
import board from '../assets/life/board.jpg';

/**
 * The /outside collage, verbatim from Life.html's `all` array, in its order.
 * Crops follow the mockup except two Luis re-centered (fork 52): the gym photo
 * (35% to 70%, face in view) and the suit video (center to 70%, board in view).
 * Photos are imported so Astro can resize them and a missing file fails the
 * build (fork 35). Videos are not processed by Astro, so the MP4s stay in
 * public/video/ and only their posters are imported.
 */

export const CATEGORIES = ['Climbing', 'Skating', 'Hiking', 'Travel'] as const;
export type Category = (typeof CATEGORIES)[number];

/** Chip color (`solid`) and the tile fill behind the photo (`bg`), from Life.html. */
export const CATEGORY_COLORS: Record<Category, { solid: string; bg: string }> = {
  Climbing: { solid: 'var(--c-strategy)', bg: '#F2D9C8' },
  Skating: { solid: 'var(--c-data)', bg: '#D6E1F3' },
  Hiking: { solid: 'var(--c-analytics)', bg: '#D3E7DB' },
  Travel: { solid: 'var(--c-travel)', bg: '#E8DCEE' },
};

export interface Tile {
  category: Category;
  /** Shown after the category in the chip, "Travel · Austin". */
  place?: string;
  /** Grid spans in the All view: 6 columns, 100px rows. */
  w: number;
  h: number;
  /** A photo, or a video's poster frame. */
  image: ImageMetadata;
  /** Looping muted video in public/, when the tile is a video. */
  video?: string;
  /** CSS object-position for the crop. */
  pos: string;
  alt: string;
}

export const TILES: Tile[] = [
  { category: 'Climbing', w: 3, h: 3, image: gym, pos: 'center 70%', alt: 'Hanging upside down on a climbing wall' },
  { category: 'Skating', w: 2, h: 3, image: skateSuitPoster, video: '/video/skate-suit.mp4', pos: 'center 70%', alt: 'Skating in a suit' },
  { category: 'Hiking', w: 1, h: 3, image: canyon, pos: 'center 55%', alt: 'Standing in a sandstone canyon' },
  { category: 'Hiking', w: 3, h: 2, image: sunset, pos: 'center 62%', alt: 'Friends pointing at a desert sunset' },
  { category: 'Hiking', place: 'Mt. Baldy, 10,064 ft', w: 2, h: 2, image: baldy, pos: 'center 40%', alt: 'Summit of Mt. Baldy' },
  { category: 'Travel', w: 1, h: 2, image: jazzsign, pos: 'center 45%', alt: 'Chalkboard sign about jazz' },
  { category: 'Travel', place: 'New Orleans · The Spotted Cat', w: 2, h: 3, image: spottedcat, pos: 'center 60%', alt: 'Jazz band at The Spotted Cat' },
  { category: 'Skating', w: 2, h: 3, image: skateParkPoster, video: '/video/skate-park.mp4', pos: 'center', alt: 'Skating a park at sunset' },
  { category: 'Travel', place: 'New Orleans', w: 2, h: 3, image: nola, pos: 'center 50%', alt: 'French Quarter balconies' },
  { category: 'Travel', place: 'New York', w: 4, h: 2, image: fireworks, pos: 'center 40%', alt: 'Fireworks between Manhattan towers' },
  { category: 'Travel', w: 2, h: 2, image: pizza, pos: 'center 45%', alt: 'A slice of pizza' },
  { category: 'Hiking', w: 2, h: 3, image: sequoia, pos: 'center 60%', alt: 'Friends wedged between giant sequoias' },
  { category: 'Travel', place: 'Austin', w: 2, h: 3, image: casino, pos: 'center 50%', alt: 'Inside Casino El Camino' },
  { category: 'Skating', w: 2, h: 3, image: ollie, pos: 'center 55%', alt: 'Ollie on a sunny street' },
  { category: 'Travel', place: 'Terry Black’s BBQ', w: 2, h: 2, image: terry, pos: 'center 30%', alt: 'Terry Black’s BBQ storefront' },
  { category: 'Travel', place: 'Gulf Coast', w: 2, h: 2, image: gulf, pos: 'center 60%', alt: 'White sand beach on the Gulf' },
  { category: 'Travel', w: 2, h: 2, image: coastsunset, pos: 'center 55%', alt: 'Friends on coastal rocks at sunset' },
  { category: 'Travel', w: 2, h: 3, image: waterfall, pos: 'center 50%', alt: 'A tall waterfall over a rock face' },
  { category: 'Climbing', w: 2, h: 3, image: coast, pos: 'center 55%', alt: 'Climbing coastal rocks on a rope' },
  { category: 'Hiking', w: 1, h: 3, image: granite, pos: 'center 70%', alt: 'Resting on granite above a mountain river' },
  { category: 'Skating', w: 1, h: 3, image: board, pos: 'center 45%', alt: 'A snapped skateboard deck' },
];

/** Per-position tilt (degrees) and vertical nudge (px), indexed by a tile's place in the visible list. */
export const TILT = [-2.2, 1.6, -0.8, 2.4, -1.4, 0.9, -2.6, 1.2, -0.6, 1.9, -1.8, 0.7, 2.1, -1.1, 1.4, -2.0, 0.5, -1.5, 2.2, -0.9, 1.7];
export const NUDGE = [0, 6, -4, 3, -6, 5, 2, -3, 4, -5, 0, 6, -2, 3, -4, 5, -1, 2, -6, 4, 1];
