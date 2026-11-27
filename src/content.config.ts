import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    reviewed: z.string(),
    related: z.array(z.string()),
    references: z.array(z.string().url()),
    faq: z.array(z.object({ question: z.string(), answer: z.string() })),
  }),
});

export const collections = { guides };
