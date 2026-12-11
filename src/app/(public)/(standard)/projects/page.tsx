import ProjectCard from "@/components/portfolio/projects/ProjectCard";
import { getAllProjects } from "@/queries/projects";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects",
  description: "A collection of projects I've been building."
};

export default async function ProjectsPage() {
  const projects = await getAllProjects();

  return (
    <section className="flex flex-col gap-8">
      <div className="flex flex-col gap-3">
        <h1 className="text-2xl font-semibold sm:text-3xl">
          Projects
        </h1>

        <p className="text-base text-muted sm:text-xl">
          A collection of things I&apos;ve built, experimented
          with and learned from.
        </p>
      </div>

      {projects.length ? (
        <div className="flex flex-col gap-3">
          {projects.map((project) => (
            <ProjectCard key={project._id} project={project} />
          ))}
        </div>
      ) : (
        <p className="font-mono text-sm text-muted">
          Nothing here yet. Something is brewing...
        </p>
      )}
    </section>
  );
}
