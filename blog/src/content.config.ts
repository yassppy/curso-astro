/**
 * Astro v6 Content Layer config.
 * File must be at src/content.config.ts (not src/content/config.ts).
 *
 * Each .md file in src/content/blog/ becomes one article.
 * entry.id = filename without extension  →  slug for the URL.
 */
import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    excerpt: z.string(),
    category: z.string(),
    author: z.object({
      name: z.string(),
      initials: z.string(),
      type: z.enum(["person", "tool", "robot"]),
    }),
    publishedAt: z.string(),
    publishedAtFull: z.string(),
    datetime: z.string(),
    timeAgo: z.string(),
    likes: z.number().nullable().optional().default(null),
    thumbnail: z.string(),
    heroImage: z.string(),
  }),
});

export const collections = { blog };
