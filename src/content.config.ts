import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Markdown stays in _articles/ and _pages/ at the repo root.
const articles = defineCollection({
  loader: glob({ pattern: '*.md', base: './_articles' }),
  schema: z.object({
    title: z.string(),
    excerpt: z.string(),
    date: z.coerce.date(),
    authors: z
      .array(z.object({ name: z.string(), github: z.string().url().optional() }))
      .default([]),
    tags: z.array(z.string()).default([]),
    series: z.string().optional(),
    seriesOrder: z.number().optional(),
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: '*.md', base: './_pages' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    excerpt: z.string().optional(),
    ogImage: z.string().optional(),
  }),
});

export const collections = { articles, pages };
