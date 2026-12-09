// Content collections (plan 162): the blog. Markdown in src/content/blog/en/ and de/; see src/lib/blog.ts.
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const blog = defineCollection({
  loader: glob({ base: "./src/content/blog", pattern: "{en,de}/*.md" }),
  schema: z.object({
    title: z.string().min(1).max(70),
    description: z.string().min(70).max(160),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    /** On a German post: the slug of the English post it translates. */
    translationOf: z.string().optional(),
    /** Built only by `astro dev` until the owner approves it. */
    draft: z.boolean().optional(),
  }),
});

export const collections = { blog };
