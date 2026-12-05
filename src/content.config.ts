import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const LENS_KEYS = ['analytics', 'data-engineering', 'strategy'] as const;

/** Groups for ordering. Every list of work sorts by this order first, then by `order` within a kind. */
export const KINDS = ['professional', 'project', 'competition'] as const;

/** Fields every piece has: the Projects index card and the optional Home row. */
const base = {
  title: z.string(),
  /** Link label where the title is too long, e.g. the "Next:" link on case pages. Defaults to title. */
  shortTitle: z.string().optional(),
  /** Sort group: professional work, then projects, then competitions. */
  kind: z.enum(KINDS),
  /** Left column label on the Projects index. */
  tag: z.enum(['Project', 'Disney', '4M', 'Case']),
  /** Mono line under the title on the Projects index. */
  stack: z.string(),
  /** One-paragraph summary on the Projects index. */
  summary: z.string(),
  /** Lens tags, in the order the chips appear. The first one sets the page accent. */
  lenses: z.array(z.enum(LENS_KEYS)).min(1),
  /** Position within its kind (see sortWork in src/data/work.ts). */
  order: z.number().int(),
  /** Present only for pieces in Home's "Selected projects", which has its own copy, and its own order within each kind. */
  home: z
    .object({
      order: z.number().int(),
      date: z.string(),
      line: z.string(),
      /** Override when Home words the title differently. */
      title: z.string().optional(),
    })
    .optional(),
};

/**
 * Case study page. All strings are verbatim from the mockups; numbers are
 * strings on purpose so nothing gets reformatted or rounded.
 */
const caseStudy = z.object({
  ...base,
  format: z.literal('case'),
  headline: z.string(),
  lede: z.string(),
  /** Four-item strip under the hero (Type, Stack, Data/Users/Where, Code). */
  facts: z.array(z.object({ label: z.string(), value: z.string(), href: z.url().optional() })).min(1),
  /** Big numbers on the lens tint. */
  stats: z.array(z.object({ value: z.string(), caption: z.string() })).min(1),
});

/**
 * Case competition deck page: hero with the placement, the slide viewer, and a
 * short MDX body of <DeckSection>s. Strings are verbatim from the mockups.
 */
const deck = z.object({
  ...base,
  format: z.literal('deck'),
  headline: z.string(),
  lede: z.string(),
  /** Big result beside the title ("1st") and the mono line under it ("of 40 teams · May 2026"). */
  placement: z.object({ rank: z.string(), note: z.string() }),
  /** Used in slide alt text: "<deckName> deck, slide 3 of 16". */
  deckName: z.string(),
  /**
   * Folder in src/assets/decks/ holding slide-01.jpg, slide-02.jpg, ...
   * File-name order is slide order (see src/data/decks.ts).
   */
  slides: z.string().regex(/^[a-z0-9-]+$/),
  /** The full deck as a PDF in public/, linked as the full-text version of the slides. */
  pdf: z.string().regex(/^\/decks\/[a-z0-9-]+\/[a-z0-9-]+\.pdf$/),
});

/**
 * Every piece on the site. The file name is the slug, so
 * src/content/work/ab-testing.mdx serves /projects/ab-testing.
 */
const work = defineCollection({
  loader: glob({ pattern: '*.{md,mdx}', base: './src/content/work' }),
  schema: z.discriminatedUnion('format', [caseStudy, deck]),
});

export const collections = { work };
