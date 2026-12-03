import { connectDB } from "@/lib/mongodb";
import Project from "@/models/Project";
import { cacheLife, cacheTag } from "next/cache";

export async function getFeaturedProjects() {
  "use cache";

  cacheLife("hours");
  cacheTag("projects");

  await connectDB();

  const projects = await Project.find({ featured: true })
    .sort({ createdAt: -1 })
    .lean();

  return projects.map((project) => ({
    ...project,
    _id: project._id.toString()
  }));
}

export async function getAllProjects() {
  "use cache";

  cacheLife("hours");
  cacheTag("projects");

  await connectDB();

  const projects = await Project.find({})
    .sort({ createdAt: -1 })
    .lean();

  return projects.map((project) => ({
    ...project,
    _id: project._id.toString()
  }));
}