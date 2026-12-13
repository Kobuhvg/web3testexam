import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const courseSchema = ({ image }) =>
  z.object({
    title: z.string(),
    slug: z.string(),
    order: z.number().int().positive(),
    description: z.string(),
    level: z.enum(["beginner", "intermediate", "advanced"]),
    duration: z.string(),
    prerequisites: z.array(z.string()),
    learning_objectives: z.array(z.string()).min(1),
    tags: z.array(z.string()).min(1),
    image: image().optional(),
    courseImage: z.boolean().optional().default(false),
  });

const beekeeping = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/beekeeping" }),
  schema: courseSchema,
});

export const collections = { beekeeping };
