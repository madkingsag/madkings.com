import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const writing = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    description: z.string(),
    archive: z.boolean().default(false),
    // For archive posts: the year they were originally written (drives the banner).
    archiveYear: z.number().optional(),
    draft: z.boolean().default(false),
    author: z.string().default('JC'),
  }),
});

export const collections = { writing };
