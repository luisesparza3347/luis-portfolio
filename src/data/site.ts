/**
 * Site-wide meta (forks 44, 45). Open Graph images, og:url and the canonical
 * link need absolute URLs, which come from `site` in astro.config.mjs. Until
 * the domain is set (Phase 9) those tags are left out, because relative
 * values are invalid there, and the build says so once.
 */
export const SITE_NAME = 'Luis Esparza';

/** The site card in public/, 1200x630. Deck pages use their first slide instead. */
export const DEFAULT_OG = {
  src: '/og.png',
  width: 1200,
  height: 630,
  alt: 'Luis Esparza. Analytics, data engineering and strategy.',
};

let warned = false;
export function warnMissingSite(): void {
  if (warned) return;
  warned = true;
  console.warn('[meta] `site` is not set in astro.config.mjs, so og:image, og:url and canonical are left out. Set it in Phase 9.');
}
