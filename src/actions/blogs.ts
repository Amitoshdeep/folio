"use server";

import { updateTag, revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { requireAdmin } from "@/lib/authorization";
import { connectDB } from "@/lib/mongodb";
import { calculateReadingTime } from "@/lib/blog-utils";
import { blogSchema } from "@/validations/blog";
import type { BlogActionState } from "@/types/global";

import Blog from "@/models/Blog";

export async function createBlog(
  _prevState: BlogActionState,
  formData: FormData
): Promise<BlogActionState> {
  await requireAdmin();

  const result = blogSchema.safeParse({
    title: formData.get("title"),
    slug: formData.get("slug"),
    description: formData.get("description"),
    content: formData.get("content"),
    intent: formData.get("intent"),
  });

  if (!result.success) {
    return {
      message: "Please correct the highlighted fields.",
      errors: result.error.flatten().fieldErrors,
    };
  }

  const { title, slug, description, content, intent } = result.data;

  const published = intent === "publish";
  const readingTime = calculateReadingTime(content);

  try {
    await connectDB();

    await Blog.create({
      title,
      slug,
      description,
      content,
      readingTime,
      published,
      publishedAt: published ? new Date() : null,
    });
  } catch (error) {
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === 11000
    ) {
      return {
        message: "A blog with this slug already exists.",
        errors: {
          slug: ["Please choose a different slug."],
        },
      };
    }

    console.error("Failed to create blog:", error);

    return {
      message: "Failed to create blog. Please try again.",
    };
  }

  if (published) {
    updateTag("blogs");
  }

  revalidatePath("/admin/blogs");
  revalidatePath("/admin");

  redirect("/admin/blogs");
}