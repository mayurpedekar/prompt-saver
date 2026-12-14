import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
const templates = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/templates' }),
  schema: z.object({
    id: z.string(), title: z.string(), slug: z.string(), description: z.string(),
    category: z.enum(['coding', 'seo', 'marketing', 'writing', 'business', 'education']),
    tags: z.array(z.string()), primaryKeyword: z.string(),
    secondaryKeywords: z.array(z.string()), seoTitle: z.string(), metaDescription: z.string(),
    prompt: z.string(),
    variables: z.array(z.object({ name: z.string(), description: z.string(),
      example: z.string(), required: z.boolean() })),
    useCases: z.array(z.string()), intendedAudience: z.string(),
    instructions: z.array(z.string()), exampleInput: z.string(), exampleOutput: z.string(),
    expectedOutput: z.string(), limitations: z.array(z.string()),
    relatedTemplates: z.array(z.string()), publishedAt: z.string(), updatedAt: z.string(),
    featured: z.boolean(), draft: z.boolean(),
  }),
});
export const collections = { templates };
