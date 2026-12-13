import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";

const beekeeping = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/beekeeping" }),
});

export const collections = { beekeeping };
