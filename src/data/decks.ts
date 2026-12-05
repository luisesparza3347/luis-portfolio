import type { ImageMetadata } from 'astro';

/**
 * Slide images for each deck, from src/assets/decks/<folder>/slide-NN.jpg.
 * Zero-padded numbers keep file-name order equal to slide order; the build
 * fails if a folder is missing, empty, or skips or repeats a number.
 */
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/decks/*/slide-*.jpg', { eager: true });

export function deckSlides(folder: string): ImageMetadata[] {
  const slides = Object.entries(files)
    .map(([file, mod]) => {
      const m = file.match(/\/decks\/([^/]+)\/slide-(\d+)\.jpg$/);
      return m && m[1] === folder ? { n: Number(m[2]), digits: m[2].length, image: mod.default } : null;
    })
    .filter((s) => s !== null)
    .sort((a, b) => a.n - b.n);

  if (slides.length === 0) throw new Error(`No slides found in src/assets/decks/${folder}/`);
  slides.forEach((s, i) => {
    if (s.n !== i + 1 || s.digits < 2) {
      throw new Error(`src/assets/decks/${folder}/: expected slide-${String(i + 1).padStart(2, '0')}.jpg in position ${i + 1}`);
    }
  });
  return slides.map((s) => s.image);
}
