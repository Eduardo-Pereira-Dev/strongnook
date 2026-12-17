import { defineCollection, z } from 'astro:content';

const articles = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    seoTitle: z.string().optional(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.enum([
      'Treinamento',
      'Suplementação',
      'Equipamentos',
      'Moda'
    ]),
    image: z.string().default('/images/article-placeholder.svg'),
    imageAlt: z.string().default('Imagem ilustrativa sobre fitness'),
    author: z.string().default('Equipe StrongNook'),
    tags: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false)
  })
});

export const collections = { articles };