import { z } from "zod";

const optionalUrl = z
  .string()
  .trim()
  .max(2048, "URL is too long.")
  .refine(
    (value) => {
      if (!value) return true;

      try {
        const url = new URL(value);

        return (
          ["http:", "https:"].includes(url.protocol) &&
          !url.username &&
          !url.password
        );
      } catch {
        return false;
      }
    },
    {
      message: "Enter a valid HTTP or HTTPS URL.",
    }
  );

export const projectSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Project name is required.")
    .max(100, "Name must not exceed 100 characters."),

  description: z
    .string()
    .trim()
    .min(1, "Description is required.")
    .max(1000, "Description must not exceed 1000 characters."),

  technologies: z
    .string()
    .max(1000)
    .transform((value) =>
      Array.from(
        new Set(
          value
            .split(",")
            .map((item) => item.trim())
            .filter(Boolean)
        )
      )
    )
    .pipe(
      z
        .array(z.string().max(50))
        .max(20, "Add a maximum of 20 technologies.")
    ),

  github: optionalUrl,

  website: optionalUrl,

  featured: z.boolean(),
});

export type ProjectInput = z.infer<
  typeof projectSchema
>;