"use server";

import { updateTag, revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { requireAdmin } from "@/lib/authorization";
import { connectDB } from "@/lib/mongodb";
import { calculateReadingTime } from "@/lib/blog-utils";
import { blogSchema } from "@/validations/blog";
import type { BlogActionState } from "@/types/blog";
import { isObjectIdOrHexString } from "mongoose";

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
    revalidatePath("/sitemap.xml");
    revalidatePath("/feed.xml");
  }

  revalidatePath("/admin/blogs");
  revalidatePath("/admin");

  redirect("/admin/blogs");
}

export async function updateBlog(
  id: string,
  _prevState: BlogActionState,
  formData: FormData
): Promise<BlogActionState> {
  await requireAdmin();

  if (!isObjectIdOrHexString(id)) {
    return {
      message: "Invalid blog ID.",
    };
  }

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

  const { title, slug, description, content, intent } =
    result.data;

  const published = intent === "publish";
  const readingTime = calculateReadingTime(content);

  try {
    await connectDB();

    const blog = await Blog.findById(id);

    if (!blog) {
      return {
        message: "Blog not found.",
      };
    }

    const publishedAt = published
      ? blog.publishedAt ?? new Date()
      : null;

    const updatedBlog = await Blog.findByIdAndUpdate(
      id,
      {
        $set: {
          title,
          slug,
          description,
          content,
          readingTime,
          published,
          publishedAt,
        },
      },
      {
        runValidators: true,
        returnDocument: "after",
      }
    );

    if (!updatedBlog) {
      return {
        message: "Blog no longer exists.",
      };
    }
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

    console.error("Failed to update blog:", error);

    return {
      message: "Failed to update blog. Please try again.",
    };
  }

  updateTag("blogs");

  revalidatePath("/sitemap.xml");
  revalidatePath("/feed.xml");
  revalidatePath("/admin/blogs");
  revalidatePath("/admin");

  redirect("/admin/blogs");
}

export async function deleteBlog(
  id: string
): Promise<BlogActionState> {
  await requireAdmin();

  if (!isObjectIdOrHexString(id)) {
    return {
      message: "Invalid blog ID.",
    };
  }

  try {
    await connectDB();

    const blog = await Blog.findByIdAndDelete(id);

    if (!blog) {
      return {
        message: "Blog not found.",
      };
    }
  } catch (error) {
    console.error("Failed to delete blog:", error);

    return {
      message: "Failed to delete blog. Please try again.",
    };
  }

  updateTag("blogs");

  revalidatePath("/sitemap.xml");
  revalidatePath("/feed.xml");
  revalidatePath("/admin/blogs");
  revalidatePath("/admin");

  return {};
}