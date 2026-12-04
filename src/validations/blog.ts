import { z } from "zod";

export const blogSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Title is required")
    .max(150, "Title is too long"),

  slug: z
    .string()
    .trim()
    .toLowerCase()
    .min(1, "Slug is required")
    .max(150, "Slug is too long")
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "Slug must contain lowercase letters, numbers and hyphens"
    ),

  description: z
    .string()
    .trim()
    .min(1, "Description is required")
    .max(300, "Description is too long"),

  content: z
    .string()
    .max(100_000, "Content is too long")
    .refine(
      (content) => content.trim().length > 0,
      "Content is required"
    ),

  intent: z.enum(["draft", "publish"]),
});

export type BlogInput = z.infer<typeof blogSchema>;