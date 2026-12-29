import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const projects = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/projects" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      shortTitle: z.string(),
      summary: z.string(),
      status: z.enum(["complete", "in-progress", "archived"]),
      featured: z.boolean().default(false),
      order: z.number().int(),
      disciplines: z.array(z.string()),
      technologies: z.array(z.string()),
      role: z.string(),
      timeframe: z.string(),
      accent: z.string(),
      accentSecondary: z.string(),
      themeSurface: z.string(),
      visual: z.enum(["telemetry", "pcb", "power", "robotics", "drone"]),
      banner: z.enum([
        "connect",
        "simplicity-fortitude",
        "one-ball-heart-soul",
        "memories",
        "habit-second-nature",
      ]),
      metrics: z.array(
        z.object({
          value: z.string(),
          label: z.string(),
        }),
      ),
      heroImage: image().optional(),
      heroImageAlt: z.string().optional(),
      previews: z
        .array(z.object({ image: image(), alt: z.string() }))
        .default([]),
      category: z.enum(["electronics", "robotics"]),
      caseStudyReady: z.boolean().default(true),
      outcome: z.string().optional(),
      repository: z.url().optional(),
    }),
});

export const collections = { projects };
