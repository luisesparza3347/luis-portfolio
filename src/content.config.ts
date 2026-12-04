import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const LENS_KEYS = ['analytics', 'data-engineering', 'strategy'] as const;

/**
 * Every piece on the site: case studies and competition decks. The file name
 * is the slug, so src/content/work/ab-testing.md serves /work/ab-testing.
 * Card copy comes verbatim from the mockups (Work.html, Main.html).
 */
const work = defineCollection({
  loader: glob({ pattern: '*.{md,mdx}', base: './src/content/work' }),
  schema: z.object({
    title: z.string(),
    format: z.enum(['case', 'deck']),
    /** Left column on the Work index. */
    kind: z.enum(['Project', 'Disney', '4M', 'Case']),
    /** Mono line under the title on the Work index. */
    stack: z.string(),
    /** One-paragraph summary on the Work index. */
    summary: z.string(),
    /** Lens tags, in the order the chips appear. */
    lenses: z.array(z.enum(LENS_KEYS)).min(1),
    /** Position on the Work index. */
    order: z.number().int(),
    /** Present only for pieces in Home's "Selected work", which has its own copy and order. */
    home: z
      .object({
        order: z.number().int(),
        date: z.string(),
        line: z.string(),
        /** Override when Home words the title differently. */
        title: z.string().optional(),
      })
      .optional(),
  }),
});

export const collections = { work };
