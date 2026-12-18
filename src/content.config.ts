import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    kicker: z.string(),
    draft: z.boolean().default(false),
    cover: z.string().optional(),
    figs: z.array(z.object({ n: z.string(), l: z.string(), r: z.string().optional() })).optional(),
    fact: z.object({ n: z.string(), t: z.string() }).optional(),
  }),
});
export const collections = { posts };
