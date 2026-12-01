import { z, defineCollection } from 'astro:content';

const caseStudiesCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    techStack: z.array(z.string()),
    githubLink: z.string().optional(),
    status: z.enum(['Draft', 'Published']),
    // Add more fields as needed for the portfolio
  }),
});

export const collections = {
  'case-studies': caseStudiesCollection,
};
