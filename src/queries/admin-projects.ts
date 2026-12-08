import mongoose from "mongoose";

import Project from "@/models/Project";
import { connectDB } from "@/lib/mongodb";
import { requireAdmin } from "@/lib/authorization";

import type {
  ProjectFilters,
  ProjectFields,
} from "@/types/project";

export async function getAdminProjects({
  search = "",
  status = "all",
  page = 1,
}: ProjectFilters = {}) {
  await requireAdmin();
  await connectDB();

  const limit = 10;

  const requestedPage =
    Number.isSafeInteger(page) && page > 0
      ? page
      : 1;

  const normalizedSearch = search
    .trim()
    .slice(0, 100);

  const escapedSearch = normalizedSearch.replace(
    /[.*+?^${}()|[\]\\]/g,
    "\\$&"
  );

  const filter = {
    ...(normalizedSearch
      ? {
          $or: [
            {
              name: {
                $regex: escapedSearch,
                $options: "i",
              },
            },
            {
              technologies: {
                $regex: escapedSearch,
                $options: "i",
              },
            },
          ],
        }
      : {}),

    ...(status === "featured"
      ? { featured: true }
      : status === "regular"
        ? { featured: false }
        : {}),
  };

  const totalProjects =
    await Project.countDocuments(filter);

  const totalPages = Math.ceil(
    totalProjects / limit
  );

  const currentPage = Math.min(
    requestedPage,
    Math.max(1, totalPages)
  );

  const projects = await Project.find(filter)
    .sort({ updatedAt: -1, _id: -1 })
    .skip((currentPage - 1) * limit)
    .limit(limit)
    .lean();

  return {
    projects: projects.map((project) => ({
      ...project,
      _id: project._id.toString(),
    })),

    pagination: {
      currentPage,
      totalPages,
      totalProjects,
      limit,
      hasNextPage: currentPage < totalPages,
      hasPreviousPage: currentPage > 1,
    },
  };
}

export async function getAdminProjectById(
  id: string
): Promise<ProjectFields | null> {
  await requireAdmin();

  if (!mongoose.isObjectIdOrHexString(id)) {
    return null;
  }

  await connectDB();

  const project = await Project.findById(id).lean();

  if (!project) return null;

  return {
    name: project.name,
    description: project.description,
    technologies: project.technologies ?? [],
    github: project.github ?? "",
    website: project.website ?? "",
    featured: project.featured ?? false,
  };
}