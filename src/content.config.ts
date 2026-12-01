import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const caseStudiesCollection = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/case-studies' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    techStack: z.array(z.string()),
    githubLink: z.string().optional(),
    status: z.enum(['Draft', 'Published']),
  }),
});

export const collections = {
  'case-studies': caseStudiesCollection,
};

