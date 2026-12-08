"use server";

import mongoose from "mongoose";
import { z } from "zod";
import { updateTag, revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import Project from "@/models/Project";
import { connectDB } from "@/lib/mongodb";
import { requireAdmin } from "@/lib/authorization";
import { projectSchema } from "@/validations/project";

import type {
  ProjectActionState,
} from "@/types/project";

function parseProjectForm(formData: FormData) {
  return projectSchema.safeParse({
    name: formData.get("name"),
    description: formData.get("description"),
    technologies: formData.get("technologies"),
    github: formData.get("github"),
    website: formData.get("website"),
    featured: formData.get("featured") === "on",
  });
}

function invalidateProjectCache() {
  updateTag("projects");

  revalidatePath("/admin/projects");
  revalidatePath("/admin");
}

export async function createProject(
  _prevState: ProjectActionState,
  formData: FormData
): Promise<ProjectActionState> {
  await requireAdmin();

  const result = parseProjectForm(formData);

  if (!result.success) {
    return {
      message: "Please correct the highlighted fields.",
      errors: z.flattenError(result.error).fieldErrors,
    };
  }

  try {
    await connectDB();

    await Project.create(result.data);
  } catch (error) {
    console.error("Create project failed:", error);

    return {
      message: "Unable to create the project.",
    };
  }

  invalidateProjectCache();

  redirect("/admin/projects");
}

export async function updateProject(
  id: string,
  _prevState: ProjectActionState,
  formData: FormData
): Promise<ProjectActionState> {
  await requireAdmin();

  if (!mongoose.isObjectIdOrHexString(id)) {
    return { message: "Invalid project ID." };
  }

  const result = parseProjectForm(formData);

  if (!result.success) {
    return {
      message: "Please correct the highlighted fields.",
      errors: z.flattenError(result.error).fieldErrors,
    };
  }

  try {
    await connectDB();

    const project = await Project.findByIdAndUpdate(
      id,
      { $set: result.data },
      {
        runValidators: true,
        returnDocument: "after",
      }
    );

    if (!project) {
      return { message: "Project not found." };
    }
  } catch (error) {
    console.error("Update project failed:", error);

    return {
      message: "Unable to update the project.",
    };
  }

  invalidateProjectCache();

  redirect("/admin/projects");
}

export async function deleteProject(
  id: string
): Promise<ProjectActionState> {
  await requireAdmin();

  if (!mongoose.isObjectIdOrHexString(id)) {
    return { message: "Invalid project ID." };
  }

  try {
    await connectDB();

    const project =
      await Project.findByIdAndDelete(id);

    if (!project) {
      return { message: "Project not found." };
    }
  } catch (error) {
    console.error("Delete project failed:", error);

    return {
      message: "Unable to delete the project.",
    };
  }

  invalidateProjectCache();

  return {};
}

export async function setProjectFeatured(
  id: string,
  featured: boolean
): Promise<ProjectActionState> {
  await requireAdmin();

  if (
    !mongoose.isObjectIdOrHexString(id) ||
    typeof featured !== "boolean"
  ) {
    return { message: "Invalid project request." };
  }

  try {
    await connectDB();

    const project = await Project.findByIdAndUpdate(
      id,
      { $set: { featured } },
      {
        runValidators: true,
        returnDocument: "after",
      }
    );

    if (!project) {
      return { message: "Project not found." };
    }
  } catch (error) {
    console.error("Feature project failed:", error);

    return {
      message: "Unable to update featured status.",
    };
  }

  invalidateProjectCache();

  return {};
}