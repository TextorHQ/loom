import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { groups, statuses } from "../../lib/components.mjs";

// The pages are the repo's own Markdown, so GitHub and the site show the same words.
const docs = defineCollection({ loader: glob({ pattern: "*.md", base: "../docs" }) });

const components = defineCollection({
  loader: glob({ pattern: ["*.md", "!README.md"], base: "../components" }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    group: z.enum(groups as [string, ...string[]]),
    status: z.enum(statuses as [string, ...string[]]),
    "used-by": z.string().optional(),
  }),
});

export const collections = { docs, components };
