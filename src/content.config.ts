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
    draft: z.boolean().default(false),
    video: z.object({
      id: z.string().regex(/^[A-Za-z0-9_-]+$/),
      title: z.string(),
      orientation: z.enum(['vertical', 'horizontal']).default('horizontal'),
      caption: z.string().optional()
    }).optional(),
    productsTitle: z.string().optional(),
    productsDescription: z.string().optional(),
    products: z.array(z.object({
      eyebrow: z.string().optional(),
      name: z.string(),
      description: z.string(),
      image: z.string(),
      imageAlt: z.string(),
      url: z.string().url(),
      buttonLabel: z.string().default('Ver produto')
    })).default([]),
    offer: z.object({
      eyebrow: z.string().optional(),
      title: z.string(),
      description: z.string(),
      image: z.string(),
      imageAlt: z.string(),
      url: z.string().url(),
      buttonLabel: z.string().default('Saiba mais')
    }).optional(),
    faq: z.array(z.object({
      question: z.string(),
      answer: z.string()
    })).default([])
  })
});

export const collections = { articles };