import { ArrowUpRight } from "lucide-react";
import { projects } from "@/utils/data";
import Link from "next/link";

export default function Projects() {
  const featuredProjects = projects.filter(
    (project) => project.featured
  );

  if (!featuredProjects.length) return null;

  return (
    <section className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <h2 className="text-muted/70 font-mono text-lg">
            PROJECTS
          </h2>

          {projects.length > featuredProjects.length && (
            <Link
              href="/projects"
              className="flex items-center gap-1 font-mono text-sm
              text-muted/70 hover:text-foreground transition-colors"
            >
              View all
              <ArrowUpRight size={14} />
            </Link>
          )}
        </div>

        <p className="text-muted text-xl">
          Some of the things I've been building.
        </p>
      </div>

      <div className="flex flex-col gap-3">
        {featuredProjects.map((project) => {
          const href = project.website ?? project.github;

          const content = (
            <>
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-medium">
                  {project.name}
                </h3>

                {href && (
                  <ArrowUpRight
                    size={16}
                    className="text-muted/70 transition-transform
                    group-hover:translate-x-0.5
                    group-hover:-translate-y-0.5"
                  />
                )}
              </div>

              <p className="text-muted leading-relaxed">
                {project.description}
              </p>

              <span className="font-mono text-sm text-muted/70">
                {project.technologies.join(" · ")}
              </span>
            </>
          );

          const className =
            "group flex flex-col gap-3 border border-border p-5";

          return href ? (
            <a
              key={project.id}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={`${className} hover:bg-neutral-100 transition-colors`}
            >
              {content}
            </a>
          ) : (
            <div key={project.id} className={className}>
              {content}
            </div>
          );
        })}
      </div>
    </section>
  );
}