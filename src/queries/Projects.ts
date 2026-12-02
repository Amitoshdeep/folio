import { connectDB } from "@/lib/mongodb";
import Project from "@/models/Project";

export async function getFeaturedProjects() {
  await connectDB();

  return Project.find({
    featured: true
  }).sort({ createdAt: -1 });
}

export async function getAllProjects() {
  await connectDB();

  return Project.find({}).sort({ createdAt: -1 });
}