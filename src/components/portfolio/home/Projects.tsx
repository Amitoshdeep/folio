import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import ProjectCard from "../projects/ProjectCard";
import { getFeaturedProjects } from "@/queries/projects";

export default async function Projects() {
  const projects = await getFeaturedProjects();

  if (!projects.length) return null;

  return (
    <section className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <h2 className="text-muted/70 font-mono text-lg">
            PROJECTS
          </h2>

          <Link
            href="/projects"
            className="flex items-center gap-1 font-mono text-sm
            text-muted/70 hover:text-foreground transition-colors"
          >
            View all
            <ArrowUpRight size={14} />
          </Link>
        </div>

        <p className="text-muted text-base sm:text-xl">
          Some of the things I&apos;ve been building.
        </p>
      </div>

      <div className="flex flex-col gap-3">
        {projects.map((project) => (
          <ProjectCard key={project._id} project={project} />
        ))}
      </div>
    </section>
  );
}
